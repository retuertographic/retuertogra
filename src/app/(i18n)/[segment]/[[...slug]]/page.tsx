import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage, BlogIndexPage, GlossaryPage, articleMetadata, blogAlternates, blogIndexMetadata, glossaryMetadata } from "@/components/blog/blog-pages";
import { HomePage, homeMetadata } from "@/components/home/home-page";
import { AboutPage, aboutMetadata } from "@/components/about/about-page";
import { aboutAlternates, aboutHref, aboutSlug } from "@/about/routes";
import { ThanksPage, thanksMetadata } from "@/components/thanks/thanks-page";
import { thanksAlternates, thanksSlug } from "@/thanks/routes";
import { PageShell } from "@/components/layout/page-shell";
import { allPosts, postAlternates } from "@/blog/content";
import { blogHref, blogSlug, glossaryAlternates, glossarySlug } from "@/blog/registry";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";
import {
  CategoryPage,
  ContactPage,
  ProductPage,
  ProductsPage,
} from "@/components/shop/pages";
import { ShopHomePage } from "@/components/shop/shop-home";
import { shopMetadata } from "@/components/shop/structured-data";
import { FeaturePage, StoresPage } from "@/components/stores/stores-pages";
import { type Locale, localeConfig, locales } from "@/i18n/config";
import { resolveSegment } from "@/i18n/routing";
import { type LegalDocId, englishLegalSegments, legalDocIds, legalDocs, resolveLegalSlug } from "@/legal/registry";
import { shopCopy } from "@/shop/i18n";
import { featureCopy } from "@/stores/content";
import { storesCopy } from "@/stores/copy";
import { CasePage, CasesIndexPage, caseMetadata, casesIndexMetadata } from "@/components/cases/case-pages";
import { IndustriesIndexPage, IndustryPage, industriesIndexMetadata, industryMetadata } from "@/components/industries/industry-pages";
import { casesCopy } from "@/cases/i18n";
import { casesAlternates, casesHref, casesSlug, resolveCaseSlug } from "@/cases/routes";
import { isPublishedCase } from "@/cases/status";
import { industriesCopy } from "@/industries/i18n";
import { industriesAlternates, industriesHref, industriesSlug, resolveIndustrySlug } from "@/industries/routes";
import type { IndustryId } from "@/industries/types";
import { type ShopRoute, allShopRoutes, resolveShopRoute, shopAlternates, shopPath, shopRouteHref } from "@/shop/routes";

type Params = { segment: string; slug?: string[] };

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => {
    const { siteSegment } = localeConfig[locale];
    const legalSlugs = legalDocIds.map((id) => legalDocs[locale][id].slug);
    const blogPaths = [
      [blogSlug[locale]],
      ...allPosts(locale).map((p) => [blogSlug[locale], p.slug]),
      [glossarySlug[locale]],
      [aboutSlug[locale]],
      [thanksSlug[locale]],
      [industriesSlug[locale]],
      ...Object.values(industriesCopy[locale].industries).map((c) => [industriesSlug[locale], c.slug]),
      [casesSlug[locale]],
      ...Object.entries(casesCopy[locale].cases).filter(([id]) => isPublishedCase(id)).map(([, c]) => [casesSlug[locale], c.slug]),
    ];
    const site = siteSegment
      ? [
          { segment: siteSegment, slug: [] },
          ...legalSlugs.map((slug) => ({ segment: siteSegment, slug: [slug] })),
          ...blogPaths.map((path) => ({ segment: siteSegment, slug: path })),
        ]
      : [
          // English legal, blog and glossary pages live at the root
          ...legalSlugs.map((slug) => ({ segment: slug, slug: [] })),
          ...blogPaths.map(([first, ...rest]) => ({ segment: first, slug: rest })),
        ];
    const shop = allShopRoutes().map((route) => {
      const [segment, ...slug] = shopPath(locale, route);
      return { segment, slug };
    });
    return [...site, ...shop];
  });
}

export const dynamicParams = false;

type Resolved =
  | { kind: "home"; locale: Locale }
  | { kind: "legal"; locale: Locale; doc: LegalDocId }
  | { kind: "blog"; locale: Locale; slug?: string }
  | { kind: "glossary"; locale: Locale }
  | { kind: "about"; locale: Locale }
  | { kind: "thanks"; locale: Locale }
  | { kind: "industries"; locale: Locale; id?: IndustryId }
  | { kind: "cases"; locale: Locale; id?: string }
  | { kind: "shop"; locale: Locale; route: ShopRoute };

function resolveSitePath(locale: Locale, path: string[]): Resolved | null {
  const [first, second, ...rest] = path;
  if (rest.length) return null;
  if (first === glossarySlug[locale] && !second) return { kind: "glossary", locale };
  if (first === aboutSlug[locale] && !second) return { kind: "about", locale };
  if (first === thanksSlug[locale] && !second) return { kind: "thanks", locale };
  if (first === industriesSlug[locale]) {
    if (!second) return { kind: "industries", locale };
    const id = resolveIndustrySlug(locale, second);
    return id ? { kind: "industries", locale, id } : null;
  }
  if (first === casesSlug[locale]) {
    if (!second) return { kind: "cases", locale };
    const id = resolveCaseSlug(locale, second);
    return id ? { kind: "cases", locale, id } : null;
  }
  if (first === blogSlug[locale]) {
    if (!second) return { kind: "blog", locale };
    return allPosts(locale).some((p) => p.slug === second) ? { kind: "blog", locale, slug: second } : null;
  }
  const doc = path.length === 1 ? resolveLegalSlug(locale, first) : null;
  return doc ? { kind: "legal", locale, doc } : null;
}

function resolve({ segment, slug = [] }: Params): Resolved | null {
  if ([blogSlug.en, glossarySlug.en, aboutSlug.en, thanksSlug.en, industriesSlug.en, casesSlug.en].includes(segment)) return resolveSitePath("en", [segment, ...slug]);
  if (englishLegalSegments().includes(segment) && slug.length === 0) {
    const doc = resolveLegalSlug("en", segment);
    return doc ? { kind: "legal", locale: "en", doc } : null;
  }
  const area = resolveSegment(segment);
  if (!area) return null;
  if (area.area === "site") {
    if (slug.length === 0) return { kind: "home", locale: area.locale };
    return resolveSitePath(area.locale, slug);
  }
  const route = resolveShopRoute(area.locale, [segment, ...slug]);
  return route ? { kind: "shop", locale: area.locale, route } : null;
}

export async function generateMetadata({ params }: PageProps<"/[segment]/[[...slug]]">): Promise<Metadata> {
  const resolved = resolve(await params);
  if (!resolved) return {};
  if (resolved.kind === "home") return homeMetadata(resolved.locale);
  if (resolved.kind === "legal") return legalMetadata(resolved.locale, resolved.doc);
  if (resolved.kind === "blog") return resolved.slug ? articleMetadata(resolved.locale, resolved.slug) : blogIndexMetadata(resolved.locale);
  if (resolved.kind === "glossary") return glossaryMetadata(resolved.locale);
  if (resolved.kind === "about") return aboutMetadata(resolved.locale);
  if (resolved.kind === "thanks") return thanksMetadata(resolved.locale);
  if (resolved.kind === "industries") return resolved.id ? industryMetadata(resolved.locale, resolved.id) : industriesIndexMetadata(resolved.locale);
  if (resolved.kind === "cases") return resolved.id ? caseMetadata(resolved.locale, resolved.id) : casesIndexMetadata(resolved.locale);
  return shopMetadata(resolved.locale, resolved.route);
}

export default async function SegmentPage({ params }: PageProps<"/[segment]/[[...slug]]">) {
  const resolved = resolve(await params);
  if (!resolved) notFound();
  // Articles, cases and sectors already close with a ContactShareBlock, and the
  // thank-you page is private to each visitor, so those get no share strip.
  const { title } = await generateMetadata({ params } as PageProps<"/[segment]/[[...slug]]">);
  const shareTitle = typeof title === "string" ? title : undefined;
  if (resolved.kind === "home") return <HomePage locale={resolved.locale} />;
  if (resolved.kind === "legal") return <LegalPage locale={resolved.locale} id={resolved.doc} />;
  if (resolved.kind === "blog") {
    const { locale, slug } = resolved;
    const post = slug ? allPosts(locale).find((p) => p.slug === slug)! : null;
    return (
      <PageShell locale={locale} alternates={post ? postAlternates(post.id) : blogAlternates()} activeHref={blogHref(locale)} shareTitle={post ? undefined : shareTitle}>
        {post ? <ArticlePage locale={locale} slug={post.slug} /> : <BlogIndexPage locale={locale} />}
      </PageShell>
    );
  }
  if (resolved.kind === "glossary") {
    return (
      <PageShell locale={resolved.locale} alternates={glossaryAlternates()} activeHref={blogHref(resolved.locale)} shareTitle={shareTitle}>
        <GlossaryPage locale={resolved.locale} />
      </PageShell>
    );
  }
  if (resolved.kind === "about") {
    return (
      <PageShell locale={resolved.locale} alternates={aboutAlternates()} activeHref={aboutHref(resolved.locale)} shareTitle={shareTitle}>
        <AboutPage locale={resolved.locale} />
      </PageShell>
    );
  }
  if (resolved.kind === "thanks") {
    return (
      <PageShell locale={resolved.locale} alternates={thanksAlternates()}>
        <ThanksPage locale={resolved.locale} />
      </PageShell>
    );
  }
  if (resolved.kind === "industries") {
    const { locale, id } = resolved;
    return (
      <PageShell locale={locale} alternates={industriesAlternates(id)} activeHref={industriesHref(locale)} shareTitle={id ? undefined : shareTitle}>
        {id ? <IndustryPage locale={locale} id={id} /> : <IndustriesIndexPage locale={locale} />}
      </PageShell>
    );
  }
  if (resolved.kind === "cases") {
    const { locale, id } = resolved;
    return (
      <PageShell locale={locale} alternates={casesAlternates(id)} activeHref={casesHref(locale)} shareTitle={id ? undefined : shareTitle}>
        {id ? <CasePage locale={locale} id={id} /> : <CasesIndexPage locale={locale} />}
      </PageShell>
    );
  }
  const { locale, route } = resolved;

  const whatsappText = pageWhatsappText(locale, route);

  return (
    <PageShell locale={locale} alternates={shopAlternates(route)} activeHref={activeNavHref(locale, route)} whatsappText={whatsappText} service={pageService(locale, route)} shareTitle={shareTitle}>
      {route.type === "home" && (
        <ShopHomePage locale={locale} />
      )}
      {route.type === "products" && <ProductsPage locale={locale} />}
      {route.type === "contact" && <ContactPage locale={locale} />}
      {route.type === "category" && <CategoryPage locale={locale} id={route.id} />}
      {route.type === "product" && <ProductPage locale={locale} id={route.id} />}
      {route.type === "stores" && <StoresPage locale={locale} />}
      {route.type === "feature" && <FeaturePage locale={locale} id={route.id} />}
    </PageShell>
  );
}

/** Service a page is about, named in the quote pop-up and the WhatsApp message. */
function pageService(locale: Locale, route: ShopRoute): string | undefined {
  if (route.type === "product") return shopCopy[locale].products[route.id].name;
  if (route.type === "stores") return storesCopy[locale].name;
  if (route.type === "feature") return featureCopy[locale][route.id].name;
  return undefined;
}

/** Prefilled WhatsApp text that names the page's service. */
function pageWhatsappText(locale: Locale, route: ShopRoute): string | undefined {
  const service = pageService(locale, route);
  if (!service) return undefined;
  if (route.type === "product") return shopCopy[locale].ui.whatsappProductMessage.replace("{product}", service);
  return storesCopy[locale].whatsapp.replace("{name}", service);
}

/** Nav item to underline: Contact or Services; the catalogue belongs to the shop, outside the menu. */
function activeNavHref(locale: Locale, route: ShopRoute): string | undefined {
  if (route.type === "products") return undefined;
  if (route.type === "contact") return shopRouteHref(locale, { type: "contact" });
  return shopRouteHref(locale, { type: "home" });
}
