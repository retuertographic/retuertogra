// Central, locale-independent configuration. Copy lives in src/i18n and src/shop/i18n.

/** The current WordPress site (legacy pages still linked from the new site). */
export const SOURCE_ORIGIN = "https://retuertographicdesign.com";

// basePath is prepended manually: next/image and inline background URLs do not add it.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const ASSET_BASE = `${BASE_PATH}/sites/retuertographicdesign/images`;

/**
 * Origins used to build links between the main site and the shop. Empty means
 * "same host" (one deployment serves both). When the shop moves to
 * shop.retuertographicdesign.com, set NEXT_PUBLIC_SHOP_ORIGIN / NEXT_PUBLIC_MAIN_ORIGIN.
 */
export const MAIN_ORIGIN = process.env.NEXT_PUBLIC_MAIN_ORIGIN ?? "";
export const SHOP_ORIGIN = process.env.NEXT_PUBLIC_SHOP_ORIGIN ?? "";

/** Absolute origin for canonical URLs, sitemap and structured data. */
export const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://retuertographic.github.io";

/**
 * Search Console / Bing Webmaster verification codes (the content of their
 * <meta> tags). Set as repository variables GOOGLE_SITE_VERIFICATION and
 * BING_SITE_VERIFICATION; empty = no tag. See docs/pending/migracion-dominio.md.
 */
export const siteVerification = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || undefined,
};

/** Byline of articles and case studies (the studio signs as a team). */
export const AUTHOR = { name: "Retuerto Graphic Design", jobTitle: "MKT&IT Specialists" };

export const BUSINESS = {
  name: "Retuerto Graphic Design",
  email: "info@retuertographicdesign.com",
  phoneEs: "+34922971723",
  phoneDe: "+493031878629",
  /** WhatsApp number in international format without "+" (wa.me links). */
  whatsapp: "34922971723",
  address: {
    street: "C. de Calderón de la Barca, 2, Oficina 3",
    postalCode: "38005",
    city: "Santa Cruz de Tenerife",
    country: "ES",
  },
};

/**
 * WooCommerce store (its own subdomain). Buy buttons link to
 * `${WOO_ORIGIN}/product/<slug>/`. The repo variable WOO_ORIGIN overrides it.
 */
export const WOO_ORIGIN = process.env.NEXT_PUBLIC_WOO_ORIGIN || "https://shop.retuertographicdesign.com";
export const wooProductUrl = (slug: string) => `${WOO_ORIGIN}/product/${slug}/`;
/**
 * Open-amount product ("Comprar ahora" on priced products without their own
 * WooCommerce product): Spanish has its own slug, English and German share
 * the English one.
 */
export const customPaymentUrl = (locale: string) =>
  locale === "es" ? `${WOO_ORIGIN}/es/producto/abono-personalizado/` : `${WOO_ORIGIN}/product/custom-payment-amount/`;
/**
 * WooCommerce product grid where orders are paid. The "Shop" button in the
 * header and the hamburger menu link here (never to an empty cart page on this
 * site). The store has no German version, so German gets the English one.
 */
export const wooShopUrl = (locale: string) => (locale === "es" ? `${WOO_ORIGIN}/es/shop/` : `${WOO_ORIGIN}/shop/`);

/**
 * Live chat widget ("Contact us" button) loaded on every page by
 * components/layout/live-chat.tsx. Off: every contact goes through WhatsApp.
 * To turn the CRM widget back on, set it to
 * "https://crmapi.retuertographicdesign.com/widget/d5825ee3-c6e5-3a52-a228-7b2123cdc7ea".
 */
export const LIVE_CHAT_WIDGET_URL: string | null = null;

/** Meeting booking page (Calendly, CRM calendar…). `null` falls back to the contact page. */
export const BOOKING_URL: string | null = null;

export const shopDetailsUrl = `${SOURCE_ORIGIN}/shopx/`;

export const mapAddress =
  "C. de Calderón de la Barca, 2, Oficina 3, 38005 Santa Cruz de Tenerife";

export const mapEmbedUrl =
  "https://maps.google.com/maps?q=C.%20de%20Calder%C3%B3n%20de%20la%20Barca%2C%202%2C%20Oficina%203%2C%2038005%20Santa%20Cruz%20de%20Tenerife&t=m&z=14&output=embed&iwloc=near";

/**
 * Social profiles shown in the shop footer. Only entries with a URL are rendered
 * (the old site linked them to "#"); fill them in to show the icons.
 */
/**
 * Google Business Profile (Knowledge Graph id /g/1hhjltcmj): shows the business
 * panel with its reviews and the "Write a review" button. Linked from the
 * footer ("Reviews on Google") and listed in the organization's sameAs.
 */
export const GOOGLE_BUSINESS_URL = "https://www.google.com/search?kgmid=/g/1hhjltcmj&q=Retuerto+Graphic+Design";

export const SOCIAL_LINKS: { network: "facebook" | "instagram" | "x" | "linkedin" | "google"; url: string | null }[] = [
  { network: "facebook", url: "https://www.facebook.com/retuertographic/" },
  { network: "instagram", url: "https://www.instagram.com/retuertographic" },
  { network: "google", url: GOOGLE_BUSINESS_URL },
  { network: "x", url: null },
  { network: "linkedin", url: null },
];
