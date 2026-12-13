"use client";

import Image from "next/image";
import { ArrowRight, Check, Minus, Plus, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { CategoryId, SolutionGroupId } from "@/shop/types";
import { normalize, type ProductCardData, type SolutionGroupData } from "./card-data";
import { ProductCard } from "./product-card";
import { btn, card, chip, Container, Eyebrow, type IconKey, PhotoThumb, text } from "./ui";

type Copy = {
  search: { placeholder: string; label: string; all: string; noResults: string; results: string; result: string };
  products: { eyebrow: string; title: string; intro: string; link: { label: string; href: string } };
  spotlight: { view: string; quote: string; quoteHref: string };
  solutions: { eyebrow: string; title: string; note: string };
};

export type ChipData = {
  id: CategoryId;
  label: string;
  name: string;
  description: string;
  services: string[];
  href: string;
  icon: IconKey;
  image?: string;
};

type Props = {
  copy: Copy;
  /** Filter chips; each carries the service summary shown when it is selected. */
  chips: ChipData[];
  /** Featured products (the "most requested" grid). */
  products: ProductCardData[];
  /** Whole catalogue, searched by the search box. */
  allProducts: ProductCardData[];
  groups: SolutionGroupData[];
  /** Server-rendered category grid, placed between the search bar and the products. */
  categories: React.ReactNode;
  /** Server-rendered "how we work" steps, after the solutions. */
  steps: React.ReactNode;
};

/**
 * Search bar + category chips (spec #4) that filter the product grid and the
 * custom solutions on the client.
 */
export function ShopCatalog({ copy, chips, products, allProducts, groups, categories, steps }: Props) {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<SolutionGroupId | undefined>(groups[0]?.id);
  const input = useRef<HTMLInputElement>(null);

  // The header search button links to #buscar: reveal the input (hidden on mobile) and focus it.
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === "#buscar") {
        setSearchOpen(true);
        requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
      }
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const q = normalize(query.trim());
  // Every word must appear (in any order): "carta tpv" finds "Sincronización de carta y TPV".
  const words = q.split(/\s+/).filter(Boolean);
  const matches = (item: { category: CategoryId; search: string }) =>
    (category === "all" || item.category === category) && words.every((w) => item.search.includes(w));

  const visibleProducts = products.filter(matches);
  const visibleGroups = groups.map((g) => ({ ...g, items: g.items.filter(matches) })).filter((g) => g.items.length > 0);
  const filtering = category !== "all" || q !== "";
  const selected = chips.find((c) => c.id === category);
  const results = q ? allProducts.filter(matches) : [];

  const empty = (
    <p className="rounded-[20px] border border-dashed border-line bg-white px-6 py-10 text-center font-figtree text-[15px] text-muted">
      {copy.search.noResults}
    </p>
  );

  return (
    <>
      {/* 3 · Search bar, overlapping the hero */}
      <div id="buscar" className="relative z-10 scroll-mt-24 min-[1025px]:-mt-12">
        <Container className="px-0 min-[1025px]:px-6">
          <div className="border-y border-line bg-white py-3 min-[1025px]:flex min-[1025px]:items-center min-[1025px]:gap-4 min-[1025px]:rounded-[20px] min-[1025px]:border min-[1025px]:p-3 min-[1025px]:shadow-[0_18px_40px_-20px_rgba(35,35,35,0.25)]">
            <label className={cn("relative mx-4 mb-3 min-[1025px]:mx-0 min-[1025px]:mb-0 min-[1025px]:block min-[1025px]:w-[300px] min-[1025px]:shrink-0", searchOpen || q ? "block" : "hidden")}>
              <span className="sr-only">{copy.search.label}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" strokeWidth={1.8} aria-hidden="true" />
              <input
                ref={input}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.search.placeholder}
                className="h-11 w-full rounded-full border border-transparent bg-surface pl-11 pr-4 font-figtree text-[15px] text-ink outline-none placeholder:text-muted focus:border-brand"
              />
            </label>
            <div role="group" aria-label={copy.search.label} className="no-scrollbar flex gap-2 overflow-x-auto px-4 min-[1025px]:flex-wrap min-[1025px]:px-0">
              <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={cn(chip.base, category === "all" ? chip.active : chip.idle)}>
                {copy.search.all}
              </button>
              {chips.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={category === c.id}
                  onClick={() => setCategory(c.id)}
                  className={cn(chip.base, category === c.id ? chip.active : chip.idle)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* "All": category grid. A chip: that service's summary, right below the bar. */}
      {q ? (
        // Search: matching services from the whole catalogue, right below the bar.
        <section className="py-8 min-[1025px]:py-16" aria-live="polite">
          <Container>
            <p className="font-poppins text-[17px] font-semibold text-ink min-[1025px]:text-[19px]">
              {(results.length === 1 ? copy.search.result : copy.search.results).replace("{n}", String(results.length)).replace("{q}", query.trim())}
            </p>
            <div className="mt-5 min-[1025px]:mt-8">
              {results.length ? (
                <div className="grid gap-4 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
                  {results.map((p) => (
                    <ProductCard key={p.id} data={p} />
                  ))}
                </div>
              ) : (
                empty
              )}
            </div>
          </Container>
        </section>
      ) : selected ? (
        <Spotlight data={selected} labels={copy.spotlight} />
      ) : (
        categories
      )}

      {/* 5 · Products (hidden while searching: the results above cover them) */}
      <section className={cn("bg-surface py-10 min-[1025px]:py-24", q && "hidden")}>
        <Container>
          <div className="flex flex-col gap-4 min-[1025px]:flex-row min-[1025px]:items-end min-[1025px]:justify-between">
            <div className="max-w-[640px]">
              <Eyebrow>{copy.products.eyebrow}</Eyebrow>
              <h2 className={cn(text.h2, "mt-3")}>{copy.products.title}</h2>
              <p className={cn(text.body, "mt-3")}>{copy.products.intro}</p>
            </div>
            <a href={copy.products.link.href} className="inline-flex shrink-0 items-center gap-2 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink">
              {copy.products.link.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8 min-[1025px]:mt-12" aria-live="polite">
            {visibleProducts.length ? (
              <div className="grid gap-4 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
                {visibleProducts.map((p, i) => (
                  <ProductCard key={p.id} data={p} priority={i < 3} />
                ))}
              </div>
            ) : (
              empty
            )}
          </div>
        </Container>
      </section>

      {/* 6 · Custom solutions + how we work */}
      <section className="py-10 min-[1025px]:py-24">
        <Container>
          <div className="flex flex-col gap-3 min-[1025px]:flex-row min-[1025px]:items-end min-[1025px]:justify-between min-[1025px]:gap-10">
            <div>
              <Eyebrow>{copy.solutions.eyebrow}</Eyebrow>
              <h2 className={cn(text.h2, "mt-3")}>{copy.solutions.title}</h2>
            </div>
            <p className={cn(text.small, "max-w-[360px]")}>{copy.solutions.note}</p>
          </div>

          <div className="mt-8 min-[1025px]:mt-12" aria-live="polite">
            {visibleGroups.length ? (
              <div className="grid gap-3 min-[1025px]:grid-cols-4 min-[1025px]:gap-6">
                {visibleGroups.map((group) => {
                  const open = filtering || openGroup === group.id;
                  return (
                    <div key={group.id} className={cn(card, "overflow-hidden hover:shadow-none min-[1025px]:p-5")}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenGroup(openGroup === group.id ? undefined : group.id)}
                        className="flex w-full items-center gap-3 p-4 text-left min-[1025px]:pointer-events-none min-[1025px]:p-0"
                      >
                        <PhotoThumb src={group.image} size="sm" />
                        <span className="flex-1 font-poppins text-[17px] font-semibold text-ink">{group.title}</span>
                        <span className="text-muted min-[1025px]:hidden" aria-hidden="true">
                          {open ? <Minus className="size-5" /> : <Plus className="size-5" />}
                        </span>
                      </button>
                      <ul className={cn("border-t border-line min-[1025px]:mt-4 min-[1025px]:block min-[1025px]:border-0", open ? "block" : "hidden")}>
                        {group.items.map((item) => (
                          <li key={item.id} className="border-b border-dashed border-line last:border-0 min-[1025px]:border-0">
                            <a href={item.href} className="group/item flex items-center justify-between gap-3 px-4 py-3 font-figtree text-[15px] text-ink transition-colors hover:text-brand-dark min-[1025px]:px-0 min-[1025px]:py-2">
                              {item.name}
                              <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-brand-dark" strokeWidth={1.8} aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ) : (
              empty
            )}
          </div>

          {steps}
        </Container>
      </section>
    </>
  );
}

/** Summary of the selected service (replaces the category grid while a chip is active). */
function Spotlight({ data, labels }: { data: ChipData; labels: { view: string; quote: string; quoteHref: string } }) {
  return (
    <section className="py-8 min-[1025px]:py-16" aria-live="polite">
      <Container>
        <div className="grid overflow-hidden rounded-[20px] border border-line bg-white min-[1025px]:grid-cols-[1.25fr_1fr]">
          {data.image && (
            <div className="relative aspect-[16/9] min-[1025px]:hidden">
              <Image src={data.image} alt="" fill sizes="100vw" className="object-cover" />
            </div>
          )}
          <div className="p-5 min-[1025px]:p-10">
            <h2 className={cn(text.h2, "min-[1025px]:text-[34px]")}>{data.name}</h2>
            <p className={cn(text.body, "mt-3")}>{data.description}</p>
            <ul className="mt-5 grid gap-x-6 gap-y-2 min-[640px]:grid-cols-2">
              {data.services.slice(0, 6).map((s) => (
                <li key={s} className="flex gap-2.5 font-figtree text-[15px] leading-[1.5] text-ink">
                  <Check className="mt-0.5 size-[18px] shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row">
              <a href={data.href} className={btn.primary}>
                {labels.view}
                <ArrowRight className="size-[18px]" aria-hidden="true" />
              </a>
              <a href={labels.quoteHref} className={btn.secondary}>{labels.quote}</a>
            </div>
          </div>
          {data.image && (
            <div className="relative hidden min-h-[320px] min-[1025px]:block">
              <Image src={data.image} alt="" fill sizes="500px" className="object-cover" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
