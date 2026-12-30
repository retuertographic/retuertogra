import { aboutCopy } from "@/about/copy";
import { aboutHref } from "@/about/routes";
import { postMetas } from "@/blog/content";
import { blogHref, blogUi, glossaryHref } from "@/blog/registry";
import { wooShopUrl } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { type NavItem, dictionaries } from "@/i18n/dictionaries";
import { siteHref } from "@/i18n/routing";
import { isTryable, menuGroups, productsInCategory } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { shopRouteHref } from "@/shop/routes";
import type { CategoryId } from "@/shop/types";
import { storesCopy } from "@/stores/copy";
import { storesCategory } from "@/stores/registry";
import type { BlogMenu, ServicesMenu } from "@/components/shop/shop-header";
import { casesCopy } from "@/cases/i18n";
import { casesHref } from "@/cases/routes";
import { industriesCopy } from "@/industries/i18n";
import { industriesHref } from "@/industries/routes";
import { industryIds } from "@/industries/types";

const industriesItem = (locale: Locale): NavItem => ({
  label: industriesCopy[locale].ui.nav,
  href: industriesHref(locale),
  children: industryIds.map((id) => ({ label: industriesCopy[locale].industries[id].name, href: industriesHref(locale, id) })),
});
const casesItem = (locale: Locale): NavItem => ({ label: casesCopy[locale].ui.nav, href: casesHref(locale) });
const aboutItem = (locale: Locale): NavItem => ({ label: aboutCopy[locale].nav, href: aboutHref(locale) });

// Navigation partials, shared by every page (home, shop, blog, glossary, legal).

/** A category of the Services menu with its services; children come in catalogue order. */
function categoryItem(locale: Locale, id: CategoryId): NavItem {
  const { ui, categories: categoryCopy, products: productCopy } = shopCopy[locale];
  return {
    label: categoryCopy[id].shortName,
    href: shopRouteHref(locale, { type: "category", id }),
    children: [
      ...(id === storesCategory ? [{ label: storesCopy[locale].name, href: shopRouteHref(locale, { type: "stores" }) }] : []),
      ...productsInCategory(id).map((p) => ({
        label: productCopy[p.id].shortName ?? productCopy[p.id].name,
        href: shopRouteHref(locale, { type: "product", id: p.id }),
        ...(isTryable(p) && { badge: ui.menu.tryIt }),
      })),
    ],
  };
}

/** Desktop "Services" panel: four columns with every category and its services. */
export function servicesMenu(locale: Locale): ServicesMenu {
  const { ui } = shopCopy[locale];
  return {
    href: shopRouteHref(locale, { type: "home" }),
    columns: menuGroups.map((g) => g.categories.map((id) => categoryItem(locale, id))),
    all: { label: ui.viewAllServices, href: shopRouteHref(locale, { type: "home" }) },
    catalog: { label: ui.viewCatalog, href: shopRouteHref(locale, { type: "products" }) },
  };
}

/** Desktop navigation bar. The logo leads home; "Home" is only in the hamburger menu. */
export function siteNav(locale: Locale): NavItem[] {
  const { ui } = shopCopy[locale];
  return [
    { label: ui.services, href: shopRouteHref(locale, { type: "home" }) },
    industriesItem(locale),
    casesItem(locale),
    aboutItem(locale),
    { label: blogUi[locale].blog, href: blogHref(locale) },
    { label: ui.contact, href: shopRouteHref(locale, { type: "contact" }) },
  ];
}

/** Hamburger menu (mobile): main sections; services and blog list their sub-pages (collapsed). */
export function mainMenu(locale: Locale): NavItem[] {
  const { ui } = shopCopy[locale];
  const blog = blogUi[locale];
  return [
    { label: ui.home, href: siteHref(locale) },
    { label: dictionaries[locale].footer.shop.label, href: wooShopUrl(locale), highlight: true },
    {
      label: ui.services,
      href: shopRouteHref(locale, { type: "home" }),
      children: [
        { label: ui.viewAllServices, href: shopRouteHref(locale, { type: "home" }) },
        { label: ui.viewCatalog, href: shopRouteHref(locale, { type: "products" }) },
        // Four collapsed groups: each category followed by its services.
        ...menuGroups.map((g) => ({
          label: ui.menu.groups[g.id],
          href: `#${g.id}`,
          children: g.categories.flatMap((id) => {
            const { children = [], ...category } = categoryItem(locale, id);
            return [{ ...category, highlight: true }, ...children];
          }),
        })),
      ],
    },
    industriesItem(locale),
    casesItem(locale),
    aboutItem(locale),
    {
      label: blog.blog,
      href: blogHref(locale),
      children: [
        { label: blog.menu.allPosts, href: blogHref(locale) },
        ...postMetas(locale)
          .slice(0, 3)
          .map((p) => ({ label: p.title, href: p.href })),
      ],
    },
    { label: blog.glossary.name, href: glossaryHref(locale) },
    { label: ui.contact, href: shopRouteHref(locale, { type: "contact" }) },
  ];
}

/** Desktop "Blog" dropdown: latest articles with thumbnails. */
export function blogMenu(locale: Locale): BlogMenu {
  const blog = blogUi[locale];
  const { categories: categoryCopy } = shopCopy[locale];
  return {
    href: blogHref(locale),
    latestLabel: blog.menu.latest,
    allLabel: blog.menu.allPosts,
    glossary: { label: blog.glossary.name, href: glossaryHref(locale) },
    posts: postMetas(locale)
      .slice(0, 3)
      .map((p) => ({
        title: p.title,
        href: p.href,
        category: categoryCopy[p.category].shortName,
        image: p.image,
        minutes: blog.minRead.replace("{n}", String(p.minutes)),
      })),
  };
}
