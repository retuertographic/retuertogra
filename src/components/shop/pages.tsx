import Image from "next/image";
import { ArrowRight, CalendarDays, Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { categories, getCategory, getProduct, isTryable, products, productsInCategory } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { featureHref, shopRouteHref } from "@/shop/routes";
import type { CategoryId, CategoryLanding, ProductId } from "@/shop/types";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { type ProductCardData, categoryCardData, productCardData } from "./card-data";
import { type CatalogItem, CatalogBrowser } from "./catalog-browser";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "./json-ld";
import { DtfStudio } from "@/components/dtf/dtf-studio";
import { dtfCopy } from "@/dtf/copy";
import { ModelDownloads } from "./model-downloads";
import { ProductCustomiser } from "./product-customiser";
import { ToolGuard } from "./tool-guard";
import { customiserCopy } from "@/customiser/copy";
import { ModelViewer } from "./model-viewer";
import { meetingHref, quoteHref, whatsappHref } from "./links";
import { ProductActions } from "./product-actions";
import { ProductCard } from "./product-card";
import { ShopCta } from "./shop-home";
import { FaqSection } from "@/components/faq/faq-section";
import { CaseCards } from "@/components/cases/case-pages";
import { categoryFaqs, productFaqs } from "@/faq";
import { itemListJsonLd, serviceJsonLd } from "./structured-data";
import { btn, card, Container, Eyebrow, Icon, PhotoThumb, text, WhatsAppIcon } from "./ui";
import { photoAlt } from "@/content/image-alts";
import { SITE_ORIGIN, wooShopUrl } from "@/config/site";
import { featureCards, storesCardData } from "@/components/stores/cards";
import { industries } from "@/industries/catalog";
import { PageShare } from "@/components/contact/page-share";
import { industriesCopy } from "@/industries/i18n";
import { featureCopy } from "@/stores/content";
import { featureImage, storesCopy } from "@/stores/copy";
import { featureGroupIds, featuresForService, storesCategory } from "@/stores/registry";
import { qrSvg } from "@/lib/qr";
import { viewerCopy } from "@/shop/viewer-copy";

/** First breadcrumb of every service page. */
const home = (locale: Locale): Crumb => ({
  label: shopCopy[locale].ui.services,
  href: shopRouteHref(locale, { type: "home" }),
});

function PageIntro({ crumbs, eyebrow, title, intro, children }: { crumbs: Crumb[]; eyebrow?: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-surface py-10 min-[1025px]:py-16">
      <Container>
        <Breadcrumbs items={crumbs} />
        {eyebrow && <Eyebrow className="mt-8">{eyebrow}</Eyebrow>}
        <h1 className={cn(text.h1, eyebrow ? "mt-3" : "mt-8", "max-w-[900px]")}>{title}</h1>
        {intro && <p className={cn(text.body, "mt-5 max-w-[760px]")}>{intro}</p>}
        {children}
      </Container>
    </section>
  );
}

/** ItemList structured data for a set of catalog products. */
export function productListJsonLd(locale: Locale, name: string, ids: ProductId[]) {
  const copy = shopCopy[locale].products;
  return itemListJsonLd(
    name,
    ids.map((id) => ({ name: copy[id].name, url: shopRouteHref(locale, { type: "product", id }), image: getProduct(id).image })),
  );
}

function ProductGrid({ locale, ids, lead }: { locale: Locale; ids: ProductId[]; lead?: ProductCardData }) {
  return (
    <div className="grid gap-4 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
      {lead && <ProductCard data={lead} />}
      {ids.map((id) => (
        <ProductCard key={id} data={productCardData(locale, getProduct(id))} />
      ))}
    </div>
  );
}

function FormSection({ locale, whatsappText }: { locale: Locale; whatsappText: string }) {
  const { ui } = shopCopy[locale];
  return (
    <section id="form" className="scroll-mt-24 bg-surface py-10 min-[1025px]:py-24">
      <Container className="max-w-[900px]">
        <h2 className={text.h2}>{ui.form.title}</h2>
        <p className={cn(text.body, "mt-3")}>{ui.form.intro}</p>
        <div className="mt-8">
          <ContactForm locale={locale} intro={whatsappText} />
        </div>
      </Container>
    </section>
  );
}

function CategoryGrid({ locale, exclude }: { locale: Locale; exclude?: CategoryId }) {
  return (
    <div className="grid grid-cols-2 gap-3 min-[1025px]:grid-cols-4 min-[1025px]:gap-5">
      {categories
        .filter((c) => c.id !== exclude)
        .slice(0, 4)
        .map((c) => {
          const data = categoryCardData(locale, c);
          return (
            <a key={c.id} href={data.href} className={cn(card, "group flex flex-col overflow-hidden p-4 min-[1025px]:p-6")}>
              <span className="relative -mx-4 -mt-4 mb-4 block aspect-[16/10] overflow-hidden min-[1025px]:-mx-6 min-[1025px]:-mt-6">
                <Image src={data.image} alt="" fill sizes="(min-width: 1025px) 280px, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
              </span>
              <h3 className={cn(text.h3, "hyphens-auto break-words")}>{data.name}</h3>
              <p className="mt-1.5 hidden font-figtree text-sm leading-[1.5] text-muted min-[1025px]:block">{data.summary}</p>
            </a>
          );
        })}
    </div>
  );
}

/** Kinds of project, as three plain cards (category pages with `landing` copy). */
function CategoryKinds({ kinds }: { kinds: CategoryLanding["kinds"] }) {
  return (
    <section className="py-10 min-[1025px]:py-24">
      <Container>
        <h2 className={text.h2}>{kinds.title}</h2>
        <div className="mt-8 grid gap-4 min-[1025px]:mt-12 min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
          {kinds.items.map((k) => (
            <div key={k.title} className="rounded-[20px] border border-line bg-white p-5 min-[1025px]:p-6">
              <h3 className={text.h3}>{k.title}</h3>
              <p className={cn(text.small, "mt-2")}>{k.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Numbered steps: how a project runs. */
function CategoryProcess({ process }: { process: CategoryLanding["process"] }) {
  return (
    <section className="py-10 min-[1025px]:py-24">
      <Container>
        <h2 className={text.h2}>{process.title}</h2>
        <p className={cn(text.body, "mt-3 max-w-[760px]")}>{process.intro}</p>
        <ol className="mt-8 grid gap-6 min-[640px]:grid-cols-2 min-[1025px]:mt-12 min-[1025px]:grid-cols-4">
          {process.items.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brand-dark font-poppins text-lg font-bold text-white">{i + 1}</span>
              <h3 className={cn(text.h3, "mt-4")}>{step.title}</h3>
              <p className={cn(text.small, "mt-2")}>{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function CategoryPage({ locale, id }: { locale: Locale; id: CategoryId }) {
  const { ui, categories: categoryCopy } = shopCopy[locale];
  const category = getCategory(id);
  const t = categoryCopy[id];
  const items = productsInCategory(id);
  return (
    <>
      <section className="bg-surface py-10 min-[1025px]:py-16">
        <Container>
          <Breadcrumbs items={[home(locale), { label: t.name, href: shopRouteHref(locale, { type: "category", id }) }]} />
          <div className="mt-8 grid items-center gap-10 min-[1025px]:grid-cols-[1fr_440px]">
            <div>
              <h1 className={text.h1}>{t.landing?.title ?? t.name}</h1>
              <p className={cn(text.body, "mt-5")}>{t.description}</p>
              <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row">
                <a href={quoteHref(locale)} className={btn.primary}>{ui.cta.quote}</a>
                <a href={meetingHref(locale)} data-booking className={btn.secondary}>{ui.cta.meeting}</a>
              </div>
              <PageShare locale={locale} path={shopRouteHref(locale, { type: "category", id })} title={t.name} className="mt-6" />
            </div>
            {category.image && (
              <div className="relative mx-auto aspect-square w-full max-w-[440px] overflow-hidden rounded-full ring-[10px] ring-white">
                <Image src={category.image} alt={photoAlt(category.image, locale)} fill className="object-cover" sizes="(min-width: 1025px) 440px, 90vw" />
              </div>
            )}
          </div>
        </Container>
      </section>

      {t.landing && <CategoryKinds kinds={t.landing.kinds} />}

      <section className={cn("py-10 min-[1025px]:py-24", t.landing && "bg-surface")}>
        <Container>
          <h2 className={text.h2}>{ui.sections.servicesIncluded}</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-4 min-[640px]:grid-cols-2">
            {t.services.map((s) => (
              <li key={s} className="flex gap-3 font-figtree text-[15px] leading-[1.55] text-muted min-[1025px]:text-[17px]">
                <Check className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {t.landing && <CategoryProcess process={t.landing.process} />}

      {items.length > 0 && (
        <section className="bg-surface py-10 min-[1025px]:py-24">
          <Container>
            <h2 className={text.h2}>{ui.sections.solutions}</h2>
            <div className="mt-8 min-[1025px]:mt-12">
              <ProductGrid locale={locale} ids={items.map((p) => p.id)} lead={id === storesCategory ? storesCardData(locale) : undefined} />
            </div>
          </Container>
        </section>
      )}

      {t.landing && category.cases && (
        <section className="py-10 min-[1025px]:py-24">
          <Container>
            <h2 className={text.h2}>{t.landing.cases.title}</h2>
            <p className={cn(text.body, "mt-3 max-w-[760px]")}>{t.landing.cases.intro}</p>
            <div className="mt-8 min-[1025px]:mt-12">
              <CaseCards locale={locale} ids={category.cases} />
            </div>
          </Container>
        </section>
      )}

      <FaqSection locale={locale} faqs={categoryFaqs[locale][id]} className="bg-surface" />

      <section className="py-10 min-[1025px]:py-24">
        <Container>
          <h2 className={text.h2}>{ui.sections.otherCategories}</h2>
          <div className="mt-8 min-[1025px]:mt-12">
            <CategoryGrid locale={locale} exclude={id} />
          </div>
        </Container>
      </section>

      <FormSection locale={locale} whatsappText={ui.whatsappMessage} />
      <JsonLd data={serviceJsonLd(locale, { type: "category", id })} />
      <JsonLd data={productListJsonLd(locale, t.name, items.map((p) => p.id))} />
    </>
  );
}

export function ProductPage({ locale, id }: { locale: Locale; id: ProductId }) {
  const { ui, categories: categoryCopy, products: productCopy } = shopCopy[locale];
  const product = getProduct(id);
  const t = productCopy[id];
  const card = productCardData(locale, product);
  const storeFeatures = featuresForService(id);
  const related = productsInCategory(product.category).filter((p) => p.id !== id).slice(0, 3);
  const whatsappText = ui.whatsappProductMessage.replace("{product}", t.name);
  return (
    <>
      <section className="bg-surface pb-8 pt-10 min-[1025px]:pb-12 min-[1025px]:pt-16">
        <Container>
          <Breadcrumbs
            items={[
              home(locale),
              { label: categoryCopy[product.category].name, href: shopRouteHref(locale, { type: "category", id: product.category }) },
              { label: t.name, href: shopRouteHref(locale, { type: "product", id }) },
            ]}
          />
          {/* Price and buttons beside the title, before any demo. */}
          <div className="mt-8 grid items-start gap-8 min-[1025px]:grid-cols-[1fr_380px] min-[1025px]:gap-16">
            <div>
              <Eyebrow>{categoryCopy[product.category].shortName}</Eyebrow>
              <h1 className={cn(text.h1, "mt-3 hyphens-auto break-words min-[1025px]:text-[48px]")}>{t.name}</h1>
              <p className={cn(text.body, "mt-5")}>{t.summary}</p>
              <PageShare locale={locale} path={shopRouteHref(locale, { type: "product", id })} title={t.name} className="mt-6" />
            </div>
            <ProductActions locale={locale} product={product} />
          </div>
        </Container>
      </section>

      {product.demo === "dtf" && (
        <section id="demo" className="scroll-mt-24 bg-surface pb-10 min-[1025px]:pb-16">
          <Container>
            <h2 className={text.h2}>{dtfCopy[locale].title}</h2>
            <p className={cn(text.body, "mb-6 mt-3 max-w-[760px]")}>{dtfCopy[locale].intro}</p>
            <ToolGuard locale={locale}>
              <DtfStudio copy={dtfCopy[locale]} />
            </ToolGuard>
          </Container>
        </section>
      )}

      {product.demo === "customiser" && (
        <section id="demo" className="scroll-mt-24 bg-surface pb-10 min-[1025px]:pb-16">
          <Container>
            <h2 className={text.h2}>{customiserCopy[locale].title}</h2>
            <p className={cn(text.body, "mb-6 mt-3 max-w-[760px]")}>{customiserCopy[locale].intro}</p>
            <ProductCustomiser locale={locale} />
          </Container>
        </section>
      )}

      <section className="py-10 min-[1025px]:py-16">
        <Container>
          <div className="grid items-start gap-10 min-[1025px]:grid-cols-2 min-[1025px]:gap-16">
            <div id={product.model ? "demo" : undefined} className="scroll-mt-28">
              {product.model && product.image ? (
                <ToolGuard locale={locale}>
                  <ModelViewer
                    src={product.model}
                    poster={product.image}
                    alt={photoAlt(product.image, locale)}
                    qrSvg={qrSvg(new URL(shopRouteHref(locale, { type: "product", id }), SITE_ORIGIN).href)}
                    copy={viewerCopy[locale]}
                  />
                </ToolGuard>
              ) : (
                <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] border border-line">
                  {product.image ? (
                    <Image src={product.image} alt={photoAlt(product.image, locale)} fill className="object-cover" sizes="(min-width: 1025px) 560px, 100vw" />
                  ) : (
                    <div
                      className={cn(
                        "flex size-full items-center justify-center",
                        card.placeholder.tone === "brand"
                          ? "bg-[radial-gradient(circle_at_30%_20%,#a6d46a_0%,var(--brand)_45%,var(--brand-dark)_100%)] text-white"
                          : "bg-[radial-gradient(circle_at_70%_30%,#3a3a3a_0%,var(--ink)_60%,#141414_100%)] text-brand",
                      )}
                    >
                      <span className="flex size-24 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
                        <Icon name={card.placeholder.icon} className="size-10" />
                      </span>
                    </div>
                  )}
                </div>
              )}
              {product.modelDownloads && <ModelDownloads files={product.modelDownloads} copy={viewerCopy[locale]} />}
            </div>
            <div>
              <h2 className={text.h2}>{ui.sections.problem}</h2>
              <p className={cn(text.body, "mt-4")}>{t.problem}</p>
              <h2 className={cn(text.h2, "mt-10")}>{ui.sections.audience}</h2>
              <p className={cn(text.body, "mt-4")}>{t.audience}</p>
            </div>
          </div>

          <h2 className={cn(text.h2, "mt-12 min-[1025px]:mt-16")}>{ui.sections.features}</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-3 min-[640px]:grid-cols-2">
            {t.features.map((f) => (
              <li key={f} className="flex gap-3 font-figtree text-[15px] leading-[1.55] text-muted min-[1025px]:text-[17px]">
                <Check className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          {t.notes && (
            <>
              <h2 className={cn(text.h2, "mt-12")}>{ui.sections.notes}</h2>
              <ul className="mt-4 max-w-[860px] space-y-2">
                {t.notes.map((n) => (
                  <li key={n} className={text.body}>{n}</li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-surface py-10 min-[1025px]:py-24">
          <Container>
            <h2 className={text.h2}>{ui.sections.relatedProducts}</h2>
            <div className="mt-8 min-[1025px]:mt-12">
              <ProductGrid locale={locale} ids={related.map((p) => p.id)} />
            </div>
          </Container>
        </section>
      )}

      {storeFeatures.length > 0 && (
        <section className="py-10 min-[1025px]:pt-16 min-[1025px]:pb-0">
          <Container>
            <h2 className={text.h3}>{storesCopy[locale].alsoInStores}</h2>
            <div className="mt-4 grid gap-3 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-3">
              {storeFeatures.map((f) => (
                <a key={f} href={featureHref(locale, f)} className="flex items-center gap-3 rounded-[20px] border border-line bg-white p-4 transition-colors hover:border-brand">
                  <PhotoThumb src={featureImage(f)} />
                  <span className="font-poppins text-[15px] font-semibold text-ink">{featureCopy[locale][f].name}</span>
                </a>
              ))}
            </div>
          </Container>
        </section>
      )}

      <FaqSection locale={locale} faqs={productFaqs[locale][id]} />
      <FormSection locale={locale} whatsappText={whatsappText} />
      <JsonLd data={serviceJsonLd(locale, { type: "product", id })} />
    </>
  );
}

/** Full catalogue: every service (with online stores) and every store function. */
function catalogItems(locale: Locale): CatalogItem[] {
  const sectorsOf = (id: ProductId) => industries.filter((i) => i.products.includes(id)).map((i) => i.id);
  const services: CatalogItem[] = products.map((p) => ({
    ...productCardData(locale, p),
    kind: "service",
    section: p.category,
    sectors: sectorsOf(p.id),
    tryable: isTryable(p),
  }));
  // Online stores suit the same sectors as a custom website, and sit right before it.
  const stores: CatalogItem = { ...storesCardData(locale), kind: "service", section: storesCategory, sectors: sectorsOf("custom-website"), tryable: false };
  services.splice(services.findIndex((s) => s.id === "custom-website"), 0, stores);
  return [...services, ...featureCards(locale).map(({ group, ...data }): CatalogItem => ({ ...data, kind: "feature", section: group, sectors: [], tryable: false }))];
}

export function ProductsPage({ locale }: { locale: Locale }) {
  const { ui, pages, categories: categoryCopy } = shopCopy[locale];
  const t = pages.products;
  const items = catalogItems(locale);
  return (
    <>
      <PageIntro
        crumbs={[{ label: ui.breadcrumbShop, href: wooShopUrl(locale) }, { label: t.title, href: shopRouteHref(locale, { type: "products" }) }]}
        title={t.title}
        intro={t.intro}
      />
      <section className="py-8 min-[1025px]:py-14">
        <Container>
          <CatalogBrowser
            locale={locale}
            items={items}
            copy={t.browser}
            categories={categories.map((c) => ({ id: c.id, label: categoryCopy[c.id].shortName }))}
            groups={featureGroupIds.map((id) => ({ id, label: storesCopy[locale].groups[id].name }))}
            sectors={industries.map((i) => ({ id: i.id, label: industriesCopy[locale].industries[i.id].name }))}
          />
        </Container>
      </section>
      <div className="pt-4 min-[1025px]:pt-8">
        <ShopCta locale={locale} />
      </div>
      <JsonLd data={itemListJsonLd(t.title, items.filter((i) => i.kind === "service").map((i) => ({ name: i.name, url: i.href, image: i.image })))} />
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const { ui, pages } = shopCopy[locale];
  const t = pages.contact;
  return (
    <>
      <PageIntro crumbs={[{ label: ui.home, href: siteHref(locale) }, { label: ui.contact, href: shopRouteHref(locale, { type: "contact" }) }]} title={t.title} intro={t.intro} />
      <section id="form" className="scroll-mt-24 py-10 min-[1025px]:py-24">
        <Container className="max-w-[900px]">
          <h2 className={text.h2}>{ui.form.title}</h2>
          <p className={cn(text.body, "mt-3")}>{ui.form.intro}</p>
          <div className="mt-8">
            <ContactForm locale={locale} intro={ui.whatsappMessage} />
          </div>
        </Container>
      </section>
      <section id="meeting" className="scroll-mt-24 pb-10 min-[1025px]:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-ink px-6 py-10 text-center min-[1025px]:px-14 min-[1025px]:py-16">
            <span aria-hidden="true" className="absolute -bottom-32 -right-24 size-[340px] rounded-full bg-brand" />
            <div className="relative">
              <h2 className={cn(text.h2, "text-white")}>{t.meetingTitle}</h2>
              <p className="mx-auto mt-4 max-w-[640px] font-figtree text-[15px] leading-[1.55] text-white/70 min-[1025px]:text-[17px]">{t.meetingBody}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 min-[480px]:flex-row">
                <a href={meetingHref(locale)} data-booking className={btn.light}>
                  <CalendarDays className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
                  {ui.cta.meeting}
                </a>
                <a href={whatsappHref(ui.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={cn(btn.dark, "border border-white/15")}>
                  <WhatsAppIcon className="size-[18px] text-wa" />
                  {ui.cta.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <a href={shopRouteHref(locale, { type: "home" })} className="sr-only">
        {ui.services}
        <ArrowRight aria-hidden="true" />
      </a>
    </>
  );
}
