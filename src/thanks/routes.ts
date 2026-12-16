import { type Locale, locales } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";

// Thank-you page shown after a form opens WhatsApp: /thank-you/ (en),
// /es/gracias/, /de/danke/. noindex and left out of the sitemap; Google Ads and
// GA4 use it as the conversion URL (?f=quote|contact|booking says which form).
export const thanksSlug: Record<Locale, string> = { en: "thank-you", es: "gracias", de: "danke" };

export const thanksHref = (locale: Locale): string => `${siteHref(locale)}${thanksSlug[locale]}/`;

export const thanksAlternates = () => Object.fromEntries(locales.map((l) => [l, thanksHref(l)])) as Record<Locale, string>;

/** sessionStorage key holding the last WhatsApp link, for the "open again" button. */
export const LAST_WHATSAPP_KEY = "rgd_last_whatsapp";
/** sessionStorage key: form just sent, so the thank-you page reports it once (not on reloads). */
export const PENDING_SUBMIT_KEY = "rgd_pending_submit";
