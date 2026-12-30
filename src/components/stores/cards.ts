import { type ProductCardData, normalize } from "@/components/shop/card-data";
import type { Locale } from "@/i18n/config";
import { getCategory } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { featureHref, shopRouteHref } from "@/shop/routes";
import { featureCopy } from "@/stores/content";
import { featureImage, storesCopy, storesImage } from "@/stores/copy";
import { type StoreFeature, features, storesCategory } from "@/stores/registry";

// Cards of the "Online stores" service and its functions, in the shape ProductCard
// expects. Server only: featureCopy is too big for the client.

const quoteCard = (locale: Locale) => {
  const { ui } = shopCopy[locale];
  return {
    category: storesCategory,
    priceLabel: ui.price.label,
    priceMain: ui.price.quote,
    priceSuffix: "",
    isQuote: true,
    placeholder: { icon: getCategory(storesCategory).icon, tone: "dark" as const },
    action: "arrow" as const,
  };
};

/** "Online stores", next to the other services. Its search text covers every function. */
export function storesCardData(locale: Locale): ProductCardData {
  const { ui, categories } = shopCopy[locale];
  const t = storesCopy[locale];
  const names = Object.values(featureCopy[locale]).map((f) => f.name);
  return {
    ...quoteCard(locale),
    id: "online-stores",
    href: shopRouteHref(locale, { type: "stores" }),
    categoryLabel: categories[storesCategory].shortName,
    name: t.name,
    summary: t.summary,
    badge: { kind: "custom", label: ui.badges.custom },
    image: storesImage,
    search: normalize([t.name, t.summary, categories[storesCategory].name, ...names].join(" ")),
  };
}

function featureCardData(locale: Locale, feature: StoreFeature): ProductCardData {
  const copy = featureCopy[locale][feature.id];
  const group = storesCopy[locale].groups[feature.group].name;
  return {
    ...quoteCard(locale),
    id: feature.id,
    href: featureHref(locale, feature.id),
    categoryLabel: group,
    name: copy.name,
    summary: copy.summary,
    badge: { kind: "custom", label: shopCopy[locale].pages.products.browser.featureBadge },
    image: featureImage(feature.id),
    search: normalize([copy.name, copy.headline, copy.summary, group].join(" ")),
  };
}

export const featureCards = (locale: Locale) => features.map((f) => ({ ...featureCardData(locale, f), group: f.group }));
