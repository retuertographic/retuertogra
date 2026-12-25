/**
 * Splits docs/elementor/header-tienda-<lang>.html into an Elementor template whose
 * language switcher (WPML) and cart (Elementor Pro Menu Cart) are native widgets.
 * Run: node scripts/elementor-header.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const out = "docs/elementor/header-nativo";
mkdirSync(out, { recursive: true });

const cut = (s, from, to) => {
  const a = s.indexOf(from);
  const b = s.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`not found: ${from}`);
  return [s.slice(0, a), s.slice(a, b + to.length), s.slice(b + to.length)];
};

const CSS = `
/* Fila única: logo y menú · idioma (WPML) · carrito (WooCommerce) · botón */
.rgd-hb,.rgd-hb .e-con-inner{overflow:visible}
.rgd-hb{position:relative;z-index:999;border-bottom:1px solid #e2e2db;background:#fff}
.rgd-hb .elementor-widget{position:static;width:auto;max-width:none;flex:0 0 auto}
.rgd-hb .elementor-widget:first-child{flex:1 1 auto;min-width:0}
.rgd-hb .rgd-h{position:static;border:0;background:none;-webkit-backdrop-filter:none;backdrop-filter:none}
.rgd-hb .rgd-h__bar{max-width:none;height:64px;padding:0}
.rgd-hb .rgd-h__item,.rgd-hb .rgd-h__nav{height:100%}
.rgd-hb .rgd-h__mobile{top:100%}
.rgd-hb .wpml-ls{padding:0;border:0}
.rgd-hb .wpml-ls ul{display:flex;margin:0!important;padding:0!important}
.rgd-hb .wpml-ls .wpml-ls-link{display:flex;align-items:center;justify-content:center;gap:8px;width:40px;height:40px;padding:0;border:1px solid #e2e2db;border-radius:999px;color:#232323;font:600 14px/1 "Figtree",sans-serif;text-decoration:none}
.rgd-hb .wpml-ls .wpml-ls-link:hover{border-color:#232323;color:#232323}
.rgd-hb .wpml-ls .wpml-ls-flag{width:18px;height:12px;margin:0!important}
.rgd-hb .wpml-ls .wpml-ls-native{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0}
.rgd-hb .elementor-menu-cart__toggle .elementor-button{display:flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border:1px solid #e2e2db;border-radius:999px;background:#fff;color:#232323}
.rgd-hb .elementor-menu-cart__toggle .elementor-button:hover{border-color:#232323;background:#fff}
.rgd-hb .elementor-menu-cart__toggle .elementor-button-icon{color:#232323;font-size:18px}
.rgd-hb .elementor-menu-cart__toggle .elementor-button-icon svg{width:18px;height:18px;fill:#232323}
.rgd-hb .elementor-menu-cart__toggle .elementor-button-icon-qty{background-color:#4a7322!important;color:#fff!important}
@media (max-width:400px){
.rgd-hb,.rgd-hb>.e-con-inner{gap:4px}
.rgd-hb .rgd-h__logo img{width:88px;height:auto}
.rgd-hb .rgd-h__tools{gap:4px}
}
@media (min-width:1025px){
.rgd-hb .rgd-h__bar{height:80px}
.rgd-hb .wpml-ls .wpml-ls-link{width:auto;padding:0 8px;border:0}
.rgd-hb .wpml-ls .wpml-ls-native{position:static;width:auto;height:auto;clip-path:none}
}
`;

const px = (n) => ({ unit: "px", top: `${n}`, right: "16", bottom: `${n}`, left: "16", isLinked: false });

for (const lang of ["es", "en"]) {
  let src = readFileSync(`docs/elementor/header-tienda-${lang}.html`, "utf8");
  // Language selector and cart link leave the HTML: the native widgets replace them.
  const [beforeLang, , afterLang] = cut(src, '<div class="rgd-h__lang">', "</ul>\n      </div>");
  src = beforeLang + afterLang;
  const cartAt = src.search(/<a class="rgd-h__circle" href="https:\/\/shop\./);
  if (cartAt < 0) throw new Error("cart link not found");
  src = src.slice(0, cartAt) + src.slice(src.indexOf("</a>", cartAt) + 4);
  // The language code in the script goes with it.
  src = src
    .replace('lb=h.querySelector(".rgd-h__langbtn"),ll=h.querySelector(".rgd-h__langlist"),', "")
    .replace(/function lang\(o\)\{.*?\}\n/, "")
    .replace(/lb\.addEventListener.*\n/, "")
    .replace("menu(mm.hidden);lang(false)", "menu(mm.hidden)")
    .replace(/document\.addEventListener\("click".*\n/, "")
    .replace("lang(false);menu(false)", "menu(false)");
  if (/\blang\(|\blb\b/.test(src.slice(src.indexOf("<script>")))) throw new Error("language code left in script");

  const [head, tools, rest] = cut(src, '<div class="rgd-h__tools">', "</button>\n    </div>");
  const style = head.slice(0, head.indexOf("</style>")) + CSS + "</style>";
  const bar = head.slice(head.indexOf("</style>") + 8).trim();
  const [, mobile, tail] = cut(rest, '<nav class="rgd-h__mobile"', "</nav>");
  const script = tail.slice(tail.indexOf("<script>")).trim();

  const first = `${style}\n${bar}\n  </div>\n</header>`;
  const last = `<div class="rgd-h rgd-h--tools">\n${tools}\n${mobile}\n</div>\n${script.replace('document.querySelector(".rgd-h")', 'document.querySelector(".rgd-h--tools")')}`;

  const w = (id, widgetType, settings) => ({ id, elType: "widget", settings, elements: [], widgetType });
  const template = {
    content: [
      {
        id: `c0a1e${lang === "es" ? "01" : "02"}`,
        elType: "container",
        isInner: false,
        settings: {
          content_width: "boxed",
          boxed_width: { unit: "px", size: 1200, sizes: [] },
          flex_direction: "row",
          flex_direction_tablet: "row",
          flex_direction_mobile: "row",
          flex_wrap: "nowrap",
          flex_wrap_mobile: "nowrap",
          flex_align_items: "center",
          flex_gap: { unit: "px", size: 10, column: "10", row: "10", isLinked: true },
          padding: px(0),
          css_classes: "rgd-hb",
        },
        elements: [
          w("c0a1e11", "html", { html: first }),
          w("c0a1e12", "wpml-language-switcher", { style: "custom", display_flag: "1", link_current: "", native_language_name: "1", language_name_current_language: "" }),
          w("c0a1e13", "woocommerce-menu-cart", { icon: "cart-light", items_indicator: "bubble", show_subtotal: "", cart_type: "side-cart", automatically_open_cart: "no" }),
          w("c0a1e14", "html", { html: last }),
        ],
      },
    ],
    page_settings: [],
    version: "0.4",
    title: `Header RGD nativo (${lang.toUpperCase()})`,
    type: "page",
  };
  writeFileSync(`${out}/header-nativo-${lang}.json`, JSON.stringify(template));
  writeFileSync(`${out}/1-logo-menu-${lang}.html`, `${first}\n`);
  writeFileSync(`${out}/4-boton-movil-${lang}.html`, `${last}\n`);
}
