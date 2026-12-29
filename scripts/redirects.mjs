// Redirect pages for the old WordPress URLs (GitHub Pages cannot send 301s).
// Runs after `next build` (npm "postbuild") on static exports only: writes
// out/<old path>/index.html with canonical + meta refresh + JS replace, so the
// old address forwards to its new page and search engines consolidate on it.
//
// Old URLs come from https://retuertographicdesign.com/wp-sitemap.xml and the
// site menus. Paths that the new site already serves with the same address
// (/shop/, /blog/, /faq/, /case-studies/, legal pages, /es/ legal pages…) need
// no redirect. Demo content of the old theme (furniture posts, hello-world,
// templately pages) is left to 404 on purpose.

import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
if (process.env.GITHUB_PAGES !== "true" || !fs.existsSync(OUT)) process.exit(0);

const base = process.env.PAGES_BASE_PATH ?? "";
const origin = process.env.PAGES_ORIGIN ?? "";
const wooOrigin = (process.env.NEXT_PUBLIC_WOO_ORIGIN || "https://shop.retuertographicdesign.com").replace(/\/$/, "");

/** Old path → new path on this site. */
const internal = {
  // English (WordPress default language)
  "/services/": "/shop/products/",
  "/graphic-design-branding/": "/shop/graphic-design/",
  "/web-development/": "/shop/web-development/",
  "/e-commerce-optimization/": "/shop/web-development/",
  "/mobile-apps/": "/shop/web-mobile-applications/",
  "/ai-automations/": "/shop/automation/",
  "/video-production/": "/shop/marketing-social-media/video-production/",
  "/digital-marketing-ad-campaigns/": "/shop/marketing-social-media/ad-campaigns/",
  // /about-us/ is served again by the new "About us" page.
  "/about-us-2/": "/about-us/",
  "/about-us-3/": "/about-us/",
  "/retuerto-graphic-design/": "/",
  "/contact/": "/shop/contact/",
  "/book-an-appointment/": "/shop/contact/",
  "/shopx/": "/shop/",
  "/store-manager/": "/shop/",
  // Short address of the product customiser, easy to dictate
  "/configuradordeproductos/": "/tienda/diseno-grafico/personalizador-de-productos/",
  // Spanish
  "/es/contact/": "/tienda/contacto/",
  "/es/tienda/": "/tienda/",
};

/** WooCommerce pages: they move with the store (shop.retuertographicdesign.com). */
const woo = [
  "/cart/",
  "/checkout/",
  "/my-account/",
  "/product/email-marketing-tool-basic/",
  "/product/email-marketing-tool-medium/",
  "/product/custom-payment-amount/",
  "/product-category/data/",
  "/product-category/email/",
];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page(target, canonical) {
  const t = escape(target);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${escape(canonical)}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${t}">
<script>location.replace(${JSON.stringify(target)} + location.hash)</script>
</head>
<body><p><a href="${t}">${t}</a></p></body>
</html>
`;
}

function write(from, target, canonical) {
  const file = path.join(OUT, from, "index.html");
  if (fs.existsSync(file)) throw new Error(`Redirect ${from} would overwrite an existing page`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(target, canonical));
}

let count = 0;
for (const [from, to] of Object.entries(internal)) {
  if (!fs.existsSync(path.join(OUT, to, "index.html"))) throw new Error(`Redirect target ${to} (from ${from}) does not exist`);
  write(from, `${base}${to}`, `${origin}${base}${to}`);
  count++;
}

// Once this site serves the main domain, the store must be on its own origin,
// or these pages would redirect to themselves.
const siteHost = origin ? new URL(origin).host : "";
if (new URL(wooOrigin).host === siteHost) {
  console.warn(`redirects: WooCommerce origin ${wooOrigin} is this site; skipping store redirects (set WOO_ORIGIN).`);
} else {
  for (const from of woo) {
    write(from, `${wooOrigin}${from}`, `${wooOrigin}${from}`);
    count++;
  }
}
console.log(`redirects: ${count} redirect pages written`);
