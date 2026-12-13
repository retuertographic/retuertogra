import { type Locale, defaultLocale, locales } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { casesCopy } from "./i18n";
import { isPublishedCase } from "./status";

// Case studies: /case-studies/ (en), /es/casos-de-exito/, /de/erfolgsgeschichten/.
export const casesSlug: Record<Locale, string> = { en: "case-studies", es: "casos-de-exito", de: "erfolgsgeschichten" };

export function casesHref(locale: Locale, id?: string): string {
  const base = `${siteHref(locale)}${casesSlug[locale]}/`;
  return id ? `${base}${casesCopy[locale].cases[id].slug}/` : base;
}

export const casesAlternates = (id?: string) =>
  Object.fromEntries(locales.map((l) => [l, casesHref(l, id)])) as Record<Locale, string>;

export function resolveCaseSlug(locale: Locale, slug: string): string | null {
  return Object.entries(casesCopy[locale].cases).find(([id, c]) => c.slug === slug && isPublishedCase(id))?.[0] ?? null;
}

export const englishCasesSegment = () => casesSlug[defaultLocale];
