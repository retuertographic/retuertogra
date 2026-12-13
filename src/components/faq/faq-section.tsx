import { ChevronDown } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import type { Faq } from "@/faq/types";
import { faqParts, plainFaqText } from "@/faq/text";
import { JsonLd } from "@/components/shop/json-ld";
import { Container, text } from "@/components/shop/ui";

const title: Record<Locale, string> = {
  es: "Preguntas frecuentes",
  en: "Frequently asked questions",
  de: "Häufige Fragen",
};

/** FAQ accordion (native <details>, no JS) plus its FAQPage structured data. */
export function FaqSection({ locale, faqs, className }: { locale: Locale; faqs: Faq[] | undefined; className?: string }) {
  if (!faqs?.length) return null;
  return (
    <section className={cn("py-10 min-[1025px]:py-24", className)} aria-labelledby="faq-title">
      <Container>
        <h2 id="faq-title" className={text.h2}>
          {title[locale]}
        </h2>
        <div className="mt-8 max-w-[900px] divide-y divide-line border-y border-line min-[1025px]:mt-12">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className={cn(text.h3, "flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden")}>
                {f.q}
                <ChevronDown aria-hidden className="mt-0.5 size-5 shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className={cn(text.body, "faq-answer pb-6 pr-9")}>
                {faqParts(locale, f.a).map((part, i) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <a key={i} className="dic" href={part.href} data-term={part.term} data-def={part.def}>
                      {part.label}
                    </a>
                  ),
                )}
              </p>
            </details>
          ))}
        </div>
      </Container>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: plainFaqText(f.a) },
          })),
        }}
      />
    </section>
  );
}
