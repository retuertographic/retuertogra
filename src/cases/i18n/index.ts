import type { Locale } from "@/i18n/config";
import type { CaseCopy, CasesUi } from "../types";
import * as de from "./de";
import * as en from "./en";
import * as es from "./es";

export const casesCopy: Record<Locale, { ui: CasesUi; cases: Record<string, CaseCopy> }> = { es, en, de };
