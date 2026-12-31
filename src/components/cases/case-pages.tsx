import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SITE_ORIGIN } from "@/config/site";
import { type Locale, localeConfig } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { cases, getCase } from "@/cases/catalog";
import { casesCopy } from "@/cases/i18n";
import { casesAlternates, casesHref } from "@/cases/routes";
import { industriesCopy } from "@/industries/i18n";
import { industriesHref } from "@/industries/routes";
import { getProduct } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { shopRouteHref } from "@/shop/routes";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { JsonLd } from "@/components/shop/json-ld";
import { authorRef, itemListJsonLd, orgRef, previewImage } from "@/components/shop/structured-data";
import { ShopCta } from "@/components/shop/shop-home";
import { PageShare } from "@/components/contact/page-share";
import { ContactShareBlock } from "@/components/contact/contact-share-block";
import { card, Container, Eyebrow, PhotoThumb, text } from "@/components/shop/ui";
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
      type: "article",
      images: previewImage(image).images,
    },
    twitter: previewImage(image).twitter,
  };
}

export const casesIndexMetadata = (locale: Locale) => {
  const { ui } = casesCopy[locale];
  return meta(locale, ui.title, ui.intro, casesAlternates());
};

export const caseMetadata = (locale: Locale, id: string) => {
  const c = casesCopy[locale].cases[id];
  return meta(locale, `${c.client}: ${c.title}`, c.metaDescription, casesAlternates(id), getCase(id)?.image);
};

/** Case cards (index, home teaser, sector pages). */
/** `heading`: h2 when the cards sit straight under the page h1 (cases index), h3 under a section h2. */
export function CaseCards({ locale, ids, heading: Heading = "h3" }: { locale: Locale; ids?: string[]; heading?: "h2" | "h3" }) {
  const { ui, cases: copy } = casesCopy[locale];
  const list = ids ? cases.filter((c) => ids.includes(c.id)) : cases;
  return (
    <div className="grid gap-4 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
      {list.map((cs) => {
        const c = copy[cs.id];
        return (
          <article key={cs.id} className={cn(card, "group relative flex flex-col overflow-hidden")}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={cs.image} alt="" fill sizes="(min-width: 1025px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              {cs.photoCredit && (
                <p className="absolute bottom-2 right-2 rounded-full bg-ink/70 px-2.5 py-1 font-figtree text-[11px] leading-none text-white">
                  {ui.photoBy}: {cs.photoCredit.author} · {cs.photoCredit.license}
                </p>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5 min-[1025px]:p-6">
              <p className="font-figtree text-xs font-bold uppercase tracking-[0.12em] text-brand-dark">{c.client} · {c.sector}</p>
              <Heading className={cn(text.h3, "mt-2")}>
                <a href={casesHref(locale, cs.id)} className="after:absolute after:inset-0 hover:text-brand-dark">{c.title}</a>
              </Heading>
              <p className="mt-2 line-clamp-3 font-figtree text-[15px] leading-[1.55] text-muted">{c.summary}</p>
              {c.metrics?.[0] && (
                <p className="mt-4 border-t border-line pt-4 font-figtree text-sm text-muted">
                  <span className="font-poppins text-xl font-bold text-ink">{c.metrics[0].value}</span> {c.metrics[0].label}
                </p>
              )}
              <span className="mt-auto inline-flex items-center gap-2 pt-4 font-figtree text-[15px] font-semibold text-brand-dark">
                {ui.readCase}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** Home block with the first three cases. */
export function CasesTeaser({ locale }: { locale: Locale }) {
  const { ui } = casesCopy[locale];
  if (cases.length === 0) return null;
  return (
    <section className="bg-surface py-10 min-[1025px]:py-24">
      <Container>
        <div className="flex flex-col gap-4 min-[1025px]:flex-row min-[1025px]:items-end min-[1025px]:justify-between">
          <div className="max-w-[640px]">
            <Eyebrow>{ui.eyebrow}</Eyebrow>
            <h2 className={cn(text.h2, "mt-3")}>{ui.homeTitle}</h2>
            <p className={cn(text.body, "mt-3")}>{ui.homeIntro}</p>
          </div>
          <a href={casesHref(locale)} className="inline-flex shrink-0 items-center gap-2 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink">
            {ui.viewAll}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-8 min-[1025px]:mt-12">
          <CaseCards locale={locale} ids={cases.slice(0, 3).map((c) => c.id)} />
        </div>
      </Container>
    </section>
  );
}

export function CasesIndexPage({ locale }: { locale: Locale }) {
  const { ui } = casesCopy[locale];
  return (
    <>
      <section className="relative overflow-hidden bg-surface py-10 min-[1025px]:py-16">
        <span aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full bg-brand-soft min-[1025px]:-right-16 min-[1025px]:-top-40 min-[1025px]:size-[420px]" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: shopCopy[locale].ui.home, href: siteHref(locale) }, { label: ui.title, href: casesHref(locale) }]} />
          <Eyebrow className="mt-8">{ui.eyebrow}</Eyebrow>
          <h1 className={cn(text.h1, "mt-3")}>{ui.title}</h1>
          <p className={cn(text.body, "mt-5 max-w-[720px]")}>{ui.intro}</p>
        </Container>
      </section>
      <section className="py-10 min-[1025px]:py-16">
        <Container>
          <CaseCards locale={locale} heading="h2" />
        </Container>
      </section>
      <ShopCta locale={locale} />
      <JsonLd
        data={itemListJsonLd(
          ui.title,
          cases.map((x) => ({ name: `${casesCopy[locale].cases[x.id].client}: ${casesCopy[locale].cases[x.id].title}`, url: casesHref(locale, x.id), image: x.image })),
        )}
      />
    </>
  );
}

export function CasePage({ locale, id }: { locale: Locale; id: string }) {
  const { ui, cases: copy } = casesCopy[locale];
  const c = copy[id];
  const cs = getCase(id)!;
  const { products: productCopy } = shopCopy[locale];
  const industryName = industriesCopy[locale].industries[cs.industry].name;
  const block = (title: string, n: number, children: React.ReactNode) => (
    <div className="rounded-[20px] border border-line bg-white p-5 min-[1025px]:p-7">
      <h2 className="flex items-center gap-3 font-poppins text-[19px] font-semibold text-ink">
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-dark font-figtree text-sm font-bold text-white">{n}</span>
        {title}
      </h2>
      <div className="mt-3 font-figtree text-[15px] leading-[1.6] text-muted min-[1025px]:text-[17px]">{children}</div>
    </div>
  );
  return (
    <>
      <section className="bg-surface py-10 min-[1025px]:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: shopCopy[locale].ui.home, href: siteHref(locale) },
              { label: ui.title, href: casesHref(locale) },
              { label: c.client, href: casesHref(locale, id) },
            ]}
          />
          <div className="mt-8 grid items-center gap-8 min-[1025px]:grid-cols-[1fr_480px] min-[1025px]:gap-14">
            <div>
              <Eyebrow>
                <a href={industriesHref(locale, cs.industry)} className="hover:underline">{industryName}</a>
              </Eyebrow>
              <p className="mt-3 font-figtree text-[15px] font-semibold text-ink">{c.client}</p>
              <h1 className={cn(text.h1, "mt-1 min-[1025px]:text-[46px]")}>{c.title}</h1>
              <p className={cn(text.body, "mt-5")}>{c.summary}</p>
              {cs.url && (
                <a href={cs.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink">
                  {ui.visit}: {cs.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}
              <PageShare locale={locale} path={casesHref(locale, id)} title={`${c.client}: ${c.title}`} className="mt-6" />
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
                <Image src={cs.image} alt={photoAlt(cs.image, locale)} fill priority sizes="(min-width: 1025px) 480px, 100vw" className="object-cover" />
              </div>
              {cs.photoCredit && (
                <figcaption className="mt-3 font-figtree text-[13px] leading-[1.4] text-muted">
                  {ui.photoBy}:{" "}
                  <a href={cs.photoCredit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">{cs.photoCredit.author}</a>
                  {" · "}
                  <a href={cs.photoCredit.licenseUrl} target="_blank" rel="license noopener noreferrer" className="underline hover:text-ink">{cs.photoCredit.license}</a>
                  {" · "}
                  {ui.photoCropped}
                </figcaption>
              )}
            </figure>
          </div>
          {c.metrics && c.metrics.length > 0 && (
            <div className="mt-10 grid gap-3 min-[640px]:grid-cols-3">
              {c.metrics.map((m) => (
                <div key={m.label} className="rounded-[20px] bg-white p-5">
                  <p className="font-poppins text-[30px] font-bold leading-none text-brand-dark min-[1025px]:text-[38px]">{m.value}</p>
                  <p className="mt-2 font-figtree text-sm leading-[1.4] text-muted">{m.label}</p>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="py-10 min-[1025px]:py-20">
        <Container className="grid gap-4 min-[1025px]:max-w-[900px]">
          {block(ui.problem, 1, <p>{c.problem}</p>)}
          {block(
            ui.solution,
            2,
            <ul className="space-y-2">
              {c.solution.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                  {s}
                </li>
              ))}
            </ul>,
          )}
          {block(
            ui.result,
            3,
            <ul className="space-y-2">
              {c.result.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                  {s}
                </li>
              ))}
            </ul>,
          )}
        </Container>
      </section>

      <section className="bg-surface py-10 min-[1025px]:py-20">
        <Container>
          <h2 className={text.h2}>{ui.services}</h2>
          <div className="mt-8 grid gap-3 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-4 min-[1025px]:gap-5">
            {cs.products.map((pid) => (
              <a key={pid} href={shopRouteHref(locale, { type: "product", id: pid })} className={cn(card, "group flex items-center gap-3 p-4")}>
                <PhotoThumb src={getProduct(pid).image!} />
                <span className="font-poppins text-[15px] font-semibold leading-snug text-ink group-hover:text-brand-dark">{productCopy[pid].shortName ?? productCopy[pid].name}</span>
              </a>
            ))}
          </div>
          {cases.length > 1 && (
            <>
              <h2 className={cn(text.h2, "mt-14")}>{ui.otherCases}</h2>
              <div className="mt-8">
                <CaseCards locale={locale} ids={cases.filter((x) => x.id !== id).slice(0, 3).map((x) => x.id)} />
              </div>
            </>
          )}
        </Container>
      </section>
      <ContactShareBlock locale={locale} path={casesHref(locale, id)} title={`${c.client}: ${c.title}`} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${c.client}: ${c.title}`,
          description: c.metaDescription,
          inLanguage: locale,
          mainEntityOfPage: absolute(casesHref(locale, id)),
          image: absolute(cs.image),
          articleSection: industryName,
          author: authorRef(locale),
          publisher: orgRef,
          about: { "@type": "Organization", name: c.client, ...(cs.url && { url: cs.url }) },
          mentions: cs.products.map((pid) => ({
            "@type": "Service",
            name: productCopy[pid].name,
            url: absolute(shopRouteHref(locale, { type: "product", id: pid })),
            provider: orgRef,
          })),
        }}
      />
    </>
  );
}
