"use client";

import { ChevronDown, ExternalLink, Sparkles } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { trackEvent } from "@/analytics/gtm";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

const copy: Record<Locale, { button: string; open: string; note: string; prompt: (url: string) => string }> = {
  es: {
    button: "Resumir o preguntar con IA",
    open: "Abrir en",
    note: "Se abre con la pregunta escrita. También queda copiada, por si tienes que pegarla.",
    prompt: (url) => `Lee este artículo y resúmelo en cinco puntos claros. Después te haré preguntas sobre él: ${url}`,
  },
  en: {
    button: "Summarise or ask with AI",
    open: "Open in",
    note: "It opens with the question written for you. We also copy it, in case you need to paste it.",
    prompt: (url) => `Read this article and summarise it in five clear points. Then I'll ask you questions about it: ${url}`,
  },
  de: {
    button: "Mit KI zusammenfassen",
    open: "Öffnen in",
    note: "Die Frage ist schon eingetragen. Sie wird auch kopiert, falls Sie sie einfügen müssen.",
    prompt: (url) => `Lies diesen Artikel und fasse ihn in fünf klaren Punkten zusammen. Danach stelle ich dir Fragen dazu: ${url}`,
  },
};

// The event name carries the assistant, so GA4 shows the split without setting
// up custom dimensions; the article is GA4's own page path.
const assistants = [
  { name: "ChatGPT", event: "ai_click_chatgpt", href: "https://chatgpt.com/?q=" },
  { name: "Claude", event: "ai_click_claude", href: "https://claude.ai/new?q=" },
];

/** Article action: opens ChatGPT or Claude with a question about this page. */
export function AskAi({ locale, url }: { locale: Locale; url: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const c = copy[locale];
  const prompt = c.prompt(url);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (e.target instanceof Node && !root.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-5 font-figtree text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <Sparkles className="size-4 text-brand-dark" aria-hidden="true" />
        {c.button}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <div id={panelId} hidden={!open} className="absolute left-0 top-full z-30 mt-2 w-[300px] max-w-[calc(100vw-32px)] rounded-[20px] border border-line bg-white p-2 shadow-xl">
        <ul>
          {assistants.map((a) => (
            <li key={a.name}>
              <a
                href={a.href + encodeURIComponent(prompt)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  navigator.clipboard?.writeText(prompt).catch(() => {});
                  trackEvent(a.event);
                  setOpen(false);
                }}
                className="flex h-11 items-center justify-between rounded-xl px-3 font-figtree text-[15px] font-medium text-ink hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand"
              >
                {c.open} {a.name}
                <ExternalLink className="size-4 text-muted" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="px-3 pb-2 pt-1 font-figtree text-[13px] leading-[1.45] text-muted">{c.note}</p>
      </div>
    </div>
  );
}
