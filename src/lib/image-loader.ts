// next/image loader for the static export (GitHub Pages has no image optimizer).
// Raster images under /images/ are served as pre-generated WebP variants
// "<name>.w<width>.webp", written after the build by scripts/image-variants.mjs
// for every width in IMAGE_WIDTHS (deviceSizes + imageSizes in next.config.ts).
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!/\/images\/.+\.(webp|jpe?g|png)$/i.test(src)) return src;
  return src.replace(/\.(webp|jpe?g|png)$/i, `.w${width}.webp`);
}
