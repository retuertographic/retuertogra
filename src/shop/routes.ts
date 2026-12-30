import { type Locale, localeConfig, locales } from "@/i18n/config";
import { pathHref } from "@/i18n/routing";
import { featurePages, featureSlug, storesSlug } from "@/stores/registry";
import { categories, getProduct, products } from "./catalog";
import { shopCopy } from "./i18n";
import type { CategoryId, ProductId } from "./types";

// Services live under /servicios (/services, /leistungen), contact at the root
// and the full catalogue under /tienda/catalogo (/shop/catalogue, /laden/katalog).

export type ShopRoute =
  | { type: "home" }
  /** Full catalogue, in the shop area. */
  | { type: "products" }
  | { type: "contact" }
  | { type: "category"; id: CategoryId }
  | { type: "product"; id: ProductId }
  /** "Online stores" service, with every function we can add to a shop. */
  | { type: "stores" }
  /** Function of an online store that has its own page. */
  | { type: "feature"; id: string };

/** URL segments of a route in a locale, first segment included. */
export function shopPath(locale: Locale, route: ShopRoute): string[] {
  const copy = shopCopy[locale];
  const { servicesSegment, contactSegment, shopSegment } = localeConfig[locale];
  switch (route.type) {
    case "home":
      return [servicesSegment];
    case "products":
      return [shopSegment, copy.pages.products.slug];
    case "contact":
      return [contactSegment];
    case "category":
      return [servicesSegment, copy.categories[route.id].slug];
    case "product": {
      const product = getProduct(route.id);
      return [servicesSegment, copy.categories[product.category].slug, copy.products[route.id].slug];
    }
    case "stores":
      return [servicesSegment, storesSlug[locale]];
    case "feature":
      return [servicesSegment, storesSlug[locale], featureSlug(locale, route.id)];
  }
}

export function shopRouteHref(locale: Locale, route: ShopRoute, hash = ""): string {
  return pathHref(locale, shopPath(locale, route), hash);
}

/** The same page in every locale (language switcher + hreflang). */
export function shopAlternates(route: ShopRoute): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, shopRouteHref(l, route)])) as Record<Locale, string>;
}

export function allShopRoutes(): ShopRoute[] {
  return [
    { type: "home" },
    { type: "products" },
    { type: "contact" },
    ...categories.map((c) => ({ type: "category" as const, id: c.id })),
    ...products.map((p) => ({ type: "product" as const, id: p.id })),
    { type: "stores" },
    ...featurePages.map((f) => ({ type: "feature" as const, id: f.id })),
  ];
}

/** Match URL segments (first segment included) to a route; null → 404. */
export function resolveShopRoute(locale: Locale, path: string[]): ShopRoute | null {
  const key = path.join("/");
  return allShopRoutes().find((route) => shopPath(locale, route).join("/") === key) ?? null;
}

/** Page of a store function, or its sheet inside the "Online stores" page. */
export function featureHref(locale: Locale, id: string): string {
  return featurePages.some((f) => f.id === id) ? shopRouteHref(locale, { type: "feature", id }) : shopRouteHref(locale, { type: "stores" }, `#${id}`);
}
