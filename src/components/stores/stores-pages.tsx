import Image from "next/image";
import { ArrowRight, CalendarDays, Check, FileText } from "lucide-react";
import { PageShare } from "@/components/contact/page-share";
import { FaqSection } from "@/components/faq/faq-section";
import { Breadcrumbs, type Crumb } from "@/components/shop/breadcrumbs";
import { JsonLd } from "@/components/shop/json-ld";
import { meetingHref, quoteHref, whatsappHref } from "@/components/shop/links";
import { ShopCta } from "@/components/shop/shop-home";
import { itemListJsonLd, serviceJsonLd } from "@/components/shop/structured-data";
import { btn, card, Container, Eyebrow, PhotoThumb, text, WhatsAppIcon } from "@/components/shop/ui";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { getProduct } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { featureHref, shopRouteHref } from "@/shop/routes";
import { featureCopy } from "@/stores/content";
import { featureImage, storesCopy, storesImage } from "@/stores/copy";
import { featureGroupIds, featureServices, features } from "@/stores/registry";
import { StoresBrowser } from "./stores-browser";

const crumbs = (locale: Locale): Crumb[] => [
  { label: shopCopy[locale].ui.services, href: shopRouteHref(locale, { type: "home" }) },
  { label: storesCopy[locale].name, href: shopRouteHref(locale, { type: "stores" }) },
];

/** Quote, meeting and WhatsApp buttons. */
function Actions({ locale, whatsappText }: { locale: Locale; whatsappText: string }) {
  const { ui } = shopCopy[locale];
  return (
    <div className="mt-8 flex flex-col flex-wrap gap-3 min-[480px]:flex-row">
      <a href={quoteHref(locale)} className={btn.primary}>
        <FileText className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        {ui.cta.quote}
      </a>
      <a href={meetingHref(locale)} data-booking className={btn.secondary}>
        <CalendarDays className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        {ui.cta.meeting}
      </a>
      <a href={whatsappHref(whatsappText)} target="_blank" rel="noopener noreferrer" className={cn(btn.secondary, "border-line")}>
        <WhatsAppIcon className="size-[18px] text-wa" />
        {ui.cta.whatsapp}
      </a>
    </div>
  );
}

export function StoresPage({ locale }: { locale: Locale }) {
  const t = storesCopy[locale];
  const copy = featureCopy[locale];
  const groups = featureGroupIds.map((id) => ({
    id,
    ...t.groups[id],
    items: features
      .filter((f) => f.group === id)
      .map((f) => {
        const { name, headline, summary, benefits } = copy[f.id];
        return { id: f.id, name, headline, summary, benefits, image: featureImage(f.id), ...(f.page && { href: featureHref(locale, f.id) }) };
      }),
  }));
  return (
    <>
      <section className="bg-surface py-10 min-[1025px]:py-16">
        <Container>
          <Breadcrumbs items={crumbs(locale)} />
          <div className="mt-8 grid items-center gap-10 min-[1025px]:grid-cols-[1fr_480px]">
            <div>
              <h1 className={text.h1}>{t.title}</h1>
              <p className={cn(text.body, "mt-5")}>{t.summary}</p>
              <p className={cn(text.body, "mt-3")}>{t.intro}</p>
              <Actions locale={locale} whatsappText={t.whatsapp.replace("{name}", t.name)} />
              <PageShare locale={locale} path={shopRouteHref(locale, { type: "stores" })} title={t.name} className="mt-6" />
            </div>
            <Image src={storesImage} alt="" width={1200} height={900} priority sizes="(min-width: 1025px) 480px, 100vw" className="h-auto w-full rounded-[28px]" />
          </div>
        </Container>
      </section>

      <section id="funciones" className="scroll-mt-20 py-10 min-[1025px]:py-24">
        <Container>
          <h2 className={text.h2}>{t.groupsTitle}</h2>
          <p className={cn(text.body, "mt-3 max-w-[760px]")}>{t.groupsIntro}</p>
        </Container>
        <StoresBrowser groups={groups} copy={t.browser} quoteHref={quoteHref(locale)} />
      </section>

      <section className="bg-surface py-10 min-[1025px]:py-24">
        <Container>
          <h2 className={text.h2}>{t.stepsTitle}</h2>
          <ol className="mt-8 grid gap-6 min-[1025px]:mt-12 min-[1025px]:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brand-dark font-poppins text-lg font-bold text-white">{i + 1}</span>
                <h3 className={cn(text.h3, "mt-4")}>{step.title}</h3>
                <p className={cn(text.small, "mt-2")}>{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <FaqSection locale={locale} faqs={t.faqs} />
      <ShopCta locale={locale} />
      <JsonLd data={serviceJsonLd(locale, { type: "stores" })} />
      <JsonLd data={itemListJsonLd(t.name, features.map((f) => ({ name: copy[f.id].name, url: featureHref(locale, f.id), image: featureImage(f.id) })))} />
    </>
  );
}

export function FeaturePage({ locale, id }: { locale: Locale; id: string }) {
  const t = storesCopy[locale];
  const { products } = shopCopy[locale];
  const copy = featureCopy[locale];
  const f = copy[id];
  const page = f.page!;
  const services = featureServices[id] ?? [];
  const list = "flex gap-3 font-figtree text-[15px] leading-[1.55] text-muted min-[1025px]:text-[17px]";
  const check = <Check className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />;
  return (
    <>
      <section className="bg-surface py-10 min-[1025px]:py-16">
        <Container>
          <Breadcrumbs items={[...crumbs(locale), { label: f.name, href: featureHref(locale, id) }]} />
          <div className="mt-8 grid items-center gap-10 min-[1025px]:grid-cols-[1fr_480px]">
            <div>
              <Eyebrow>{t.page.eyebrow}</Eyebrow>
              <h1 className={cn(text.h1, "mt-3 hyphens-auto break-words min-[1025px]:text-[48px]")}>{f.name}</h1>
              <p className="mt-4 font-poppins text-[19px] font-semibold leading-snug text-brand-dark min-[1025px]:text-[22px]">{f.headline}</p>
              <p className={cn(text.body, "mt-4")}>{f.summary}</p>
              <Actions locale={locale} whatsappText={t.whatsapp.replace("{name}", f.name)} />
              <PageShare locale={locale} path={featureHref(locale, id)} title={f.name} className="mt-6" />
            </div>
            <Image src={featureImage(id)} alt="" width={1200} height={900} priority sizes="(min-width: 1025px) 480px, 100vw" className="h-auto w-full rounded-[28px]" />
          </div>
        </Container>
      </section>

      <section className="py-10 min-[1025px]:py-24">
        <Container className="grid gap-10 min-[1025px]:grid-cols-[380px_1fr] min-[1025px]:gap-16">
          <div>
            <h2 className={text.h2}>{t.page.benefits}</h2>
            <ul className="mt-6 space-y-3">
              {f.benefits.map((b) => (
                <li key={b} className={list}>{check}{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={text.h2}>{t.page.features}</h2>
            <dl className="mt-6 grid gap-4 min-[640px]:grid-cols-2">
              {page.features.map((x) => (
                <div key={x.title} className="rounded-[20px] border border-line bg-white p-5">
                  <dt className={text.h3}>{x.title}</dt>
                  <dd className={cn(text.small, "mt-1.5")}>{x.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-10 min-[1025px]:py-24">
        <Container className="grid gap-10 min-[1025px]:grid-cols-2 min-[1025px]:gap-16">
          <div>
            <h2 className={text.h2}>{t.page.uses}</h2>
            <ul className="mt-6 space-y-3">
              {page.uses.map((u) => (
                <li key={u} className={list}>{check}{u}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={text.h2}>{t.page.connects}</h2>
            <ul className="mt-6 space-y-3">
              {page.connects.map((u) => (
                <li key={u} className={list}>{check}{u}</li>
              ))}
            </ul>
            <p className={cn(text.small, "mt-4")}>{t.page.connectsNote}</p>
          </div>
        </Container>
      </section>

      <section className="py-10 min-[1025px]:py-24">
        <Container>
          <h2 className={text.h2}>{t.page.pairs}</h2>
          <ul className="mt-8 grid gap-4 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
            {page.pairs.map((p) => (
              <li key={p.id}>
                <a href={featureHref(locale, p.id)} className={cn(card, "group block h-full overflow-hidden")}>
                  <Image src={featureImage(p.id)} alt="" width={1200} height={900} sizes="(min-width: 1025px) 380px, 100vw" className="aspect-[16/9] w-full object-cover" />
                  <span className="block p-5">
                    <span className={cn(text.h3, "block group-hover:text-brand-dark")}>{copy[p.id].name}</span>
                    <span className={cn(text.small, "mt-1.5 block")}>{p.why}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {services.length > 0 && (
            <>
              <h2 className={cn(text.h3, "mt-10")}>{t.page.services}</h2>
              <div className="mt-4 grid gap-3 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3">
                {services.map((s) => (
                  <a key={s} href={shopRouteHref(locale, { type: "product", id: s })} className={cn(card, "flex items-center gap-3 p-4")}>
                    <PhotoThumb src={getProduct(s).image!} />
                    <span className="font-poppins text-[15px] font-semibold text-ink">{products[s].name}</span>
                  </a>
                ))}
              </div>
            </>
          )}
          <a href={shopRouteHref(locale, { type: "stores" }, "#funciones")} className="mt-8 inline-flex items-center gap-2 font-figtree text-[15px] font-semibold text-brand-dark hover:text-ink">
            {t.page.back}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </Container>
      </section>

      <FaqSection locale={locale} faqs={[...page.faqs, ...t.faqs]} className="bg-surface" />
      <div className="pt-10 min-[1025px]:pt-24">
        <ShopCta locale={locale} />
      </div>
      <JsonLd data={serviceJsonLd(locale, { type: "feature", id })} />
    </>
  );
}
