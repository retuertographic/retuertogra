import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { SITE_ORIGIN } from "@/config/site";
import { type Locale, localeConfig } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { getIndustry, industries } from "@/industries/catalog";
import { industriesCopy } from "@/industries/i18n";
import { industriesAlternates, industriesHref } from "@/industries/routes";
import type { IndustryId } from "@/industries/types";
import { getProduct } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { shopRouteHref } from "@/shop/routes";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { JsonLd } from "@/components/shop/json-ld";
import { itemListJsonLd, orgRef, previewImage } from "@/components/shop/structured-data";
import { ShopCta } from "@/components/shop/shop-home";
import { PageShare } from "@/components/contact/page-share";
import { ContactShareBlock } from "@/components/contact/contact-share-block";
import { FaqSection } from "@/components/faq/faq-section";
import { isPublishedCase } from "@/cases/status";
import { industryFaqs } from "@/faq";
import { card, Container, Eyebrow, PhotoThumb, text } from "@/components/shop/ui";
import { CaseCards } from "@/components/cases/case-pages";
import { photoAlt } from "@/content/image-alts";

const absolute = (href: string) => (href.startsWith("http") ? href : `${SITE_ORIGIN}${href}`);

function meta(locale: Locale, title: string, description: string, alternates: Record<Locale, string>, image?: string): Metadata {
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: `${title} | Retuerto Graphic Design`,
    description,
    alternates: { canonical: alternates[locale], languages: { ...alternates, "x-default": alternates.en } },
    openGraph: {
      title,
      description,
      url: alternates[locale],
      siteName: "Retuerto Graphic Design",
      locale: localeConfig[locale].ogLocale,
      type: "website",
      images: previewImage(image).images,
    },
    twitter: previewImage(image).twitter,
  };
}

export const industriesIndexMetadata = (locale: Locale) => {
  const { ui } = industriesCopy[locale];
  return meta(locale, ui.title, ui.intro, industriesAlternates());
};

export const industryMetadata = (locale: Locale, id: IndustryId) => {
  const c = industriesCopy[locale].industries[id];
  return meta(locale, c.name, c.metaDescription, industriesAlternates(id), getIndustry(id).image);
};

/** Photo card linking to a sector page (index and home teaser). */
function IndustryCard({ locale, id }: { locale: Locale; id: IndustryId }) {
  const { ui, industries: copy } = industriesCopy[locale];
  const c = copy[id];
  return (
    <a href={industriesHref(locale, id)} className={cn(card, "group flex flex-col overflow-hidden")}>
      <span className="relative block aspect-[16/10] overflow-hidden">
        <Image src={getIndustry(id).image} alt="" fill sizes="(min-width: 1025px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
      </span>
      <span className="flex flex-1 flex-col p-5 min-[1025px]:p-6">
        <span className={text.h3}>{c.name}</span>
        <span className="mt-2 font-figtree text-[15px] leading-[1.5] text-muted">{c.short}</span>
        <span className="mt-auto inline-flex items-center gap-2 pt-4 font-figtree text-[15px] font-semibold text-brand-dark">
          {ui.viewSector}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}

/** Home block: every sector as a compact photo card. */
export function IndustriesTeaser({ locale }: { locale: Locale }) {
  const { ui } = industriesCopy[locale];
  return (
    <section className="py-10 min-[1025px]:py-24">
      <Container>
        <div className="flex flex-col gap-4 min-[1025px]:flex-row min-[1025px]:items-end min-[1025px]:justify-between">
          <div className="max-w-[640px]">
            <Eyebrow>{ui.eyebrow}</Eyebrow>
            <h2 className={cn(text.h2, "mt-3")}>{ui.homeTitle}</h2>
            <p className={cn(text.body, "mt-3")}>{ui.homeIntro}</p>
          </div>
          <a href={industriesHref(locale)} className="inline-flex shrink-0 items-center gap-2 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink">
            {ui.viewAll}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 min-[1025px]:mt-12 min-[1025px]:grid-cols-4 min-[1025px]:gap-5">
          {industries.map((i) => (
            <a key={i.id} href={industriesHref(locale, i.id)} className={cn(card, "group relative flex aspect-[4/3] items-end overflow-hidden")}>
              <Image src={i.image} alt="" fill sizes="(min-width: 1025px) 280px, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden="true" />
              <span className="relative p-3 font-poppins text-[15px] font-semibold leading-tight text-white min-[1025px]:p-4 min-[1025px]:text-[17px]">
                {industriesCopy[locale].industries[i.id].name}
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function IndustriesIndexPage({ locale }: { locale: Locale }) {
  const { ui } = industriesCopy[locale];
  return (
    <>
      <section className="relative overflow-hidden bg-surface py-10 min-[1025px]:py-16">
        <span aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full bg-brand-soft min-[1025px]:-right-16 min-[1025px]:-top-40 min-[1025px]:size-[420px]" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: shopCopy[locale].ui.home, href: siteHref(locale) }, { label: ui.title, href: industriesHref(locale) }]} />
          <Eyebrow className="mt-8">{ui.eyebrow}</Eyebrow>
          <h1 className={cn(text.h1, "mt-3")}>{ui.title}</h1>
          <p className={cn(text.body, "mt-5 max-w-[720px]")}>{ui.intro}</p>
        </Container>
      </section>
      <section className="py-10 min-[1025px]:py-16">
        <Container>
          <div className="grid gap-4 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
            {industries.map((i) => (
              <IndustryCard key={i.id} locale={locale} id={i.id} />
            ))}
          </div>
          <div className="mt-10 rounded-[20px] bg-brand-soft p-6 min-[1025px]:p-8">
            <p className="font-poppins text-[19px] font-semibold text-ink">{ui.ctaTitle}</p>
            <p className={cn(text.small, "mt-2")}>{ui.ctaBody}</p>
          </div>
        </Container>
      </section>
      <ShopCta locale={locale} />
      <JsonLd
        data={itemListJsonLd(
          ui.title,
          industries.map((i) => ({ name: industriesCopy[locale].industries[i.id].name, url: industriesHref(locale, i.id), image: i.image })),
        )}
      />
    </>
  );
}

export function IndustryPage({ locale, id }: { locale: Locale; id: IndustryId }) {
  const { ui } = industriesCopy[locale];
  const c = industriesCopy[locale].industries[id];
  const industry = getIndustry(id);
  const { products: productCopy } = shopCopy[locale];
  return (
    <>
      <section className="bg-surface py-10 min-[1025px]:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: shopCopy[locale].ui.home, href: siteHref(locale) },
              { label: ui.title, href: industriesHref(locale) },
              { label: c.name, href: industriesHref(locale, id) },
            ]}
          />
          <div className="mt-8 grid items-center gap-8 min-[1025px]:grid-cols-[1fr_480px] min-[1025px]:gap-14">
            <div>
              <Eyebrow>{ui.eyebrow}</Eyebrow>
              <h1 className={cn(text.h1, "mt-3 min-[1025px]:text-[48px]")}>{c.name}</h1>
              <p className={cn(text.body, "mt-5")}>{c.intro}</p>
              <PageShare locale={locale} path={industriesHref(locale, id)} title={c.name} className="mt-6" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
              <Image src={industry.image} alt={photoAlt(industry.image, locale)} fill priority sizes="(min-width: 1025px) 480px, 100vw" className="object-cover" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 min-[1025px]:py-20">
        <Container className="grid gap-10 min-[1025px]:grid-cols-[360px_1fr] min-[1025px]:gap-16">
          <div>
            <h2 className={cn(text.h2, "min-[1025px]:text-[30px]")}>{ui.challengesTitle}</h2>
            <ul className="mt-6 space-y-3">
              {c.challenges.map((ch) => (
                <li key={ch} className="flex gap-3 font-figtree text-[15px] leading-[1.55] text-muted">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-brand" />
                  {ch}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={cn(text.h2, "min-[1025px]:text-[30px]")}>{ui.helpTitle}</h2>
            <div className="mt-6 grid gap-4 min-[640px]:grid-cols-2">
              {c.help.map((h) => (
                <div key={h.title} className="rounded-[20px] border border-line bg-white p-5">
                  <p className="flex gap-2.5 font-poppins text-[17px] font-semibold leading-snug text-ink">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                    {h.title}
                  </p>
                  <p className="mt-2 font-figtree text-[15px] leading-[1.55] text-muted">{h.body}</p>
                  {h.product && (
                    <a href={shopRouteHref(locale, { type: "product", id: h.product })} className="mt-3 inline-flex items-center gap-1.5 font-figtree text-sm font-semibold text-brand-dark hover:text-ink">
                      {ui.viewService}: {productCopy[h.product].shortName ?? productCopy[h.product].name}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
            {c.highlight && (
              <div className="mt-6 rounded-[20px] bg-ink p-6 text-white min-[1025px]:p-8">
                <p className="font-poppins text-[19px] font-semibold">{c.highlight.title}</p>
                <p className="mt-2 font-figtree text-[15px] leading-[1.55] text-white/75">{c.highlight.body}</p>
                {c.highlight.href && (
                  <a href={c.highlight.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-figtree text-[15px] font-semibold text-brand hover:text-white">
                    {c.highlight.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-10 min-[1025px]:py-20">
        <Container>
          <h2 className={text.h2}>{ui.servicesTitle}</h2>
          <div className="mt-8 grid gap-3 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-4 min-[1025px]:gap-5">
            {industry.products.map((pid) => (
              <a key={pid} href={shopRouteHref(locale, { type: "product", id: pid })} className={cn(card, "group flex items-center gap-3 p-4")}>
                <PhotoThumb src={getProduct(pid).image!} />
                <span className="font-poppins text-[15px] font-semibold leading-snug text-ink group-hover:text-brand-dark">{productCopy[pid].shortName ?? productCopy[pid].name}</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {industry.cases.some(isPublishedCase) && (
        <section className="py-10 min-[1025px]:py-20">
          <Container>
            <h2 className={text.h2}>{ui.casesTitle}</h2>
            <div className="mt-8">
              <CaseCards locale={locale} ids={industry.cases.filter(isPublishedCase)} />
            </div>
          </Container>
        </section>
      )}

      <FaqSection locale={locale} faqs={industryFaqs[locale][id]} className="bg-surface" />
      <ContactShareBlock locale={locale} path={industriesHref(locale, id)} title={c.name} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: c.name,
          description: c.metaDescription,
          provider: orgRef,
          areaServed: "Worldwide",
          url: absolute(industriesHref(locale, id)),
        }}
      />
    </>
  );
}
