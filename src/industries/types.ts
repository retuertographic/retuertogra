import type { ProductId } from "@/shop/types";

export const industryIds = [
  "graphic-arts",
  "workshops",
  "agriculture",
  "hospitality",
  "tourism",
  "retail",
  "health",
  "advisory",
  "insurance",
  "public-sector",
  "industry-logistics",
  "associations",
] as const;
export type IndustryId = (typeof industryIds)[number];

/** One way RGD helps a sector, linked to the shop service that delivers it. */
export type IndustryHelp = { title: string; body: string; product?: ProductId };

export type IndustryCopy = {
  slug: string;
  name: string;
  /** One line for cards. */
  short: string;
  /** Opening paragraph of the sector page. */
  intro: string;
  /** Typical problems in the sector. */
  challenges: string[];
  /** How RGD helps (3–5 items). */
  help: IndustryHelp[];
  /** Optional standout example (an own product or a case). */
  highlight?: { title: string; body: string; href?: string };
  metaDescription: string;
};

export type IndustriesUi = {
  nav: string;
  eyebrow: string;
  title: string;
  intro: string;
  challengesTitle: string;
  helpTitle: string;
  servicesTitle: string;
  casesTitle: string;
  viewSector: string;
  viewService: string;
  homeTitle: string;
  homeIntro: string;
  viewAll: string;
  ctaTitle: string;
  ctaBody: string;
};
