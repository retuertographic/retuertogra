"use client";

import Image from "next/image";
import { ArrowRight, Check, ChevronDown, FileText, Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { normalize } from "@/components/shop/card-data";
import { btn, card, chip, Container, text } from "@/components/shop/ui";
import { cn } from "@/lib/utils";
import type { StoresCopy } from "@/stores/copy";

export type StoreFeatureItem = {
  id: string;
  name: string;
  headline: string;
  summary: string;
  benefits: string[];
  image: string;
  /** Own page; without it the card unfolds. */
  href?: string;
};

export type StoreGroup = { id: string; name: string; description: string; items: StoreFeatureItem[] };

/**
 * The functions of an online store: search, filter by group and pick several for
 * one quote. The picked names travel in the quote link (data-quote-items), which
 * the quote pop-up shows and adds to the WhatsApp message.
 */
export function StoresBrowser({ groups, copy, quoteHref }: { groups: StoreGroup[]; copy: StoresCopy["browser"]; quoteHref: string }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [chosen, setChosen] = useState<string[]>([]);

  // Links to a function without its own page (…/#slug) open its sheet.
  useEffect(() => {
    const onHash = () => {
      const sheet = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.querySelector("details");
      if (sheet) sheet.open = true;
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const visible = groups
    .filter((g) => group === "all" || g.id === group)
    .map((g) => ({
      ...g,
      items: g.items.filter((f) => {
        const haystack = normalize([f.name, f.headline, f.summary, ...f.benefits].join(" "));
        return words.every((w) => haystack.includes(w));
      }),
    }))
    .filter((g) => g.items.length > 0);
  const count = visible.reduce((n, g) => n + g.items.length, 0);
  const names = groups.flatMap((g) => g.items).filter((f) => chosen.includes(f.id)).map((f) => f.name);
  const toggle = (id: string) => setChosen((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  const plural = (n: number, one: string, many: string) => (n === 1 ? one : many.replace("{n}", String(n)));

  return (
    <Container>
      <div className="mt-8 rounded-[20px] border border-line bg-white p-3">
        <label className="relative block">
          <span className="sr-only">{copy.search}</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" strokeWidth={1.8} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.placeholder}
            className="h-11 w-full rounded-full border border-transparent bg-surface pl-11 pr-4 font-figtree text-[15px] text-ink outline-none placeholder:text-muted focus:border-brand"
          />
        </label>
        <div role="group" aria-label={copy.search} className="no-scrollbar mt-3 flex gap-2 overflow-x-auto min-[1025px]:flex-wrap">
          {[{ id: "all", name: copy.all }, ...groups].map((g) => (
            <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)} className={cn(chip.base, group === g.id ? chip.active : chip.idle)}>
              {g.name}
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="mt-4 font-figtree text-sm text-muted">
        {count ? plural(count, copy.result, copy.results) : copy.none}
      </p>

      {visible.map((g) => (
        <section key={g.id} aria-labelledby={`group-${g.id}`} className="mt-10 min-[1025px]:mt-14">
          <h3 id={`group-${g.id}`} className="font-poppins text-[21px] font-bold leading-tight text-ink min-[1025px]:text-[28px]">{g.name}</h3>
          <p className={cn(text.small, "mt-2")}>{g.description}</p>
          <ul className="mt-6 grid items-start gap-4 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
            {g.items.map((f) => {
              const picked = chosen.includes(f.id);
              return (
                <li key={f.id} id={f.id} className={cn(card, "scroll-mt-28 overflow-hidden", picked && "border-brand")}>
                  <Image src={f.image} alt="" width={1200} height={900} sizes="(min-width: 1025px) 380px, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
                  <div className="p-5">
                    <h4 className={text.h3}>{f.href ? <a href={f.href} className="hover:text-brand-dark">{f.name}</a> : f.name}</h4>
                    <p className={cn(text.small, "mt-1.5")}>{f.headline}</p>
                    {f.href ? (
                      <a href={f.href} aria-label={`${copy.open}: ${f.name}`} className="mt-4 inline-flex items-center gap-1.5 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink">
                        {copy.open}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <details className="group mt-4">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink [&::-webkit-details-marker]:hidden">
                          {copy.more}
                          <span className="sr-only">: {f.name}</span>
                          <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className={cn(text.small, "mt-3")}>{f.summary}</p>
                        <ul className="mt-3 space-y-2">
                          {f.benefits.map((b) => (
                            <li key={b} className="flex gap-2.5 font-figtree text-[15px] leading-[1.5] text-muted">
                              <Check className="mt-0.5 size-[18px] shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                    <button
                      type="button"
                      aria-pressed={picked}
                      onClick={() => toggle(f.id)}
                      className={cn(
                        "mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border font-figtree text-[15px] font-semibold transition-colors",
                        picked ? "border-brand-dark bg-brand-soft text-brand-dark" : "border-line text-ink hover:border-ink",
                      )}
                    >
                      {picked ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                      {picked ? copy.added : copy.add}
                      <span className="sr-only">: {f.name}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {names.length > 0 && (
        // Above the mobile call-to-action bar.
        <div className="sticky bottom-[84px] z-30 mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-ink p-3 pl-5 shadow-2xl min-[1025px]:bottom-6">
          <p aria-live="polite" className="font-figtree text-[15px] font-semibold text-white">{plural(names.length, copy.selectedOne, copy.selected)}</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setChosen([])} className="font-figtree text-sm font-semibold text-white/70 hover:text-white">{copy.clear}</button>
            <a href={quoteHref} data-quote data-quote-items={names.join("|")} className={cn(btn.light, "h-11 px-5")}>
              <FileText className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
              {copy.quote}
            </a>
          </div>
        </div>
      )}
    </Container>
  );
}
