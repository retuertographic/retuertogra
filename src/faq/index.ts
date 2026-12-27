import type { Locale } from "@/i18n/config";
import * as deCategories from "./de/categories";
import * as deIndustries from "./de/industries";
import * as deProducts from "./de/products";
import * as enCategories from "./en/categories";
import * as enIndustries from "./en/industries";
import * as enProducts from "./en/products";
import * as esCategories from "./es/categories";
import * as esIndustries from "./es/industries";
import * as esProducts from "./es/products";
import type { CategoryFaqs, IndustryFaqs, ProductFaqs } from "./types";

export const productFaqs: Record<Locale, ProductFaqs> = { es: esProducts.faqs, en: enProducts.faqs, de: deProducts.faqs };
export const categoryFaqs: Record<Locale, CategoryFaqs> = { es: esCategories.faqs, en: enCategories.faqs, de: deCategories.faqs };
export const industryFaqs: Record<Locale, IndustryFaqs> = { es: esIndustries.faqs, en: enIndustries.faqs, de: deIndustries.faqs };
