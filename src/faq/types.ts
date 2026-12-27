import type { IndustryId } from "@/industries/types";
import type { CategoryId, ProductId } from "@/shop/types";

// FAQs shown at the end of every service (product) page and every sector page,
// marked up as FAQPage. One file per locale and kind: ./<locale>/products.ts,
// ./<locale>/industries.ts.

export type Faq = { q: string; a: string };
export type ProductFaqs = Record<ProductId, Faq[]>;
/** Only the categories that are also a landing page. */
export type CategoryFaqs = Partial<Record<CategoryId, Faq[]>>;
export type IndustryFaqs = Record<IndustryId, Faq[]>;
