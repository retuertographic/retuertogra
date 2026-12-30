import type { Faq } from "@/faq/types";
import type { Locale } from "@/i18n/config";
import de from "./content/de.json";
import en from "./content/en.json";
import es from "./content/es.json";

// Copy of every store function. Server only (about 100 KB per language): client
// components receive just the fields they show.

export type FeaturePage = {
  features: { title: string; body: string }[];
  uses: string[];
  connects: string[];
  faqs: Faq[];
  /** Functions that go well with this one, and why. */
  pairs: { id: string; why: string }[];
};

export type FeatureCopy = { name: string; headline: string; summary: string; benefits: string[]; page?: FeaturePage };

export const featureCopy: Record<Locale, Record<string, FeatureCopy>> = { es, en, de };
