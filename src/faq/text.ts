import type { Locale } from "@/i18n/config";
import { glossaryHref } from "@/blog/registry";
import { getTerm } from "@/glossary/terms";

// FAQ answers may link glossary terms with the blog syntax [[visible text|term-id]].
const TERM = /\[\[([^\]|]+)\|([a-z0-9-]+)\]\]/g;

/** Answer text without glossary markup (structured data, llms.txt). */
export const plainFaqText = (s: string) => s.replace(TERM, "$1");

export type FaqPart = string | { label: string; href: string; term: string; def: string };

/** Split an answer into text and glossary links (unknown term ids fail the build). */
export function faqParts(locale: Locale, s: string): FaqPart[] {
  const parts: FaqPart[] = [];
  let last = 0;
  for (const m of s.matchAll(TERM)) {
    const entry = getTerm(m[2]);
    if (!entry) throw new Error(`Unknown glossary term "${m[2]}" in FAQ: ${s}`);
    parts.push(s.slice(last, m.index), { label: m[1], href: glossaryHref(locale, m[2]), ...entry.text[locale] });
    last = m.index + m[0].length;
  }
  parts.push(s.slice(last));
  return parts.filter((p) => p !== "");
}
