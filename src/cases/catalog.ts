import { stockPhoto } from "@/lib/stock-photo";
import { getIndustry } from "@/industries/catalog";
import type { CaseStudy } from "./types";
import { isPublishedCase } from "./status";

// Success cases (server only). Copy lives in ./i18n/<locale>.ts; photo in
// images/stock/cases/<id>.webp, or its sector photo until added.
const list: CaseStudy[] = [
  { id: "ireauto", industry: "workshops", products: ["custom-website", "bodyshop-app", "whatsapp-chatbot", "web-maintenance"] },
  { id: "ctr-mecanica", industry: "workshops", products: ["custom-website", "bodyshop-app", "whatsapp-chatbot", "seo-geo-llmo"] },
  { id: "braut", industry: "advisory", products: ["custom-website", "web-maintenance", "data-protection", "seo-geo-llmo"] },
  { id: "etiquetas-canarias", industry: "graphic-arts", products: ["custom-website", "whatsapp-chatbot", "seo-geo-llmo"] },
  { id: "el-capricho", industry: "retail", products: ["menu-pos-sync", "system-integrations", "custom-website"], url: "https://elcaprichodecostadelsilencio.com/" },
  { id: "bombay-babu", industry: "hospitality", products: ["custom-website", "whatsapp-chatbot", "menu-pos-sync"] },
  {
    id: "el-puertito",
    industry: "associations",
    products: ["custom-website", "whatsapp-chatbot"],
    url: "https://elpuertitosemueve.com/socios/",
    photoCredit: {
      author: "trolvag",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Puerto_de_Guimar_-_panoramio_(1).jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
];

const withImage = (c: CaseStudy) => ({ ...c, image: stockPhoto("cases", c.id, getIndustry(c.industry).image) });
/** Published cases: the only ones with a page, listing or sitemap entry. */
export const cases = list.filter((c) => isPublishedCase(c.id)).map(withImage);
/** Drafts awaiting the client's details (see ./status.ts). */
export const proposals = list.filter((c) => !isPublishedCase(c.id)).map(withImage);
export type CaseWithImage = (typeof cases)[number];
export const getCase = (id: string) => cases.find((c) => c.id === id);
