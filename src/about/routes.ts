import { type Locale, locales } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";

// About page: /about-us/ (en), /es/quienes-somos/, /de/ueber-uns/.
export const aboutSlug: Record<Locale, string> = { en: "about-us", es: "quienes-somos", de: "ueber-uns" };

export const aboutHref = (locale: Locale): string => `${siteHref(locale)}${aboutSlug[locale]}/`;

export const aboutAlternates = () => Object.fromEntries(locales.map((l) => [l, aboutHref(l)])) as Record<Locale, string>;
