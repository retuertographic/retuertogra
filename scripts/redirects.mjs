// Redirect pages for the old WordPress URLs (GitHub Pages cannot send 301s).
// Runs after `next build` (npm "postbuild") on static exports only: writes
// out/<old path>/index.html with canonical + meta refresh + JS replace, so the
// old address forwards to its new page and search engines consolidate on it.
//
// Old URLs come from https://retuertographicdesign.com/wp-sitemap.xml and the
// site menus. Paths that the new site already serves with the same address
// (/services/, /contact/, /blog/, /faq/, /case-studies/, legal pages, /es/ legal
// pages…) need no redirect. Demo content of the old theme (furniture posts, hello-world,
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
  "/graphic-design-branding/": "/services/graphic-design/",
  "/web-development/": "/services/web-development/",
  "/e-commerce-optimization/": "/services/online-stores/",
  "/mobile-apps/": "/services/web-mobile-applications/",
  "/ai-automations/": "/services/automation/",
  "/video-production/": "/services/marketing-social-media/video-production/",
  "/digital-marketing-ad-campaigns/": "/services/marketing-social-media/ad-campaigns/",
  // /about-us/ is served again by the new "About us" page.
  "/about-us-2/": "/about-us/",
  "/about-us-3/": "/about-us/",
  "/retuerto-graphic-design/": "/",
  "/book-an-appointment/": "/contact/",
  "/shopx/": "/shop/catalogue/",
  "/store-manager/": "/shop/catalogue/",
  // Short address of the product customiser, easy to dictate
  "/configuradordeproductos/": "/servicios/desarrollo-web/personalizador-de-productos/",
  // Spanish
  "/es/contact/": "/contacto/",
  "/es/tienda/": "/tienda/catalogo/",
  // The shop areas now hold only the catalogue
  "/shop/": "/shop/catalogue/",
  "/shop/products/": "/shop/catalogue/",
  "/shop/contact/": "/contact/",
  "/tienda/": "/tienda/catalogo/",
  "/tienda/productos/": "/tienda/catalogo/",
  "/tienda/contacto/": "/contacto/",
  "/laden/": "/laden/katalog/",
  "/laden/produkte/": "/laden/katalog/",
  "/laden/kontakt/": "/kontakt/",
  // The customiser moved from graphic design to web development
  "/shop/graphic-design/online-product-customiser/": "/services/web-development/online-product-customiser/",
  "/tienda/diseno-grafico/personalizador-de-productos/": "/servicios/desarrollo-web/personalizador-de-productos/",
  "/laden/grafikdesign/produktkonfigurator/": "/leistungen/webentwicklung/produktkonfigurator/",
};

/**
 * Until December 2026 the services lived under the shop area: every category and
 * service page keeps a redirect from its old address (/tienda/<path>/ →
 * /servicios/<path>/). Pages created after the move are listed in `skip`.
 */
const movedAreas = [
  { from: "shop", to: "services", skip: ["online-stores", "web-development/online-product-customiser"] },
  { from: "tienda", to: "servicios", skip: ["tiendas-online", "desarrollo-web/personalizador-de-productos"] },
  { from: "laden", to: "leistungen", skip: ["onlineshops", "webentwicklung/produktkonfigurator"] },
];

for (const { from, to, skip } of movedAreas) {
  const root = path.join(OUT, to);
  for (const entry of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || entry.name !== "index.html") continue;
    const page = path.relative(root, entry.parentPath).split(path.sep).join("/");
    if (!page || skip.some((s) => page === s || page.startsWith(`${s}/`))) continue;
    internal[`/${from}/${page}/`] = `/${to}/${page}/`;
  }
}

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
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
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
