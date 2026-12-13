"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { NavItem } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  items: NavItem[];
  /** href of the current section, highlighted in green. */
  activeHref?: string;
  quote: { href: string; label: string };
  onNavigate: () => void;
};

/**
 * Hamburger dropdown panel (below 1025px), shared by every page. Sections with
 * sub-pages start collapsed; the arrow next to the section expands them.
 */
export function MobileMenu({ items, activeHref, quote, onNavigate }: MobileMenuProps) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <nav
      aria-label="Main"
      className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-line bg-white px-4 pb-6 pt-2 shadow-lg min-[1025px]:hidden"
    >
      {items.map((item) => {
        const expanded = open === item.href;
        const panelId = `menu-${item.href.replace(/[^a-z0-9]+/gi, "-")}`;
        return (
          <div key={item.label} className="border-b border-line last:border-0">
            <div className="flex items-center">
              <a
                href={item.href}
                onClick={onNavigate}
                aria-current={item.href === activeHref ? "page" : undefined}
                className={cn(
                  "block flex-1 py-3.5 font-figtree text-base font-semibold",
                  item.href === activeHref || item.highlight ? "text-brand-dark" : "text-ink",
                )}
              >
                {item.label}
              </a>
              {item.children?.length ? (
                <button
                  type="button"
                  onClick={() => setOpen(expanded ? null : item.href)}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  aria-label={item.label}
                  className="-mr-2 flex size-11 items-center justify-center rounded-full text-ink hover:bg-surface"
                >
                  <ChevronDown className={cn("size-5 transition-transform", expanded && "rotate-180")} aria-hidden="true" />
                </button>
              ) : null}
            </div>
            {item.children?.length ? (
              <ul id={panelId} hidden={!expanded} className="pb-3">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <a
                      href={child.href}
                      onClick={onNavigate}
                      className="block py-2 pl-4 font-figtree text-[15px] text-[#6b6f76] hover:text-brand-dark"
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      })}
      <a
        href={quote.href}
        onClick={onNavigate}
        className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-brand-dark font-figtree text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
      >
        {quote.label}
      </a>
    </nav>
  );
}
