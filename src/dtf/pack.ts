/** Rectangle packing for the DTF sheet (skyline, bottom-left). All sizes in cm. */

export type PackItem = { key: string; w: number; h: number };
export type PackedItem = { key: string; x: number; y: number; rotated: boolean };

type Segment = { x: number; y: number; w: number };
const EPS = 1e-6;

/** Lowest y at which a box of width `w` rests when its left side is on segment `i`. */
function restingY(skyline: Segment[], i: number, w: number, total: number): number | null {
  if (skyline[i].x + w > total + EPS) return null;
  let y = 0;
  let left = w;
  for (let j = i; left > EPS; j++) {
    y = Math.max(y, skyline[j].y);
    left -= skyline[j].w;
  }
  return y;
}

function raise(skyline: Segment[], x: number, top: number, w: number): Segment[] {
  const end = x + w;
  const next: Segment[] = [];
  for (const s of skyline) {
    const sEnd = s.x + s.w;
    if (sEnd <= x + EPS || s.x >= end - EPS) {
      next.push(s);
      continue;
    }
    if (s.x < x - EPS) next.push({ x: s.x, y: s.y, w: x - s.x });
    if (sEnd > end + EPS) next.push({ x: end, y: s.y, w: sEnd - end });
  }
  next.push({ x, y: top, w });
  next.sort((a, b) => a.x - b.x);
  return next.reduce<Segment[]>((out, s) => {
    const last = out[out.length - 1];
    if (last && Math.abs(last.y - s.y) < EPS) last.w += s.w;
    else out.push({ ...s });
    return out;
  }, []);
}

function packInOrder(items: PackItem[], width: number, margin: number, gap: number) {
  // Every box carries its gap on the right and below, so the strip gets one extra gap.
  const total = width - margin * 2 + gap;
  let skyline: Segment[] = [{ x: 0, y: 0, w: total }];
  const placed: PackedItem[] = [];
  let bottom = 0;
  for (const item of items) {
    let best: { x: number; y: number; w: number; h: number; rotated: boolean } | null = null;
    for (const rotated of [false, true]) {
      const w = (rotated ? item.h : item.w) + gap;
      const h = (rotated ? item.w : item.h) + gap;
      for (let i = 0; i < skyline.length; i++) {
        const y = restingY(skyline, i, w, total);
        if (y === null) continue;
        if (!best || y + h < best.y + best.h - EPS || (y + h < best.y + best.h + EPS && skyline[i].x < best.x - EPS)) {
          best = { x: skyline[i].x, y, w, h, rotated };
        }
      }
    }
    if (!best) {
      // Wider than the sheet in both directions: leave it at the end so the user sees the warning.
      placed.push({ key: item.key, x: margin, y: margin + bottom, rotated: false });
      bottom += item.h + gap;
      skyline = [{ x: 0, y: bottom, w: total }];
      continue;
    }
    placed.push({ key: item.key, x: margin + best.x, y: margin + best.y, rotated: best.rotated });
    skyline = raise(skyline, best.x, best.y + best.h, best.w);
    bottom = Math.max(bottom, best.y + best.h);
  }
  return { placed, length: items.length ? bottom - gap + margin * 2 : 0 };
}

/** Tries a few orders and keeps the one that uses the least length. */
export function packSheet(items: PackItem[], width: number, margin: number, gap: number) {
  const orders: ((a: PackItem, b: PackItem) => number)[] = [
    (a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h),
    (a, b) => b.w * b.h - a.w * a.h,
    (a, b) => Math.min(b.w, b.h) - Math.min(a.w, a.h),
    (a, b) => b.h - a.h,
  ];
  return orders
    .map((order) => packInOrder([...items].sort(order), width, margin, gap))
    .reduce((best, r) => (r.length < best.length - EPS ? r : best));
}
