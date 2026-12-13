import type { IndustryId } from "@/industries/types";
import type { ProductId } from "@/shop/types";

// FAQs shown at the end of every service (product) page and every sector page,
// marked up as FAQPage. One file per locale and kind: ./<locale>/products.ts,
// ./<locale>/industries.ts.

export type Faq = { q: string; a: string };
export type ProductFaqs = Record<ProductId, Faq[]>;
export type IndustryFaqs = Record<IndustryId, Faq[]>;
