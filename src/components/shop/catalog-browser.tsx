"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { CatalogBrowserCopy } from "@/shop/types";
import { normalize, type ProductCardData } from "./card-data";
import { ProductCard } from "./product-card";
import { btn, chip, text } from "./ui";

/** One entry of the catalogue: a service or a function for online stores. */
export type CatalogItem = ProductCardData & {
  kind: "service" | "feature";
  /** Service category, or group of store functions. */
  section: string;
  sectors: string[];
  tryable: boolean;
};

type Option = { id: string; label: string };

type State = { q: string; show: string; cat: string; sector: string; price: string; demo: string; sort: string };
const initial: State = { q: "", show: "services", cat: "", sector: "", price: "", demo: "", sort: "" };
const keys = Object.keys(initial) as (keyof State)[];

function readUrl(): State {
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(keys.map((k) => [k, params.get(k) ?? initial[k]])) as State;
}

/** The filters live in the address, so a filtered catalogue can be shared. */
function writeUrl(state: State) {
  const params = new URLSearchParams(window.location.search);
  for (const k of keys) {
    if (state[k] === initial[k]) params.delete(k);
    else params.set(k, state[k]);
  }
  const query = params.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: Option[]; onChange: (value: string) => void }) {
  return (
    <label className="block min-w-0">
      <span className="font-figtree text-xs font-bold text-muted">{label}</span>
      <select
        value={options.some((o) => o.id === value) ? value : ""}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 h-11 w-full min-w-0 rounded-xl border border-line bg-white px-3 font-figtree text-[15px] text-ink outline-none focus:border-brand"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

/** Full catalogue with search, filters and sorting, all on the client. */
export function CatalogBrowser({
  locale,
  items,
  copy,
  categories,
  groups,
  sectors,
}: {
  locale: string;
  items: CatalogItem[];
  copy: CatalogBrowserCopy;
  categories: Option[];
  groups: Option[];
  sectors: Option[];
}) {
  const [state, setState] = useState<State>(initial);

  // The page is static: the filters in the address apply after loading.
  useEffect(() => {
    const sync = () => setState(readUrl());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const update = (change: Partial<State>) => {
    const next = { ...state, ...change };
    setState(next);
    writeUrl(next);
  };

  const features = state.show === "features";
  const words = normalize(state.q.trim()).split(/\s+/).filter(Boolean);
  const visible = items.filter(
    (i) =>
      (state.show === "all" || (features ? i.kind === "feature" : i.kind === "service")) &&
      (!state.cat || (features ? i.section : i.category) === state.cat) &&
      // Sector, price and demo describe services, not store functions.
      (features || !state.sector || i.sectors.includes(state.sector)) &&
      (features || !state.price || i.isQuote === (state.price === "quote")) &&
      (features || !state.demo || i.tryable) &&
      words.every((w) => i.search.includes(w)),
  );
  if (state.sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name, locale));
  if (state.sort === "buy" && !features) visible.sort((a, b) => Number(a.isQuote) - Number(b.isQuote));

  const any = { id: "", label: copy.any };
  const filtered = keys.some((k) => k !== "show" && k !== "sort" && state[k] !== initial[k]);

  return (
    <>
      <div id="buscar" className="scroll-mt-24 rounded-[20px] border border-line bg-white p-4 min-[1025px]:p-5">
        <label className="relative block">
          <span className="sr-only">{copy.search}</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" strokeWidth={1.8} aria-hidden="true" />
          <input
            type="search"
            value={state.q}
            // Typing changes the address when the field is left: browsers limit how often it can change.
            onChange={(e) => setState({ ...state, q: e.target.value })}
            onBlur={() => writeUrl(state)}
            placeholder={copy.placeholder}
            className="h-12 w-full rounded-full border border-transparent bg-surface pl-11 pr-4 font-figtree text-[15px] text-ink outline-none placeholder:text-muted focus:border-brand"
          />
        </label>
        <div role="group" aria-label={copy.type} className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
          {(["services", "features", "all"] as const).map((type) => (
            <button key={type} type="button" aria-pressed={state.show === type} onClick={() => update({ show: type, cat: "" })} className={cn(chip.base, state.show === type ? chip.active : chip.idle)}>
              {copy.types[type]}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 min-[1025px]:grid-cols-4">
          <Select label={copy.category} value={state.cat} options={[any, ...(features ? groups : categories)]} onChange={(cat) => update({ cat })} />
          {!features && (
            <>
              <Select label={copy.sector} value={state.sector} options={[{ id: "", label: copy.anySector }, ...sectors]} onChange={(sector) => update({ sector })} />
              <Select
                label={copy.price}
                value={state.price}
                options={[{ id: "", label: copy.prices.all }, { id: "priced", label: copy.prices.priced }, { id: "quote", label: copy.prices.quote }]}
                onChange={(price) => update({ price })}
              />
            </>
          )}
          <Select
            label={copy.sort}
            value={state.sort}
            options={[{ id: "", label: copy.sorts.recommended }, { id: "name", label: copy.sorts.name }, ...(features ? [] : [{ id: "buy", label: copy.sorts.buy }])]}
            onChange={(sort) => update({ sort })}
          />
        </div>
        {!features && (
          <label className="mt-4 inline-flex min-h-6 cursor-pointer items-center gap-2.5 font-figtree text-[15px] text-ink">
            <input type="checkbox" checked={state.demo === "1"} onChange={(e) => update({ demo: e.target.checked ? "1" : "" })} className="size-[18px] accent-brand-dark" />
            {copy.tryable}
          </label>
        )}
      </div>

      <div className="mt-6 flex min-h-9 flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="font-poppins text-[17px] font-semibold text-ink">
          {visible.length === 1 ? copy.result : copy.results.replace("{n}", String(visible.length))}
        </p>
        {filtered && (
          <button type="button" onClick={() => update({ ...initial, show: state.show, sort: state.sort })} className="font-figtree text-[15px] font-semibold text-brand-dark underline-offset-4 hover:underline">
            {copy.clear}
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-4 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
          {visible.map((item) => (
            <ProductCard key={item.id} data={item} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[20px] border border-dashed border-line bg-white px-6 py-10 text-center">
          <p className={text.small}>{copy.none}</p>
          <button type="button" onClick={() => update({ ...initial, show: "all" })} className={cn(btn.secondary, "mt-5")}>{copy.clear}</button>
        </div>
      )}
    </>
  );
}
