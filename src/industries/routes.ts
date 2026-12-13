import { type Locale, defaultLocale, locales } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { industriesCopy } from "./i18n";
import type { IndustryId } from "./types";

// Sector pages: /industries/ (en), /es/industrias/, /de/branchen/ and one page per sector.
export const industriesSlug: Record<Locale, string> = { en: "industries", es: "industrias", de: "branchen" };

export function industriesHref(locale: Locale, id?: IndustryId): string {
  const base = `${siteHref(locale)}${industriesSlug[locale]}/`;
  return id ? `${base}${industriesCopy[locale].industries[id].slug}/` : base;
}

export const industriesAlternates = (id?: IndustryId) =>
  Object.fromEntries(locales.map((l) => [l, industriesHref(l, id)])) as Record<Locale, string>;

export function resolveIndustrySlug(locale: Locale, slug: string): IndustryId | null {
  const entry = Object.entries(industriesCopy[locale].industries).find(([, c]) => c.slug === slug);
  return entry ? (entry[0] as IndustryId) : null;
}

export const englishIndustriesSegment = () => industriesSlug[defaultLocale];
