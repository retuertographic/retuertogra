import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static export served from
// https://<owner>.github.io/<repo>/ (see .github/workflows/deploy-pages.yml).
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? (process.env.PAGES_BASE_PATH ?? "") : "";
const siteOrigin = isGitHubPages ? (process.env.PAGES_ORIGIN ?? "") : "";

const nextConfig: NextConfig = {
  // Each locale has its own root layout (for <html lang>), so the 404 page
  // cannot be composed from a single layout.
  experimental: { globalNotFound: true },
  ...(isGitHubPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        // Pre-generated WebP variants (scripts/image-variants.mjs); keep the
        // widths in sync with WIDTHS there.
        images: {
          loader: "custom",
          loaderFile: "./src/lib/image-loader.ts",
          deviceSizes: [640, 828, 1200, 1920],
          imageSizes: [64, 128, 256, 384],
        },
        env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_ORIGIN: siteOrigin },
      }
    : {
        output: "standalone",
      }),
};

export default nextConfig;
