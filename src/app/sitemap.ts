import { aboutAlternates } from "@/about/routes";
import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/config/site";
import { type Locale, locales } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { allPosts, postAlternates } from "@/blog/content";
import { blogHref, glossaryAlternates } from "@/blog/registry";
import { cases } from "@/cases/catalog";
import { industries } from "@/industries/catalog";
import { getCategory, getProduct } from "@/shop/catalog";
import { casesAlternates } from "@/cases/routes";
import { industriesAlternates } from "@/industries/routes";
import { legalAlternates, legalDocIds } from "@/legal/registry";
import { allShopRoutes, shopAlternates } from "@/shop/routes";

export const dynamic = "force-static";

const absolute = (href: string) => (href.startsWith("http") ? href : `${SITE_ORIGIN}${href}`);

/** Build time: last change of pages without their own date (static export). */
const BUILD_DATE = new Date().toISOString();

type Extra = { lastModified?: Partial<Record<Locale, string>>; image?: string };

function entries(alternates: Record<Locale, string>, priority: number, extra: Extra = {}): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, absolute(alternates[l])]));
  return locales.map((l) => ({
    url: absolute(alternates[l]),
    lastModified: extra.lastModified?.[l] ?? BUILD_DATE,
    changeFrequency: "monthly",
    priority,
    alternates: { languages },
    ...(extra.image ? { images: [absolute(extra.image)] } : {}),
  }));
}

function postEntries(id: string): MetadataRoute.Sitemap {
  const versions = locales.map((l) => [l, allPosts(l).find((p) => p.id === id)] as const);
  const lastModified = Object.fromEntries(versions.flatMap(([l, p]) => (p ? [[l, p.date]] : [])));
  const image = versions.find(([, p]) => p?.image)?.[1]?.image;
  return entries(postAlternates(id), 0.6, { lastModified, image });
}

function shopImage(route: ReturnType<typeof allShopRoutes>[number]): string | undefined {
  if (route.type === "product") return getProduct(route.id).image;
  if (route.type === "category") return getCategory(route.id).image;
  return undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const home = Object.fromEntries(locales.map((l) => [l, siteHref(l)])) as Record<Locale, string>;
  return [
    ...entries(home, 1),
    ...entries(Object.fromEntries(locales.map((l) => [l, blogHref(l)])) as Record<Locale, string>, 0.7),
    ...allPosts("es").flatMap((p) => postEntries(p.id)),
    ...entries(glossaryAlternates(), 0.5),
    ...entries(aboutAlternates(), 0.7),
    ...entries(industriesAlternates(), 0.8),
    ...industries.flatMap((i) => entries(industriesAlternates(i.id), 0.7, { image: i.image })),
    ...entries(casesAlternates(), 0.7),
    ...cases.flatMap((c) => entries(casesAlternates(c.id), 0.6, { image: c.image })),
    ...legalDocIds.flatMap((id) => entries(legalAlternates(id), id === "faq" ? 0.5 : 0.3)),
    ...allShopRoutes().flatMap((route) =>
      entries(shopAlternates(route), route.type === "home" ? 0.9 : route.type === "product" ? 0.7 : 0.8, {
        image: shopImage(route),
      }),
    ),
  ];
}
