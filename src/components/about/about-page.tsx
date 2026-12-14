import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { aboutCopy } from "@/about/copy";
import { aboutAlternates, aboutHref } from "@/about/routes";
import { casesHref } from "@/cases/routes";
import { ASSET_BASE, SITE_ORIGIN } from "@/config/site";
import { type Locale, localeConfig } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { industriesHref } from "@/industries/routes";
import { cn } from "@/lib/utils";
import { shopCopy } from "@/shop/i18n";
import { shopRouteHref } from "@/shop/routes";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { JsonLd } from "@/components/shop/json-ld";
import { ShopCta } from "@/components/shop/shop-home";
import { orgRef, previewImage } from "@/components/shop/structured-data";
import { Container, Eyebrow, text } from "@/components/shop/ui";

const IMAGE = `${ASSET_BASE}/expertise-creative.webp`;
const linkClass = "inline-flex items-center gap-2 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink";

export function aboutMetadata(locale: Locale): Metadata {
  const t = aboutCopy[locale];
  const alternates = aboutAlternates();
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: `${t.metaTitle} | Retuerto Graphic Design`,
    description: t.metaDescription,
    alternates: { canonical: alternates[locale], languages: { ...alternates, "x-default": alternates.en } },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: alternates[locale],
      siteName: "Retuerto Graphic Design",
      locale: localeConfig[locale].ogLocale,
      type: "website",
      images: previewImage(IMAGE).images,
    },
    twitter: previewImage(IMAGE).twitter,
  };
}

export function AboutPage({ locale }: { locale: Locale }) {
  const t = aboutCopy[locale];
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface py-10 min-[1025px]:py-16">
        <span aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full bg-brand-soft min-[1025px]:-right-16 min-[1025px]:-top-40 min-[1025px]:size-[420px]" />
        <Container className="relative grid gap-10 min-[1025px]:grid-cols-[1.15fr_1fr] min-[1025px]:items-center min-[1025px]:gap-16">
          <div>
            <Breadcrumbs items={[{ label: shopCopy[locale].ui.home, href: siteHref(locale) }, { label: t.title, href: aboutHref(locale) }]} />
            <Eyebrow className="mt-8">{t.eyebrow}</Eyebrow>
            <h1 className={cn(text.h1, "mt-3")}>{t.title}</h1>
            <p className={cn(text.body, "mt-5 max-w-[600px]")}>{t.lead}</p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden min-[1025px]:max-w-[440px] rounded-full border-[10px] border-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]">
            <Image src={IMAGE} alt={t.imageAlt} fill priority sizes="(min-width: 1025px) 440px, 280px" className="object-cover" />
          </div>
        </Container>
      </section>

      {/* Why: the three ways a business can be viable */}
      <section className="py-12 min-[1025px]:py-20" aria-labelledby="about-why">
        <Container>
          <div className="max-w-[760px]">
            <Eyebrow>{t.why.eyebrow}</Eyebrow>
            <h2 id="about-why" className={cn(text.h2, "mt-3")}>{t.why.title}</h2>
            <p className={cn(text.body, "mt-4")}>{t.why.intro}</p>
          </div>
          <ol className="mt-8 grid gap-4 min-[900px]:grid-cols-3 min-[1025px]:mt-12 min-[1025px]:gap-6">
            {t.why.options.map((o) => (
              <li
                key={o.label}
                className={cn(
                  "relative rounded-[20px] border p-6 min-[1025px]:p-8",
                  o.ours ? "border-brand-dark bg-brand-dark text-white" : "border-line bg-white",
                )}
              >
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" data-n={o.label} className={cn("font-poppins text-[32px] font-bold leading-none before:content-[attr(data-n)]", o.ours ? "text-white/40" : "text-line")} />
                  {o.ours && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-figtree text-xs font-bold uppercase tracking-[0.08em] text-brand-dark">
                      <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                      {t.why.oursBadge}
                    </span>
                  )}
                </div>
                <h3 className={cn(text.h3, "mt-5", o.ours && "text-white")}>{o.title}</h3>
                <p className={cn(text.small, "mt-2", o.ours && "text-white/85")}>{o.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What: technology + marketing so communication sells, informs, supports, communicates */}
      <section className="pb-12 min-[1025px]:pb-20" aria-labelledby="about-what">
        <Container>
          <div className="rounded-[28px] bg-surface px-6 py-10 min-[1025px]:px-14 min-[1025px]:py-16">
            <div className="max-w-[760px]">
              <Eyebrow>{t.what.eyebrow}</Eyebrow>
              <h2 id="about-what" className={cn(text.h2, "mt-3")}>{t.what.title}</h2>
              <p className={cn(text.body, "mt-4")}>{t.what.intro}</p>
            </div>
            <ul className="mt-8 grid gap-6 min-[640px]:grid-cols-2 min-[1025px]:mt-12 min-[1025px]:grid-cols-4">
              {t.what.items.map((item) => (
                <li key={item.title} className="border-t-2 border-brand pt-4">
                  <h3 className={text.h3}>{item.title}</h3>
                  <p className={cn(text.small, "mt-2")}>{item.body}</p>
                </li>
              ))}
            </ul>
            <a href={shopRouteHref(locale, { type: "home" })} className={cn(linkClass, "mt-8")}>
              {t.what.link}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>

      {/* How: approach */}
      <section className="pb-12 min-[1025px]:pb-20" aria-labelledby="about-how">
        <Container className="grid gap-8 min-[1025px]:grid-cols-[1fr_1.4fr] min-[1025px]:gap-16">
          <div className="min-[1025px]:sticky min-[1025px]:top-28 min-[1025px]:self-start">
            <Eyebrow>{t.how.eyebrow}</Eyebrow>
            <h2 id="about-how" className={cn(text.h2, "mt-3")}>{t.how.title}</h2>
            <p className={cn(text.body, "mt-4")}>{t.how.intro}</p>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {t.how.items.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[48px_1fr] gap-4 py-6 min-[1025px]:grid-cols-[64px_1fr] min-[1025px]:py-8">
                <span aria-hidden="true" data-n={String(i + 1).padStart(2, "0")} className="font-poppins text-[28px] font-bold leading-none text-brand before:content-[attr(data-n)] min-[1025px]:text-[36px]" />
                <div>
                  <h3 className={text.h3}>{item.title}</h3>
                  <p className={cn(text.small, "mt-2")}>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Slogan band + facts */}
      <section className="pb-12 min-[1025px]:pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-ink px-6 py-12 text-center min-[1025px]:px-14 min-[1025px]:py-20">
            <span aria-hidden="true" className="absolute -left-24 -top-24 size-64 rounded-full bg-brand/90 min-[1025px]:size-80" />
            <p className="relative font-poppins text-[32px] font-bold leading-[1.1] text-white min-[1025px]:text-[56px]">{t.slogan.title}</p>
            <p className="relative mx-auto mt-5 max-w-[640px] font-figtree text-[16px] leading-[1.6] text-white/75 min-[1025px]:text-[18px]">{t.slogan.body}</p>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 min-[1025px]:grid-cols-4">
            {t.facts.map((f) => (
              <div key={f.label} className="rounded-[20px] border border-line bg-white p-5">
                <dt className="font-figtree text-xs font-bold uppercase tracking-[0.12em] text-brand-dark">{f.label}</dt>
                <dd className="mt-2 font-poppins text-[15px] font-semibold text-ink min-[1025px]:text-[17px]">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <a href={industriesHref(locale)} className={linkClass}>
              {t.links.industries}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={casesHref(locale)} className={linkClass}>
              {t.links.cases}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>

      <ShopCta locale={locale} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: t.title,
          description: t.metaDescription,
          url: `${SITE_ORIGIN}${aboutHref(locale)}`,
          inLanguage: locale,
          mainEntity: orgRef,
        }}
      />
    </>
  );
}
