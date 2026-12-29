import { getProduct } from "@/shop/catalog";
import { stockPhoto } from "@/lib/stock-photo";
import type { ProductId } from "@/shop/types";
import type { IndustryId } from "./types";

// Locale-independent data per sector (server only): photo (Magnific stock), related shop
// services and related success cases. Copy lives in ./i18n/<locale>.ts.

export type Industry = { id: IndustryId; image: string; products: ProductId[]; cases: string[] };


const list: Omit<Industry, "image">[] = [
  { id: "graphic-arts", products: ["product-customiser", "dtf-builder", "system-integrations", "custom-website", "whatsapp-chatbot"], cases: ["etiquetas-canarias"] },
  { id: "workshops", products: ["bodyshop-app", "voice-agent", "whatsapp-chatbot", "custom-website"], cases: ["ireauto", "ctr-mecanica"] },
  { id: "agriculture", products: ["custom-apps", "system-integrations", "custom-website", "seo-geo-llmo"], cases: [] },
  { id: "hospitality", products: ["menu-pos-sync", "voice-agent", "whatsapp-chatbot", "social-content"], cases: ["bombay-babu"] },
  { id: "tourism", products: ["video-guide", "canarygps", "whatsapp-chatbot", "seo-geo-llmo"], cases: [] },
  { id: "retail", products: ["custom-website", "email-marketing", "social-content", "seo-geo-llmo"], cases: ["el-capricho"] },
  { id: "health", products: ["voice-agent", "whatsapp-chatbot", "custom-website", "data-protection"], cases: [] },
  { id: "advisory", products: ["invoice-automation", "chat-crm", "data-protection", "custom-website"], cases: ["braut"] },
  { id: "insurance", products: ["custom-website", "chat-crm", "seo-geo-llmo", "email-marketing"], cases: [] },
  { id: "public-sector", products: ["citizen-incidents", "custom-apps", "video-guide", "web-maintenance"], cases: [] },
  { id: "industry-logistics", products: ["canarygps", "system-integrations", "invoice-automation", "web-maintenance"], cases: [] },
  { id: "associations", products: ["custom-website", "social-content", "email-marketing", "ad-campaigns"], cases: ["el-puertito"] },
];

// Sector photo, or the photo of its first service until the sector photo is added.
export const industries: Industry[] = list.map((i) => ({ ...i, image: stockPhoto("industries", i.id, getProduct(i.products[0]).image!) }));
export const getIndustry = (id: IndustryId) => industries.find((i) => i.id === id)!;
