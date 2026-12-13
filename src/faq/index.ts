import type { Locale } from "@/i18n/config";
import * as deIndustries from "./de/industries";
import * as deProducts from "./de/products";
import * as enIndustries from "./en/industries";
import * as enProducts from "./en/products";
import * as esIndustries from "./es/industries";
import * as esProducts from "./es/products";
import type { IndustryFaqs, ProductFaqs } from "./types";

export const productFaqs: Record<Locale, ProductFaqs> = { es: esProducts.faqs, en: enProducts.faqs, de: deProducts.faqs };
export const industryFaqs: Record<Locale, IndustryFaqs> = { es: esIndustries.faqs, en: enIndustries.faqs, de: deIndustries.faqs };
