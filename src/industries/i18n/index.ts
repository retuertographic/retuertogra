import type { Locale } from "@/i18n/config";
import type { IndustriesUi, IndustryCopy, IndustryId } from "../types";
import * as de from "./de";
import * as en from "./en";
import * as es from "./es";

export const industriesCopy: Record<Locale, { ui: IndustriesUi; industries: Record<IndustryId, IndustryCopy> }> = { es, en, de };
