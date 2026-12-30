"use client";

import { useRef, useState } from "react";
import { Copy, Download, FolderOpen, LayoutGrid, RotateCw, Save, Trash2, Upload } from "lucide-react";
import { openImage, safeName } from "@/lib/image-file";
import { cn } from "@/lib/utils";
import { btn } from "@/components/shop/ui";
import type { DtfCopy } from "@/dtf/copy";
import { type Effects, hasEffects, type Knockout, makeCanvas, previewUrl, renderDesign, sampleFiles } from "@/dtf/image";
import { packSheet } from "@/dtf/pack";
import { encodePng } from "@/dtf/png";

type Design = { id: string; name: string; file: Blob; source: ImageBitmap; url: string; w: number; h: number; effects: Effects };
type Piece = { id: string; design: string; x: number; y: number; rotated: boolean };
type Sheet = { w: number; l: number; margin: number; gap: number; auto: boolean };
/** `manual`: the user has moved something, so changes no longer rearrange everything. */
type State = { designs: Design[]; pieces: Piece[]; sheet: Sheet; manual: boolean };

const DPI = 300;
const LENGTH = { min: 10, max: 300 };
const MAX_COPIES = 200;
const uid = () => Math.random().toString(36).slice(2, 10);
const round = (n: number) => Math.round(n * 10) / 10;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
const effectiveDpi = (d: Design) => Math.round(d.source.width / (d.w / 2.54));

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function pieceSize(piece: Piece, designs: Design[]) {
  const d = designs.find((x) => x.id === piece.design)!;
  return piece.rotated ? { w: d.h, h: d.w } : { w: d.w, h: d.h };
}

function fitLength(state: State): State {
  if (!state.sheet.auto || !state.pieces.length) return state;
  const bottom = Math.max(...state.pieces.map((p) => p.y + pieceSize(p, state.designs).h));
  return { ...state, sheet: { ...state.sheet, l: clamp(Math.ceil((bottom + state.sheet.margin) * 10 - 1e-6) / 10, LENGTH.min, LENGTH.max) } };
}

function arrange(state: State): State {
  const { w, margin, gap } = state.sheet;
  const items = state.pieces.map((p) => {
    const d = state.designs.find((x) => x.id === p.design)!;
    return { key: p.id, w: d.w, h: d.h };
  });
  if (!items.length) return { ...state, manual: false };
  const { placed } = packSheet(items, w, margin, gap);
  const at = new Map(placed.map((p) => [p.key, p]));
  return fitLength({
    ...state,
    manual: false,
    pieces: state.pieces.map((p) => {
      const q = at.get(p.id)!;
      return { ...p, x: q.x, y: q.y, rotated: q.rotated };
    }),
  });
}

const settle = (state: State) => (state.manual ? fitLength(state) : arrange(state));

/** New copies are arranged as a block below what is already on the sheet; `settle` rearranges everything if nothing was moved by hand. */
function addPieces(state: State, design: string, n: number): State {
  const { sheet, designs, pieces } = state;
  const d = designs.find((x) => x.id === design)!;
  const top = pieces.length ? Math.max(...pieces.map((p) => p.y + pieceSize(p, designs).h)) + sheet.gap - sheet.margin : 0;
  const items = Array.from({ length: n }, () => ({ key: uid(), w: d.w, h: d.h }));
  const added = packSheet(items, sheet.w, sheet.margin, sheet.gap).placed.map(({ key, x, y, rotated }) => ({ id: key, design, x, y: y + top, rotated }));
  return settle({ ...state, pieces: [...pieces, ...added] });
}

/** Pieces that overlap another one or leave the sheet. */
function check({ pieces, designs, sheet }: State) {
  const boxes = pieces.map((p) => ({ id: p.id, x: p.x, y: p.y, ...pieceSize(p, designs) }));
  const E = 0.01;
  const outside = new Set(boxes.filter((b) => b.x < -E || b.y < -E || b.x + b.w > sheet.w + E || b.y + b.h > sheet.l + E).map((b) => b.id));
  const overlap = new Set<string>();
  boxes.forEach((a, i) =>
    boxes.slice(i + 1).forEach((b) => {
      if (a.x + a.w > b.x + E && b.x + b.w > a.x + E && a.y + a.h > b.y + E && b.y + b.h > a.y + E) overlap.add(a.id).add(b.id);
    }),
  );
  return { outside, overlap };
}

async function readDesign(file: Blob, name: string, given?: { w: number; h: number; effects: Effects }): Promise<Design> {
  const source = await openImage(file, ["png", "jpeg", "webp"]);
  const effects: Effects = given?.effects ?? { knockout: "none", halftone: false };
  // Real size at 300 dpi, up to 28 cm wide (a usual chest print).
  const w = given?.w ?? round(clamp((source.width / DPI) * 2.54, 1, 28));
  const h = given?.h ?? round((w * source.height) / source.width);
  return { id: uid(), name, file, source, w, h, effects, url: await previewUrl(source, w, effects) };
}

const MAX_PROJECT = 400 * 1024 * 1024;
const MAX_DESIGNS = 40;

/** A project is a file that could come from anyone: every value is checked and nothing else is kept. */
async function readProject(file: File) {
  if (file.size > MAX_PROJECT) throw new Error("size");
  const data = JSON.parse(await file.text()) as Record<string, unknown>;
  const object = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
  const number = (v: unknown, min: number, max: number) => {
    if (typeof v !== "number" || !Number.isFinite(v)) throw new Error("number");
    return clamp(v, min, max);
  };
  const text = (v: unknown) => {
    if (typeof v !== "string") throw new Error("text");
    return v.slice(0, 40);
  };
  if (data.kind !== "dtf-sheet" || !Array.isArray(data.designs) || !Array.isArray(data.pieces)) throw new Error("kind");
  if (data.designs.length > MAX_DESIGNS || data.pieces.length > MAX_DESIGNS * MAX_COPIES) throw new Error("amount");
  const sheet = object(data.sheet);
  return {
    sheet: { w: number(sheet.w, 20, 120), l: number(sheet.l, LENGTH.min, LENGTH.max), margin: number(sheet.margin, 0, 5), gap: number(sheet.gap, 0, 5), auto: sheet.auto === true },
    manual: data.manual !== false,
    pieces: data.pieces.map(object).map((p): Piece => ({ id: text(p.id), design: text(p.design), x: number(p.x, 0, 120), y: number(p.y, 0, LENGTH.max * 2), rotated: p.rotated === true })),
    designs: data.designs.map(object).map((d) => {
      const effects = object(d.effects);
      if (typeof d.image !== "string" || !/^data:image\/(png|jpeg|webp);base64,/.test(d.image)) throw new Error("image");
      return {
        id: text(d.id),
        name: safeName(String(d.name ?? "")),
        w: number(d.w, 0.1, LENGTH.max),
        h: number(d.h, 0.1, LENGTH.max),
        effects: { knockout: effects.knockout === "white" || effects.knockout === "black" ? effects.knockout : "none", halftone: effects.halftone === true } as Effects,
        image: d.image,
      };
    }),
  };
}

const field =
  "h-11 w-full min-w-0 rounded-xl border border-line bg-white px-3 font-figtree text-[16px] text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand disabled:bg-surface disabled:text-muted";
const label = "flex min-w-0 flex-col gap-1.5 font-figtree text-sm font-medium text-ink";
const tool =
  "inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-4 font-figtree text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40";

function NumberField({ text, value, min, max, step = 0.1, disabled, onCommit }: { text: string; value: number; min: number; max: number; step?: number; disabled?: boolean; onCommit: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    const n = Number(draft.replace(",", "."));
    setDraft(null);
    if (draft.trim() && Number.isFinite(n)) onCommit(clamp(step >= 1 ? Math.round(n) : round(n), min, max));
  };
  return (
    <label className={label}>
      {text}
      <input
        className={field}
        inputMode="decimal"
        disabled={disabled}
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
    </label>
  );
}

/** Online layout tool for DTF transfer sheets. Everything runs in the visitor's browser. */
export function DtfStudio({ copy }: { copy: DtfCopy }) {
  const [state, setState] = useState<State>({ designs: [], pieces: [], sheet: { w: 57, l: 100, margin: 1, gap: 0.5, auto: true }, manual: false });
  const [selected, setSelected] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ text: string; error: boolean } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const board = useRef<SVGSVGElement>(null);
  const images = useRef<HTMLInputElement>(null);
  const project = useRef<HTMLInputElement>(null);
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null);

  const { designs, pieces, sheet } = state;
  const { outside, overlap } = check(state);
  const low = designs.filter((d) => effectiveDpi(d) < 150);
  const used = pieces.reduce((sum, p) => sum + pieceSize(p, designs).w * pieceSize(p, designs).h, 0);
  const busy = progress !== null || loading;

  const addFiles = async (files: File[], copies = 1) => {
    setNotice(null);
    setLoading(true);
    for (const file of files) {
      try {
        const design = await readDesign(file, safeName(file.name));
        setState((s) => addPieces({ ...s, designs: [...s.designs, design] }, design.id, copies));
      } catch {
        setNotice({ text: fill(copy.badFile, { name: safeName(file.name) }), error: true });
      }
    }
    setLoading(false);
  };

  const loadSample = async () => {
    const [sun, team, waves] = await sampleFiles();
    await addFiles([sun], 6);
    await addFiles([team], 3);
    await addFiles([waves], 4);
  };

  const updateDesign = async (design: Design, change: Partial<Pick<Design, "w" | "h" | "effects">>) => {
    const next = { ...design, ...change };
    setState((s) => settle({ ...s, designs: s.designs.map((d) => (d.id === design.id ? { ...d, ...change } : d)) }));
    // The preview only depends on the size when it has halftone dots.
    if (!change.effects && !design.effects.halftone) return;
    const url = await previewUrl(next.source, next.w, next.effects);
    setState((s) => ({ ...s, designs: s.designs.map((d) => (d.id === design.id ? { ...d, url } : d)) }));
    setTimeout(() => URL.revokeObjectURL(design.url), 2000);
  };

  const setCopies = (id: string, n: number) =>
    setState((s) => {
      const own = s.pieces.filter((p) => p.design === id);
      if (n > own.length) return addPieces(s, id, n - own.length);
      const drop = new Set(own.slice(n).map((p) => p.id));
      return settle({ ...s, pieces: s.pieces.filter((p) => !drop.has(p.id)) });
    });

  const removeDesign = (design: Design) => {
    URL.revokeObjectURL(design.url);
    setState((s) => settle({ ...s, designs: s.designs.filter((d) => d.id !== design.id), pieces: s.pieces.filter((p) => p.design !== design.id) }));
  };

  const setSheet = (change: Partial<Sheet>) => setState((s) => settle({ ...s, sheet: { ...s.sheet, ...change } }));
  const editPiece = (id: string, change: (p: Piece) => Partial<Piece>) =>
    setState((s) => fitLength({ ...s, manual: true, pieces: s.pieces.map((p) => (p.id === id ? { ...p, ...change(p) } : p)) }));
  const removePiece = (id: string) => {
    setSelected(null);
    setState((s) => fitLength({ ...s, manual: true, pieces: s.pieces.filter((p) => p.id !== id) }));
  };
  const duplicatePiece = (id: string) => {
    const piece = pieces.find((p) => p.id === id);
    if (piece && pieces.filter((p) => p.design === piece.design).length < MAX_COPIES) setState((s) => addPieces(s, piece.design, 1));
  };

  const toCm = (e: React.PointerEvent) => {
    const box = board.current!.getBoundingClientRect();
    return { x: ((e.clientX - box.left) / box.width) * sheet.w, y: ((e.clientY - box.top) / box.height) * sheet.l };
  };
  const onDown = (e: React.PointerEvent<SVGGElement>, piece: Piece) => {
    // On touch screens the first tap selects, so the page can still be scrolled over the sheet.
    const wasSelected = selected === piece.id;
    setSelected(piece.id);
    if (e.pointerType === "touch" && !wasSelected) return;
    const at = toCm(e);
    drag.current = { id: piece.id, dx: at.x - piece.x, dy: at.y - piece.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const at = toCm(e);
    // The length is fitted on release: changing it now would move the sheet under the pointer.
    setState((s) => ({
      ...s,
      manual: true,
      pieces: s.pieces.map((p) => {
        if (p.id !== d.id) return p;
        const size = pieceSize(p, s.designs);
        return { ...p, x: clamp(at.x - d.dx, 0, Math.max(0, s.sheet.w - size.w)), y: clamp(at.y - d.dy, 0, Math.max(0, s.sheet.l - size.h)) };
      }),
    }));
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setState(fitLength);
  };
  const onKey = (e: React.KeyboardEvent, piece: Piece) => {
    const step = e.shiftKey ? 1 : 0.1;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[e.key]) editPiece(piece.id, (p) => ({ x: Math.max(0, p.x + moves[e.key][0]), y: Math.max(0, p.y + moves[e.key][1]) }));
    else if (e.key === "r" || e.key === "R") editPiece(piece.id, (p) => ({ rotated: !p.rotated }));
    else if (e.key === "Delete" || e.key === "Backspace") removePiece(piece.id);
    else return;
    e.preventDefault();
  };

  const exportSheet = async () => {
    setNotice(null);
    setProgress(0);
    try {
      const px = (cm: number) => Math.round((cm / 2.54) * DPI);
      const [width, height] = [px(sheet.w), px(sheet.l)];
      const art = new Map<string, CanvasImageSource>(
        designs.map((d) => [d.id, hasEffects(d.effects) ? renderDesign(d.source, px(d.w), px(d.h), d.w, d.effects) : d.source]),
      );
      const { ctx } = makeCanvas(width, 256);
      const blob = await encodePng(
        width,
        height,
        DPI,
        (y, rows) => {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, width, 256);
          for (const p of pieces) {
            const d = designs.find((x) => x.id === p.design)!;
            const [x0, y0, w, h] = [px(p.x), px(p.y), px(d.w), px(d.h)];
            if (y0 >= y + rows || y0 + (p.rotated ? w : h) <= y) continue;
            if (p.rotated) ctx.setTransform(0, 1, -1, 0, x0 + h, y0 - y);
            else ctx.setTransform(1, 0, 0, 1, x0, y0 - y);
            ctx.drawImage(art.get(d.id)!, 0, 0, w, h);
          }
          return ctx.getImageData(0, 0, width, rows).data;
        },
        (done) => setProgress(Math.round(done * 100)),
      );
      save(blob, `retuerto-graphic-design-dtf-${sheet.w}x${sheet.l}cm-300ppp.png`);
      setNotice({ text: fill(copy.exported, { w: sheet.w, l: sheet.l, size: (blob.size / 1048576).toFixed(1) }), error: false });
    } catch {
      setNotice({ text: copy.exportError, error: true });
    }
    setProgress(null);
  };

  const saveProject = async () => {
    const data = await Promise.all(
      designs.map(async ({ id, name, file, w, h, effects }) => {
        const image = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
        return { id, name, w, h, effects, image };
      }),
    );
    save(new Blob([JSON.stringify({ kind: "dtf-sheet", version: 1, sheet, pieces, manual: state.manual, designs: data })], { type: "application/json" }), "retuerto-graphic-design-proyecto-dtf.json");
  };

  const openProject = async (file: File) => {
    setNotice(null);
    setLoading(true);
    try {
      const data = await readProject(file);
      const loaded: Design[] = [];
      for (const d of data.designs) loaded.push({ ...(await readDesign(await (await fetch(d.image)).blob(), d.name, d)), id: d.id });
      const known = new Set(loaded.map((d) => d.id));
      designs.forEach((d) => URL.revokeObjectURL(d.url));
      setSelected(null);
      setState({ designs: loaded, pieces: data.pieces.filter((p) => known.has(p.design)), sheet: data.sheet, manual: data.manual });
    } catch {
      setNotice({ text: copy.badProject, error: true });
    }
    setLoading(false);
  };

  const problems = [...(overlap.size ? [copy.overlap] : []), ...(outside.size ? [copy.outside] : [])];
  const active = pieces.find((p) => p.id === selected);
  // Selected piece on top.
  const ordered = active ? [...pieces.filter((p) => p !== active), active] : pieces;

  return (
    <div className="grid min-w-0 gap-6 rounded-[20px] border border-line bg-white p-4 min-[1025px]:grid-cols-[340px_minmax(0,1fr)] min-[1025px]:gap-8 min-[1025px]:p-6">
      <div className="flex min-w-0 flex-col gap-6">
        <section aria-label={copy.designs}>
          <h3 className="font-poppins text-[17px] font-semibold text-ink">{copy.designs}</h3>
          <input
            ref={images}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            hidden
            onChange={(e) => {
              const files = [...(e.target.files ?? [])];
              e.target.value = "";
              void addFiles(files);
            }}
          />
          <button type="button" className={cn(btn.primary, "mt-3 w-full")} disabled={busy} onClick={() => images.current?.click()}>
            <Upload className="size-[18px]" aria-hidden="true" />
            {copy.upload}
          </button>
          <p className="mt-2 font-figtree text-sm leading-[1.5] text-muted">{copy.uploadHint}</p>
          {!designs.length && (
            <button type="button" className={cn(btn.secondary, "mt-3 w-full")} disabled={busy} onClick={() => void loadSample()}>
              {copy.sample}
            </button>
          )}
          <ul className="mt-4 flex flex-col gap-3">
            {designs.map((d) => (
              <li key={d.id} className="rounded-2xl border border-line p-3">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local blob */}
                  <img src={d.url} alt="" className="size-12 shrink-0 rounded-lg bg-surface object-contain p-1" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-figtree text-[15px] font-semibold text-ink">{d.name}</p>
                    <p className={cn("font-figtree text-sm", effectiveDpi(d) < 150 ? "text-red-700" : "text-muted")}>{fill(copy.dpi, { dpi: effectiveDpi(d) })}</p>
                  </div>
                  <button type="button" className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand" aria-label={fill(copy.remove, { name: d.name })} disabled={busy} onClick={() => removeDesign(d)}>
                    <Trash2 className="size-[18px]" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <NumberField text={copy.width} value={d.w} min={1} max={LENGTH.max} disabled={busy} onCommit={(w) => void updateDesign(d, { w, h: Math.max(0.1, round((w * d.source.height) / d.source.width)) })} />
                  <NumberField text={copy.height} value={d.h} min={1} max={LENGTH.max} disabled={busy} onCommit={(h) => void updateDesign(d, { h, w: Math.max(0.1, round((h * d.source.width) / d.source.height)) })} />
                  <NumberField text={copy.copies} value={pieces.filter((p) => p.design === d.id).length} min={0} max={MAX_COPIES} step={1} disabled={busy} onCommit={(n) => setCopies(d.id, n)} />
                </div>
                <label className={cn(label, "mt-3")}>
                  {copy.background}
                  <select className={field} aria-describedby={`${d.id}-bg`} value={d.effects.knockout} disabled={busy} onChange={(e) => void updateDesign(d, { effects: { ...d.effects, knockout: e.target.value as Knockout } })}>
                    <option value="none">{copy.bgNone}</option>
                    <option value="white">{copy.bgWhite}</option>
                    <option value="black">{copy.bgBlack}</option>
                  </select>
                </label>
                <p id={`${d.id}-bg`} className="mt-1.5 font-figtree text-sm leading-[1.45] text-muted">{copy.backgroundHint}</p>
                <label className="mt-2 flex min-h-11 items-center gap-3 font-figtree text-sm text-ink">
                  <input type="checkbox" className="size-5 shrink-0 accent-brand-dark" checked={d.effects.halftone} disabled={busy} onChange={(e) => void updateDesign(d, { effects: { ...d.effects, halftone: e.target.checked } })} />
                  {copy.halftone}
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label={copy.sheet}>
          <h3 className="font-poppins text-[17px] font-semibold text-ink">{copy.sheet}</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <NumberField text={copy.sheetWidth} value={sheet.w} min={20} max={120} disabled={busy} onCommit={(w) => setSheet({ w })} />
            <NumberField text={copy.sheetLength} value={sheet.l} min={LENGTH.min} max={LENGTH.max} disabled={busy || sheet.auto} onCommit={(l) => setSheet({ l })} />
            <NumberField text={copy.margin} value={sheet.margin} min={0} max={5} disabled={busy} onCommit={(margin) => setSheet({ margin })} />
            <NumberField text={copy.gap} value={sheet.gap} min={0} max={5} disabled={busy} onCommit={(gap) => setSheet({ gap })} />
          </div>
          <label className="mt-2 flex min-h-11 items-center gap-3 font-figtree text-sm text-ink">
            <input type="checkbox" className="size-5 shrink-0 accent-brand-dark" checked={sheet.auto} disabled={busy} onChange={(e) => setSheet({ auto: e.target.checked })} />
            {copy.autoLength}
          </label>
        </section>
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-poppins text-[17px] font-semibold text-ink">{fill(copy.board, { w: sheet.w, l: sheet.l })}</h3>
          <p className="font-figtree text-sm text-muted">{fill(copy.usage, { n: pieces.length, p: Math.min(100, Math.round((used / (sheet.w * sheet.l)) * 100)) })}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={tool} disabled={busy || !pieces.length} onClick={() => setState(arrange)}>
            <LayoutGrid className="size-4" aria-hidden="true" />
            {copy.arrange}
          </button>
          <button type="button" className={tool} disabled={busy || !active} onClick={() => active && editPiece(active.id, (p) => ({ rotated: !p.rotated }))}>
            <RotateCw className="size-4" aria-hidden="true" />
            {copy.rotate}
          </button>
          <button type="button" className={tool} disabled={busy || !active} onClick={() => active && duplicatePiece(active.id)}>
            <Copy className="size-4" aria-hidden="true" />
            {copy.duplicate}
          </button>
          <button type="button" className={tool} disabled={busy || !active} onClick={() => active && removePiece(active.id)}>
            <Trash2 className="size-4" aria-hidden="true" />
            {copy.removeCopy}
          </button>
        </div>
        <div className="mt-3 max-h-[70vh] min-h-[260px] overflow-y-auto rounded-2xl bg-surface p-3 min-[1025px]:max-h-[760px] min-[1025px]:p-5">
          {pieces.length ? (
            <svg
              ref={board}
              viewBox={`0 0 ${sheet.w} ${sheet.l}`}
              role="group"
              aria-label={copy.boardLabel}
              className={cn("block w-full select-none bg-[repeating-conic-gradient(#e9ebe6_0_25%,#fff_0_50%)] bg-[length:16px_16px] shadow-[0_0_0_1px_var(--line)]", busy && "pointer-events-none opacity-60")}
              onPointerDown={(e) => e.target === e.currentTarget && setSelected(null)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              {ordered.map((p) => {
                const d = designs.find((x) => x.id === p.design)!;
                const size = pieceSize(p, designs);
                const bad = overlap.has(p.id) || outside.has(p.id);
                return (
                  <g
                    key={p.id}
                    tabIndex={0}
                    role="button"
                    aria-pressed={p.id === selected}
                    aria-label={fill(copy.piece, { name: d.name, w: size.w, h: size.h })}
                    className="cursor-move outline-none"
                    style={{ touchAction: p.id === selected ? "none" : "auto" }}
                    onPointerDown={(e) => onDown(e, p)}
                    onFocus={() => setSelected(p.id)}
                    onKeyDown={(e) => onKey(e, p)}
                  >
                    <image href={d.url} width={d.w} height={d.h} preserveAspectRatio="none" transform={p.rotated ? `translate(${p.x + d.h} ${p.y}) rotate(90)` : `translate(${p.x} ${p.y})`} />
                    <rect
                      x={p.x}
                      y={p.y}
                      width={size.w}
                      height={size.h}
                      fill={bad ? "rgba(200,30,30,.14)" : "transparent"}
                      stroke={bad ? "#b91c1c" : p.id === selected ? "#4a7322" : "rgba(0,0,0,.18)"}
                      strokeWidth={p.id === selected || bad ? 2 : 1}
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                );
              })}
            </svg>
          ) : (
            <p className="flex min-h-[236px] items-center justify-center px-6 text-center font-figtree text-[15px] text-muted">{copy.empty}</p>
          )}
        </div>
        {pieces.length > 0 && <p className="mt-2 font-figtree text-sm text-muted">{copy.moveHint}</p>}

        <div className="mt-4 font-figtree text-[15px] leading-[1.5]" aria-live="polite">
          {problems.map((p) => (
            <p key={p} className="font-semibold text-red-700">{p}</p>
          ))}
          {low.map((d) => (
            <p key={d.id} className="text-red-700">{fill(copy.lowDpi, { name: d.name, dpi: effectiveDpi(d) })}</p>
          ))}
          {notice ? <p className={notice.error ? "font-semibold text-red-700" : "font-semibold text-brand-dark"}>{notice.text}</p> : pieces.length > 0 && !problems.length && !low.length && <p className="text-brand-dark">{copy.ok}</p>}
        </div>
        <div className="mt-4 flex flex-col gap-3 min-[640px]:flex-row min-[640px]:flex-wrap">
          <button type="button" className={cn(btn.primary, "disabled:cursor-not-allowed disabled:opacity-40")} disabled={busy || !pieces.length || problems.length > 0} onClick={() => void exportSheet()}>
            <Download className="size-[18px]" aria-hidden="true" />
            {progress === null ? copy.export : fill(copy.exporting, { p: progress })}
          </button>
          <button type="button" className={cn(tool, "h-12 justify-center")} disabled={busy || !designs.length} onClick={() => void saveProject()}>
            <Save className="size-4" aria-hidden="true" />
            {copy.save}
          </button>
          <button type="button" className={cn(tool, "h-12 justify-center")} disabled={busy} onClick={() => project.current?.click()}>
            <FolderOpen className="size-4" aria-hidden="true" />
            {copy.open}
          </button>
          <input
            ref={project}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void openProject(file);
            }}
          />
        </div>
      </div>
    </div>
  );
}
