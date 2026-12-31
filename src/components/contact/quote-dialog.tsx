"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { contactCopy } from "@/contact/copy";
import type { ShopUi } from "@/shop/types";
import { ContactForm } from "./contact-form";

// "Request a quote" pop-up. Every quote link (data-quote, or the contact page's
// #form anchor that quoteHref() builds, except booking links) opens it instead of navigating; without
// JavaScript the link still goes to the form on the contact page.
const QUOTE_LINKS = "a[data-quote], a[href$='#form']:not([data-booking])";

export function QuoteDialog({ locale, ui, whatsappText, chosenLabel, service }: { locale: Locale; ui: ShopUi; whatsappText: string; chosenLabel: string; service?: string }) {
  const close = contactCopy(locale).booking.close;
  const [open, setOpen] = useState(false);
  /** Store functions picked on the "Online stores" page (data-quote-items). */
  const [items, setItems] = useState<string[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLElement>(QUOTE_LINKS) : null;
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      opener.current = link;
      setItems(link.dataset.quoteItems?.split("|") ?? []);
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Escape closes; page scroll is locked while open; focus returns to the link.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    const back = opener.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      back?.focus();
    };
  }, [open]);

  if (!open) return null;

  // The service name already travels in whatsappText; here the visitor sees it.
  const chosen = items.length ? `${chosenLabel}: ${items.join(", ")}` : "";

  return (
    <div className="fixed inset-0 z-[1000002] flex items-end justify-center min-[640px]:items-center min-[640px]:p-6">
      <button type="button" aria-label={close} onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/50" />
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        className="shop-ui relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[24px] bg-white shadow-2xl outline-none min-[640px]:max-w-[600px] min-[640px]:rounded-[24px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-5 min-[640px]:px-7">
          <div>
            <h2 id="quote-title" className="font-poppins text-[22px] font-bold text-ink">{ui.form.title}</h2>
            <p className="mt-1 font-figtree text-sm leading-[1.5] text-muted">{ui.form.intro}</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label={close} className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
            <X className="size-[18px]" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-6 pt-5 min-[640px]:px-7">
          {(chosen || service) && <p className="mb-5 rounded-xl bg-brand-soft px-4 py-3 font-figtree text-sm leading-[1.5] text-ink">{chosen || `${ui.form.service}: ${service}`}</p>}
          <ContactForm locale={locale} intro={chosen ? `${whatsappText}\n${chosen}` : whatsappText} idPrefix="quote" />
        </div>
      </div>
    </div>
  );
}
