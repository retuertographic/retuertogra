import type { Locale } from "@/i18n/config";

// International phone prefixes for the phone field (ISO 3166-1 alpha-2 → dial
// code). Country names come from Intl.DisplayNames in the visitor's language.

const raw =
  "ES34 DE49 GB44 FR33 IT39 PT351 NL31 BE32 CH41 AT43 IE353 LU352 DK45 SE46 NO47 FI358 IS354 " +
  "PL48 CZ420 SK421 HU36 RO40 BG359 GR30 CY357 MT356 HR385 SI386 RS381 BA387 ME382 MK389 AL355 " +
  "EE372 LV371 LT370 UA380 MD373 BY375 RU7 TR90 AD376 MC377 SM378 LI423 GI350 " +
  "US1 CA1 MX52 GT502 SV503 HN504 NI505 CR506 PA507 CU53 DO1 PR1 " +
  "CO57 VE58 EC593 PE51 BO591 CL56 AR54 UY598 PY595 BR55 " +
  "MA212 DZ213 TN216 EG20 SN221 MR222 CV238 GQ240 NG234 GH233 CI225 CM237 KE254 ZA27 AO244 MZ258 " +
  "IL972 AE971 SA966 QA974 KW965 LB961 JO962 " +
  "CN86 JP81 KR82 IN91 PK92 BD880 TH66 VN84 PH63 MY60 SG65 ID62 AU61 NZ64";

export type DialCode = { iso: string; dial: string };

export const dialCodes: DialCode[] = raw.split(" ").map((entry) => ({ iso: entry.slice(0, 2), dial: `+${entry.slice(2)}` }));

/** Countries shown first, before the alphabetical list. */
export const pinnedCountries = ["ES", "DE", "GB", "FR", "IT", "PT", "NL"];

export const defaultCountry: Record<Locale, string> = { es: "ES", de: "DE", en: "GB" };

/** Regional-indicator flag emoji for an ISO code. */
export const flag = (iso: string) => String.fromCodePoint(...[...iso].map((c) => 0x1f1a5 + c.charCodeAt(0)));
