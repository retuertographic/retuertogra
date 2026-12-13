import type { IndustryId } from "@/industries/types";
import type { ProductId } from "@/shop/types";

/** Locale-independent data of a success case. */
export type CaseStudy = {
  id: string;
  industry: IndustryId;
  products: ProductId[];
  /** Public URL of the delivered project, when it is live. */
  url?: string;
  /** Headline figures, e.g. { value: "2,8 s", label… } live in the copy. */
};

export type CaseCopy = {
  slug: string;
  client: string;
  /** Sector label shown on the card. */
  sector: string;
  title: string;
  summary: string;
  problem: string;
  solution: string[];
  result: string[];
  /** Up to 3 key figures shown big. */
  metrics?: { value: string; label: string }[];
  metaDescription: string;
};

export type CasesUi = {
  nav: string;
  eyebrow: string;
  title: string;
  intro: string;
  problem: string;
  solution: string;
  result: string;
  services: string;
  visit: string;
  readCase: string;
  homeTitle: string;
  homeIntro: string;
  viewAll: string;
  otherCases: string;
};
