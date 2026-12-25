/**
 * Builds the WooCommerce shop page (docs/elementor/tienda/) for Elementor + Templately.
 * Run: npx tsx scripts/elementor-shop.ts
 *
 * One template serves both languages: texts carry lang="es" / lang="en" and CSS shows
 * the one that matches <html lang>, which WPML sets. WooCommerce products come from the
 * [products] shortcode; services without a WooCommerce product come from src/shop.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { categories, getCategory, products } from "@/shop/catalog";
import { en } from "@/shop/i18n/en";
import { es } from "@/shop/i18n/es";
import { shopPath, type ShopRoute } from "@/shop/routes";
import type { CategoryId, Product } from "@/shop/types";

const SITE = "https://retuertographicdesign.com";
const IMAGES = `${SITE}/sites/retuertographicdesign/images`;
const PAY = {
  es: "https://shop.retuertographicdesign.com/es/producto/abono-personalizado/",
  en: "https://shop.retuertographicdesign.com/product/custom-payment-amount/",
};
/** WooCommerce products that replace a catalogue card, besides the service's own slugs. */
const WOO_SLUGS: Partial<Record<Product["id"], string[]>> = { "data-protection": ["data-protection-platform"] };
/**
 * Data protection: 180 € the first year, then 150 €/year (confirmed 2026-12-25). In
 * WooCommerce that is 150 €/year + 30 € signup fee. While the product still charges the
 * old 2.50 €/month + 120 €, its card is replaced by the catalogue one.
 */
const OLD_PRICE = { slug: "data-protection-platform", amounts: "2.5,120" };
const NEW_PRICE = "150,30";
/** WooCommerce ids of the open-amount product (EN, ES): shown as a full-width band. */
const OPEN_AMOUNT = [1256, 1260];

const langs = ["es", "en"] as const;
type Lang = (typeof langs)[number];
const copy = { es, en };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const href = (l: Lang, route: ShopRoute) => `${SITE}/${l === "es" ? "tienda" : "shop"}/${shopPath(l, route).map((s) => `${s}/`).join("")}`;
const quote = (l: Lang) => `${href(l, { type: "contact" })}#form`;
const whatsapp = (l: Lang) => `https://wa.me/34922971723?text=${encodeURIComponent(copy[l].ui.whatsappMessage)}`;
const both = (f: (l: Lang) => string) => langs.map(f).join("");
const t = (esText: string, enText: string) => `<span lang="es">${esc(esText)}</span><span lang="en">${esc(enText)}</span>`;

const euros = (l: Lang, n: number) => {
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return `${l === "es" ? s.replace(".", ",") : s} €`;
};

function price(l: Lang, p: Product): string {
  const { ui } = copy[l];
  if (p.price.kind === "quote") return "";
  if (p.price.kind === "from") {
    const per = p.price.period === "month" ? ui.price.perMonth : p.price.period === "year" ? ui.price.perYear : "";
    return `<span class="rgd-price"><small>${ui.price.from}</small> ${euros(l, p.price.amount)}<small>${per}</small></span>`;
  }
  const [first, next] = p.price.tiers;
  return `<span class="rgd-price">${euros(l, first.amount)} <small>${l === "es" ? "el primer año, luego" : "first year, then"} ${euros(l, next.amount)}${ui.price.perYear}</small></span>`;
}

function card(p: Product): string {
  const priced = p.price.kind !== "quote";
  const slugs = priced ? [es.products[p.id].slug, en.products[p.id].slug, ...(WOO_SLUGS[p.id] ?? [])] : [es.products[p.id].slug, en.products[p.id].slug];
  return `<article class="rgd-card" data-cat="${p.category}" data-woo="${[...new Set(slugs)].join(" ")}">
<img src="${IMAGES}/stock/products/${p.id}.w640.webp" alt="" width="640" height="427" loading="lazy" decoding="async">
${both((l) => {
  const c = copy[l].products[p.id];
  const buy = priced ? PAY[l] : quote(l);
  const label = priced ? copy[l].ui.cta.buy : copy[l].ui.quoteShort;
  return `<div class="rgd-card__body" lang="${l}">
<h3><a href="${href(l, { type: "product", id: p.id })}">${esc(c.shortName ?? c.name)}</a></h3>
<p>${esc(c.summary)}</p>
${price(l, p)}
<a class="rgd-btn ${priced ? "rgd-btn--buy" : "rgd-btn--quote"}" href="${buy}">${esc(label)}<span class="rgd-sr">: ${esc(c.shortName ?? c.name)}</span></a>
</div>
`;
})}</article>`;
}

const chip = (id: CategoryId | "all", inner: string) => `<button type="button" class="rgd-chip" data-filter="${id}" aria-pressed="${id === "all"}">${inner}</button>`;
const search = (l: Lang) =>
  `<input lang="${l}" type="search" class="rgd-search" aria-label="${esc(copy[l].ui.search.label)}" placeholder="${esc(copy[l].ui.search.placeholder)}" autocomplete="off">`;

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap");
/* Lienzo: la plantilla ocupa todo el ancho y cada bloque se centra a 1200 px */
body.woocommerce-shop .site-main{max-width:none;padding-left:0;padding-right:0}
.rgd-s,.rgd-woo{--brand:#84bc41;--brand-dark:#4a7322;--brand-deep:#3f651d;--brand-soft:#eef6e4;--ink:#232323;--muted:#5f636a;--surface:#f5f5f1;--line:#e2e2db;font-family:"Figtree",sans-serif;font-size:16px;line-height:1.55;color:var(--ink);text-align:left}
.rgd-s *,.rgd-woo *{box-sizing:border-box}
html[lang^="es"] .rgd-s [lang="en"],html:not([lang^="es"]) .rgd-s [lang="es"]{display:none!important}
.rgd-s h1,.rgd-s h2,.rgd-s h3,.rgd-s p,.rgd-s ol{margin:0;padding:0}
.rgd-s h1,.rgd-s h2,.rgd-s h3{font-family:"Poppins",sans-serif;color:var(--ink);text-wrap:balance}
.rgd-s a{text-decoration:none}
.rgd-s :focus-visible,.rgd-woo :focus-visible{outline:3px solid var(--brand-dark);outline-offset:3px}
.rgd-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.rgd-in,.rgd-woo ul.products{width:100%;max-width:1200px;margin-left:auto!important;margin-right:auto!important;padding-left:16px!important;padding-right:16px!important}
/* Cabecera de la tienda */
.rgd-hero{position:relative;overflow:hidden;background:var(--surface)}
.rgd-hero__grid{display:grid;gap:32px;align-items:center;padding-top:40px;padding-bottom:36px}
.rgd-s .rgd-hero h1{font-size:clamp(33px,4.4vw,54px);line-height:1.1;font-weight:700;letter-spacing:-.02em}
.rgd-s .rgd-hero p{margin-top:16px;max-width:52ch;font-size:17px;color:var(--muted)}
.rgd-hero__pic{display:none}
/* Buscador y categorías */
.rgd-bar{padding-top:20px;padding-bottom:20px;border-bottom:1px solid var(--line);background:#fff}
.rgd-bar__in{display:flex;flex-direction:column;gap:14px}
.rgd-s input.rgd-search{width:100%;height:48px;margin:0;padding:0 20px;border:1px solid #8b8f87;border-radius:999px;background:#fff;color:var(--ink);font:500 16px "Figtree",sans-serif;box-shadow:none;-webkit-appearance:none;appearance:none}
.rgd-s input.rgd-search::placeholder{color:var(--muted);opacity:1}
.rgd-chips{display:flex;gap:8px;overflow-x:auto;margin:0 -16px;padding:3px 16px;scrollbar-width:none}
.rgd-chips::-webkit-scrollbar{display:none}
.rgd-s button.rgd-chip{flex:none;min-height:44px;margin:0;padding:0 16px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--ink);font:600 14px "Figtree",sans-serif;letter-spacing:0;text-transform:none;box-shadow:none;cursor:pointer;transition:background .15s,border-color .15s}
.rgd-s button.rgd-chip:hover{border-color:var(--brand-dark);background:var(--brand-soft);color:var(--ink)}
.rgd-s button.rgd-chip[aria-pressed="true"]{border-color:var(--ink);background:var(--ink);color:#fff}
/* Títulos de bloque */
.rgd-head{padding-top:48px;padding-bottom:24px}
.rgd-s .rgd-head h2{font-size:clamp(25px,3vw,38px);line-height:1.18;font-weight:700;letter-spacing:-.015em}
.rgd-s .rgd-head p{margin-top:10px;max-width:62ch;color:var(--muted)}
/* Rejillas y tarjetas (WooCommerce y catálogo comparten aspecto) */
.rgd-grid,.rgd-woo ul.products{display:grid!important;grid-template-columns:minmax(0,1fr);gap:16px;list-style:none!important;margin-top:0!important;margin-bottom:0!important}
.rgd-woo ul.products::before,.rgd-woo ul.products::after{display:none!important;content:none!important}
.rgd-grid--priced{padding-top:16px;padding-bottom:56px}
.rgd-card,.rgd-woo ul.products li.product{position:relative;display:flex;flex-direction:column;float:none!important;clear:none!important;width:auto!important;margin:0!important;padding:0!important;overflow:hidden;border:1px solid var(--line);border-radius:20px;background:#fff;text-align:left;transition:border-color .2s,box-shadow .2s}
.rgd-card:hover,.rgd-woo ul.products li.product:hover{border-color:var(--brand);box-shadow:0 18px 36px -24px rgba(74,115,34,.55)}
.rgd-s .rgd-card img,.rgd-woo ul.products li.product a img{display:block;width:100%;height:auto;aspect-ratio:16/9;margin:0;object-fit:cover;border-radius:0}
.rgd-card__body{display:flex;flex:1;flex-direction:column;padding:20px 22px 22px}
.rgd-s .rgd-card h3,.rgd-woo ul.products li.product .woocommerce-loop-product__title{font-family:"Poppins",sans-serif;font-size:18px;line-height:1.32;font-weight:600;color:var(--ink)}
.rgd-s .rgd-card h3 a{color:inherit}
.rgd-s .rgd-card h3 a::after{content:"";position:absolute;inset:0}
.rgd-s .rgd-card p{margin:8px 0 18px;font-size:15px;line-height:1.5;color:var(--muted)}
.rgd-price,.rgd-woo ul.products li.product .price{display:block;margin:auto 0 0!important;font-family:"Poppins",sans-serif;font-size:24px;line-height:1.3;font-weight:700;color:var(--ink)!important}
.rgd-price small,.rgd-woo ul.products li.product .price span:not(.woocommerce-Price-amount):not(.woocommerce-Price-currencySymbol):not(.rgd-price){font-family:"Figtree",sans-serif;font-size:14px;font-weight:500;color:var(--muted)!important}
.rgd-woo ul.products li.product .price span .woocommerce-Price-amount{font-size:inherit}
.rgd-woo ul.products li.product a.woocommerce-LoopProduct-link{display:flex;flex:1;flex-direction:column;color:inherit;text-decoration:none}
.rgd-woo ul.products li.product .woocommerce-loop-product__title{margin:0;padding:20px 22px 18px}
.rgd-woo ul.products li.product .price{padding:0 22px}
/* El importe de alta hereda el tamaño pequeño */
.rgd-woo ul.products li.product .price span.rgd-fee{display:block;margin-top:2px}
.rgd-woo ul.products li.product .price span.rgd-fee *{font:inherit;color:inherit}
/* Botones */
.rgd-s a.rgd-btn,.rgd-woo ul.products li.product a.button,.rgd-woo ul.products li.product a.added_to_cart{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;margin:0;padding:10px 24px;border:1px solid transparent;border-radius:999px;font:600 15px/1.2 "Figtree",sans-serif;text-align:center;text-decoration:none;transition:background .15s,color .15s}
.rgd-s .rgd-card a.rgd-btn{margin-top:16px}
.rgd-s .rgd-grid--custom .rgd-card a.rgd-btn{margin-top:auto}
.rgd-woo ul.products li.product a.button,.rgd-woo ul.products li.product a.added_to_cart{margin:16px 22px 22px}
.rgd-woo ul.products li.product a.added_to_cart{margin-top:-10px}
.rgd-s a.rgd-btn--buy,.rgd-woo ul.products li.product a.button{background:var(--brand-dark);color:#fff}
.rgd-s a.rgd-btn--buy:hover,.rgd-woo ul.products li.product a.button:hover{background:var(--brand-deep);color:#fff}
.rgd-s a.rgd-btn--quote,.rgd-woo ul.products li.product a.added_to_cart{border-color:var(--ink);background:#fff;color:var(--ink)}
.rgd-s a.rgd-btn--quote:hover,.rgd-woo ul.products li.product a.added_to_cart:hover{background:var(--ink);color:#fff}
/* Importe libre: franja a todo el ancho, siempre al final */
${OPEN_AMOUNT.map((id) => `.rgd-woo ul.products li.product.post-${id}`).join(",")}{order:99;grid-column:1/-1;background:var(--brand-soft);border-color:#cfe3b4}
${OPEN_AMOUNT.map((id) => `.rgd-woo ul.products li.product.post-${id} .price`).join(",")}{display:none!important}
.rgd-open__text{display:block;margin:-12px 0 0;padding:0 22px 4px;font-size:15px;color:var(--muted)}
/* A medida */
.rgd-custom{background:var(--surface);padding-bottom:56px}
.rgd-none{padding-top:40px;padding-bottom:56px}
.rgd-s .rgd-none a{color:var(--brand-dark);font-weight:600;text-decoration:underline;text-underline-offset:3px}
/* Pasos y cierre */
.rgd-steps{padding-top:56px;padding-bottom:16px}
.rgd-s .rgd-steps h2{font-size:clamp(24px,2.6vw,32px);line-height:1.2;font-weight:700}
.rgd-s .rgd-steps ol{display:grid;gap:20px;margin-top:24px;list-style:none;counter-reset:p}
.rgd-steps li{position:relative;padding:18px 0 0 0;border-top:3px solid var(--brand);counter-increment:p}
.rgd-steps b{display:block;font-family:"Poppins",sans-serif;font-size:17px;font-weight:600}
.rgd-steps b::before{content:counter(p) ". "}
.rgd-steps li div{color:var(--muted)}
.rgd-cta{padding-top:32px;padding-bottom:64px}
.rgd-cta__box{position:relative;overflow:hidden;display:grid;gap:24px;padding:32px 24px;border-radius:28px;background:var(--ink)}
.rgd-s .rgd-cta h2{font-size:clamp(25px,3vw,36px);line-height:1.18;font-weight:700;color:#fff}
.rgd-s .rgd-cta p{margin-top:12px;max-width:48ch;color:#d9dad6}
.rgd-cta__btns>div{display:grid;gap:12px}
.rgd-s .rgd-cta a.rgd-btn{border-color:#fff;background:#fff;color:var(--ink)}
.rgd-s .rgd-cta a.rgd-btn:hover{background:var(--brand-soft)}
.rgd-s .rgd-cta a.rgd-btn--wa{background:transparent;color:#fff}
.rgd-s .rgd-cta a.rgd-btn--wa:hover{background:#fff;color:var(--ink)}
@media (max-width:639px){
.rgd-grid--custom{gap:12px}
.rgd-grid--custom .rgd-card{display:grid;grid-template-columns:104px minmax(0,1fr);border-radius:16px}
.rgd-s .rgd-grid--custom .rgd-card img{height:100%;aspect-ratio:auto;min-height:132px;position:absolute;left:0;top:0;width:104px}
.rgd-grid--custom .rgd-card__body{grid-column:2;padding:14px 16px 8px}
.rgd-s .rgd-grid--custom .rgd-card h3{font-size:16px}
.rgd-s .rgd-grid--custom .rgd-card p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin:4px 0 0;font-size:14px}
.rgd-s .rgd-grid--custom .rgd-card a.rgd-btn{justify-content:flex-start;min-height:44px;margin-top:0;padding:0;border:0;background:none;color:var(--brand-dark);text-decoration:underline;text-underline-offset:3px}
}
@media (min-width:640px){
.rgd-grid,.rgd-woo ul.products{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.rgd-grid--priced{padding-top:20px}
.rgd-s .rgd-steps ol{grid-template-columns:repeat(3,1fr)}
.rgd-cta__btns>div{display:flex;flex-wrap:wrap;gap:12px}
${OPEN_AMOUNT.map((id) => `.rgd-woo ul.products li.product.post-${id}`).join(",")}{flex-direction:row;align-items:center}
${OPEN_AMOUNT.map((id) => `.rgd-woo ul.products li.product.post-${id} a.woocommerce-LoopProduct-link`).join(",")}{display:grid;grid-template-columns:200px 1fr;grid-template-rows:1fr 1fr;min-height:128px}
${OPEN_AMOUNT.map((id) => `.rgd-woo ul.products li.product.post-${id} .woocommerce-loop-product__title`).join(",")}{align-self:end;padding-bottom:16px}
${OPEN_AMOUNT.map((id) => `.rgd-woo ul.products li.product.post-${id} a img`).join(",")}{grid-row:1/3;height:100%;min-height:128px;aspect-ratio:auto;max-height:150px}
${OPEN_AMOUNT.map((id) => `.rgd-woo ul.products li.product.post-${id} a.button`).join(",")}{flex:none;margin:22px}
}
@media (min-width:1025px){
.rgd-hero__grid{grid-template-columns:1.25fr 1fr;min-height:340px;padding-top:44px;padding-bottom:44px}
.rgd-hero__pic{display:block;position:relative;height:300px}
.rgd-hero__pic::before{content:"";position:absolute;right:-190px;bottom:-190px;width:380px;height:380px;border-radius:50%;background:var(--brand)}
.rgd-s .rgd-hero__pic img{position:absolute;right:56px;top:0;width:300px;height:300px;max-width:none;border:8px solid #fff;border-radius:50%;object-fit:cover;object-position:28% center}
.rgd-bar__in{flex-direction:row;align-items:center;gap:20px}
.rgd-s input.rgd-search{flex:0 0 262px;padding:0 18px;font-size:15px}
.rgd-s input.rgd-search[lang="en"]{flex-basis:290px}
.rgd-chips{flex-wrap:wrap;margin:0;padding:3px 0;overflow:visible}
.rgd-s button.rgd-chip{min-height:38px;padding:0 13px}
.rgd-head{padding-top:64px;padding-bottom:28px}
.rgd-woo ul.products,.rgd-grid--priced{grid-template-columns:repeat(3,minmax(0,1fr))}
.rgd-grid--custom{grid-template-columns:repeat(4,minmax(0,1fr))}
.rgd-grid--custom .rgd-card__body{padding:18px 18px 20px}
.rgd-s .rgd-grid--custom .rgd-card h3{font-size:17px}
.rgd-cta__box{grid-template-columns:1fr auto;align-items:center;padding:52px 56px}
}
@media (prefers-reduced-motion:reduce){.rgd-s *,.rgd-woo *{transition:none!important}}
`.trim();

const top = `<!-- Retuerto Graphic Design · tienda (ES + EN) · bloque 1 de 3: widget HTML, encima de los productos -->
<style>
${CSS}
</style>
<div class="rgd-s" data-rgd="top">
<section class="rgd-hero"><div class="rgd-in rgd-hero__grid">
<div>
<h1>${t("Elige lo que tu negocio necesita", "Pick what your business needs")}</h1>
<p>${t(
  "Contrata online los servicios con precio y pide presupuesto de los que hacemos a tu medida. Te atendemos desde Santa Cruz de Tenerife.",
  "Order the priced services online and ask for a quote on the ones we tailor to you. We're based in Santa Cruz de Tenerife.",
)}</p>
</div>
<div class="rgd-hero__pic"><img src="${IMAGES}/hero-1.webp" alt="" width="300" height="300"></div>
</div></section>
<div class="rgd-bar"><div class="rgd-in rgd-bar__in">
${both(search)}
<div class="rgd-chips" role="group" aria-label="${esc("Categorías / Categories")}">
${chip("all", t(es.ui.search.all, en.ui.search.all))}
${categories.map((c) => chip(c.id, t(es.categories[c.id].chip, en.categories[c.id].chip))).join("\n")}
</div>
</div></div>
<div class="rgd-in rgd-head" data-head="buy">
<h2>${t("Contrata online", "Order online")}</h2>
<p>${t("Precio a la vista y pago seguro en esta misma tienda.", "Clear prices and secure payment right here in the shop.")}</p>
</div>
</div>`;

const SHORTCODE = `[products limit="-1" columns="3" orderby="menu_order" order="ASC" visibility="visible" cache="false"]`;

/** Runs after the shortcode. nowprocket: WP Rocket must not delay it until the first interaction. */
const JS = `
(function(){
var root=document.querySelector('[data-rgd="top"]');if(!root)return;
var es=/^es/i.test(document.documentElement.lang);
var q=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var norm=function(s){return (s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase()};
var show=function(el,on){if(el)el.style.setProperty('display',on?'':'none',on?'':'important')};
var slugOf=function(li){var a=li.querySelector('a[href]');return a?a.pathname.split('/').filter(Boolean).pop():''};
var list=document.querySelector('.rgd-woo ul.products');
var woo=q('.rgd-woo ul.products li.product');
var cards=q('.rgd-card');
/* Categorías de WooCommerce -> botones del filtro */
var CATS=${JSON.stringify(
  Object.fromEntries([
    ...categories.flatMap((c) => langs.map((l) => [copy[l].categories[c.id].slug, c.id])),
    ["email", "marketing"],
  ]),
)};
var BY_SLUG=${JSON.stringify(
  Object.fromEntries(products.flatMap((p) => [...new Set([es.products[p.id].slug, en.products[p.id].slug, ...(WOO_SLUGS[p.id] ?? [])])].map((s) => [s, getCategory(p.category).id]))),
)};
var PHOTO=${JSON.stringify(
  Object.fromEntries(products.flatMap((p) => [...new Set([es.products[p.id].slug, en.products[p.id].slug, ...(WOO_SLUGS[p.id] ?? [])])].map((s) => [s, p.id]))),
)};
/* Importes de una tarjeta de WooCommerce, en orden: cuota, alta */
var amounts=function(li){return q('.price .woocommerce-Price-amount',li).map(function(a){return parseFloat(a.textContent.replace(/[^0-9.,]/g,'').replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.'))}).join(',')};
/* Protección de datos: mientras WooCommerce cobre la tarifa antigua, se muestra la tarjeta del catálogo */
woo=woo.filter(function(li){
  if(slugOf(li)!=='${OLD_PRICE.slug}'||amounts(li)!=='${OLD_PRICE.amounts}')return true;
  li.parentNode.removeChild(li);return false;
});
/* Con la tarifa nueva, se explica igual que en la web */
woo.forEach(function(li){
  var p=li.querySelector('.price');
  if(p&&slugOf(li)==='${OLD_PRICE.slug}'&&amounts(li)==='${NEW_PRICE}')p.innerHTML=es?${JSON.stringify(price("es", products.find((p) => p.id === "data-protection")!))}:${JSON.stringify(price("en", products.find((p) => p.id === "data-protection")!))};
});
var slugs=woo.map(slugOf);
/* Un servicio dado de alta en WooCommerce sustituye a su tarjeta del catálogo */
cards=cards.filter(function(c){
  var dup=c.dataset.woo.split(' ').some(function(s){return slugs.indexOf(s)>-1});
  if(dup)c.parentNode.removeChild(c);
  return !dup;
});
woo.forEach(function(li,i){
  var cat=BY_SLUG[slugs[i]]||'';
  li.classList.forEach(function(c){var m=c.match(/^product_cat-(.+)$/);if(!cat&&m&&CATS[m[1]])cat=CATS[m[1]]});
  li.dataset.cat=cat;
  var title=li.querySelector('.woocommerce-loop-product__title');
  /* Producto sin foto en WooCommerce: se usa la del catálogo de la web */
  var ph=li.querySelector('img.woocommerce-placeholder,img[src*="woocommerce-placeholder"]');
  if(ph&&PHOTO[slugs[i]]){ph.removeAttribute('srcset');ph.src='${IMAGES}/stock/products/'+PHOTO[slugs[i]]+'.w640.webp'}
  var btn=li.querySelector('a.button');
  var open=${JSON.stringify(OPEN_AMOUNT)}.some(function(id){return li.classList.contains('post-'+id)});
  if(open){
    li.dataset.open='1';
    var d=document.createElement('span');d.className='rgd-open__text';
    d.textContent=es?'¿Ya hemos acordado un importe? Escríbelo y págalo aquí.':'Already agreed an amount with us? Enter it and pay here.';
    if(title&&!li.querySelector('.rgd-open__text'))title.insertAdjacentElement('afterend',d);
  }
  if(btn&&(li.classList.contains('purchasable')||open)&&!li.classList.contains('outofstock')){
    btn.textContent=open?(es?'Elegir importe':'Choose amount'):(es?'Comprar ahora':'Buy now');
    if(title)btn.setAttribute('aria-label',btn.textContent+': '+title.textContent);
  }
  if(es)q('.price',li).forEach(function(p){
    var w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode()))n.nodeValue=n.nodeValue.replace('a signup fee of','alta de');
  });
  /* Cuota de alta: en su propia línea y más pequeña que el precio */
  var per=li.querySelector('.price .price_time_opt');
  if(per&&per.nextSibling&&per.parentNode.textContent.indexOf('+')>-1){
    var fee=document.createElement('span');fee.className='rgd-fee';
    while(per.nextSibling)fee.appendChild(per.nextSibling);
    per.parentNode.appendChild(fee);
  }
});
/* Las tarjetas con precio pasan a la misma rejilla que los productos */
if(list)q('.rgd-grid--priced .rgd-card').forEach(function(c){
  var li=document.createElement('li');li.className='rgd-s rgd-moved';li.style.display='grid';li.appendChild(c);list.appendChild(li);
});
var items=woo.concat(cards);
var text=items.map(function(el){
  var b=el.querySelector('.rgd-card__body[lang="'+(es?'es':'en')+'"]');
  return norm((b||el).textContent);
});
var cat='all',term='';
var section=function(){return document.querySelector('.rgd-custom')};
function apply(){
  var words=norm(term).split(/\\s+/).filter(Boolean),buy=0,custom=0;
  items.forEach(function(el,i){
    var ok=(cat==='all'||el.dataset.cat===cat)&&words.every(function(w){return text[i].indexOf(w)>-1});
    if(el.dataset.open&&cat!=='all')ok=false;
    var box=el.parentNode.classList.contains('rgd-moved')?el.parentNode:el;
    if(box===el)show(el,ok);else box.style.display=ok?'grid':'none';
    if(ok){if(el.closest('.rgd-custom'))custom++;else buy++}
  });
  show(root.querySelector('[data-head="buy"]'),buy>0);
  show(document.querySelector('.rgd-woo'),buy>0);
  show(document.querySelector('.rgd-grid--priced'),buy>0);
  show(section(),custom>0);
  show(document.querySelector('.rgd-none'),buy+custom===0);
}
q('.rgd-chip',root).forEach(function(b){b.addEventListener('click',function(){
  cat=b.dataset.filter;
  q('.rgd-chip',root).forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
  apply();
})});
q('.rgd-search',root).forEach(function(i){i.addEventListener('input',function(){term=i.value;apply()})});
apply();
})();
`.trim();

const priced = products.filter((p) => p.price.kind !== "quote" && !p.woo);
const custom = products.filter((p) => p.price.kind === "quote");

const bottom = `<!-- Retuerto Graphic Design · tienda (ES + EN) · bloque 3 de 3: widget HTML, debajo de los productos -->
<div class="rgd-s" data-rgd="bottom">
<div class="rgd-in rgd-grid rgd-grid--priced">
${priced.map(card).join("\n")}
</div>
<section class="rgd-custom">
<div class="rgd-in rgd-head">
<h2>${t("Lo preparamos a tu medida", "Tailored to you")}</h2>
<p>${t("Cuéntanos cómo trabajas y te enviamos una propuesta con alcance, plazos y precio, sin compromiso.", "Tell us how you work and we'll send a no-obligation proposal with scope, timeline and price.")}</p>
</div>
<div class="rgd-in rgd-grid rgd-grid--custom">
${custom.map(card).join("\n")}
</div>
</section>
<div class="rgd-in rgd-none" style="display:none" role="status"><p>${both(
  (l) => `<span lang="${l}">${esc(copy[l].ui.search.noResults)} <a href="${quote(l)}">${l === "es" ? "Cuéntanos qué buscas" : "Tell us what you're after"}</a></span>`,
)}</p></div>
<section class="rgd-in rgd-steps">
<h2>${t(es.ui.steps.title, en.ui.steps.title)}</h2>
<ol>
${es.ui.steps.items.map((s, i) => `<li><b>${t(s.title, en.ui.steps.items[i].title)}</b><div>${t(s.body, en.ui.steps.items[i].body)}</div></li>`).join("\n")}
</ol>
</section>
<section class="rgd-in rgd-cta"><div class="rgd-cta__box">
<div>
<h2>${t(es.pages.home.ctaTitle, en.pages.home.ctaTitle)}</h2>
<p>${t("Cuéntanos tu idea y te ayudamos a definir la solución, el alcance y el presupuesto.", "Tell us your idea and we'll help you define the solution, the scope and the budget.")}</p>
</div>
<div class="rgd-cta__btns">${both(
  (l) => `<div lang="${l}"><a class="rgd-btn" href="${quote(l)}">${copy[l].ui.quoteShort}</a><a class="rgd-btn rgd-btn--wa" href="${esc(whatsapp(l))}" target="_blank" rel="noopener">${copy[l].ui.cta.whatsapp}</a></div>`,
)}</div>
</div></section>
</div>
<script nowprocket>
${JS}
</script>`;

/** Elementor template: a full-width container with the three widgets. */
const widget = (id: string, widgetType: string, settings: object) => ({ id, elType: "widget", settings, elements: [], widgetType });
const zero = { unit: "px", top: "0", right: "0", bottom: "0", left: "0", isLinked: true };
const template = {
  content: [
    {
      id: "a1f0c01",
      elType: "container",
      isInner: false,
      settings: { content_width: "full", flex_direction: "column", flex_gap: { unit: "px", size: 0, column: "0", row: "0", isLinked: true }, padding: zero },
      elements: [
        widget("a1f0c02", "html", { html: top }),
        widget("a1f0c03", "shortcode", { shortcode: SHORTCODE, _css_classes: "rgd-woo" }),
        widget("a1f0c04", "html", { html: bottom }),
      ],
    },
  ],
  page_settings: [],
  version: "0.4",
  title: "Tienda RGD (ES + EN)",
  type: "page",
};

const out = "docs/elementor/tienda";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/1-arriba.html`, `${top}\n`);
writeFileSync(`${out}/2-productos-shortcode.txt`, `${SHORTCODE}\n`);
writeFileSync(`${out}/3-abajo.html`, `${bottom}\n`);
writeFileSync(`${out}/tienda-rgd-elementor.json`, JSON.stringify(template));
console.log(`${priced.length} priced + ${custom.length} custom cards`);
