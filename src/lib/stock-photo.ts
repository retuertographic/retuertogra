import fs from "node:fs";
import path from "node:path";
import { ASSET_BASE } from "@/config/site";

/**
 * Stock photo stored in public/sites/retuertographicdesign/images/stock/<kind>/<id>.webp,
 * or `fallback` while that file has not been added yet (build time, server only).
 */
export function stockPhoto(kind: string, id: string, fallback: string): string {
  const file = path.join(process.cwd(), "public", "sites", "retuertographicdesign", "images", "stock", kind, `${id}.webp`);
  return fs.existsSync(file) ? `${ASSET_BASE}/stock/${kind}/${id}.webp` : fallback;
}
