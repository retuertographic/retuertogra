// Responsive image variants for the static export (see src/lib/image-loader.ts).
// For every raster image under out/sites/**/images/, writes <name>.w<width>.webp
// for each configured width (never upscaled: wider requests get the original size).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT = path.join(process.cwd(), "out", "sites");
if (process.env.GITHUB_PAGES !== "true" || !fs.existsSync(OUT)) process.exit(0);

// Must match deviceSizes + imageSizes in next.config.ts.
const WIDTHS = [64, 128, 256, 384, 640, 828, 1200, 1920];
const RASTER = /\.(webp|jpe?g|png)$/i;
const VARIANT = /\.w\d+\.webp$/i;

function* files(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* files(full);
    else if (RASTER.test(entry.name) && !VARIANT.test(entry.name) && full.includes(`${path.sep}images${path.sep}`)) yield full;
  }
}

let count = 0;
const jobs = [];
for (const file of files(OUT)) {
  jobs.push(
    (async () => {
      const { width: original = 0 } = await sharp(file).metadata();
      for (const w of WIDTHS) {
        const target = file.replace(RASTER, `.w${w}.webp`);
        await sharp(file)
          .resize({ width: Math.min(w, original), withoutEnlargement: true })
          .webp({ quality: 74, effort: 4 })
          .toFile(target);
        count++;
      }
    })(),
  );
}
await Promise.all(jobs);
console.log(`image-variants: ${count} files written`);
