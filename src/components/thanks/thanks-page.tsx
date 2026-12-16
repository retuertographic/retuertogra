import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { aboutHref } from "@/about/routes";
import { casesHref } from "@/cases/routes";
import { BUSINESS, SITE_ORIGIN } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { thanksCopy } from "@/thanks/copy";
import { thanksAlternates } from "@/thanks/routes";
import { Container, Eyebrow, text } from "@/components/shop/ui";
import { ReopenWhatsapp, ReportSubmit } from "./reopen-whatsapp";

const linkClass = "inline-flex items-center gap-2 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink";

export function thanksMetadata(locale: Locale): Metadata {
  const t = thanksCopy[locale];
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: `${t.metaTitle} | Retuerto Graphic Design`,
    description: t.lead,
    alternates: { canonical: thanksAlternates()[locale] },
    // Conversion page: reachable only after sending a form, kept out of search results.
    robots: { index: false, follow: true },
  };
}

export function ThanksPage({ locale }: { locale: Locale }) {
  const t = thanksCopy[locale];
  return (
    <section className="relative overflow-hidden bg-surface py-12 min-[1025px]:py-20">
      <span aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full bg-brand-soft min-[1025px]:-right-16 min-[1025px]:-top-40 min-[1025px]:size-[420px]" />
      <ReportSubmit />
      <Container className="relative">
        <div className="max-w-[760px]">
          <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-brand-dark text-white">
            <Check className="size-7" />
          </span>
          <Eyebrow className="mt-6">{t.eyebrow}</Eyebrow>
          <h1 className={cn(text.h1, "mt-3")}>{t.title}</h1>
          <p className={cn(text.body, "mt-5")}>{t.lead}</p>

          <ol className="mt-8 grid gap-3">
            {t.steps.map((step, i) => (
              <li key={step} className="flex gap-3 rounded-[14px] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <span aria-hidden="true" data-n={i + 1} className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft font-poppins text-sm font-semibold text-brand-dark before:content-[attr(data-n)]" />
                <span className={text.small}>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-[14px] border border-black/5 bg-white p-5">
            <p className={text.small}>{t.reopenHint}</p>
            <div className="mt-4">
              <ReopenWhatsapp label={t.reopen} fallbackHref={`https://wa.me/${BUSINESS.whatsapp}`} />
            </div>
          </div>

          <h2 className={cn(text.h3, "mt-10")}>{t.next}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {[
              [t.home, siteHref(locale)],
              [t.cases, casesHref(locale)],
              [t.about, aboutHref(locale)],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className={linkClass}>
                  {label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
