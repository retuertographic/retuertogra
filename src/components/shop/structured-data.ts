import type { Metadata } from "next";
import { ASSET_BASE, AUTHOR, BUSINESS, SITE_ORIGIN, SOCIAL_LINKS, mapAddress, wooProductUrl } from "@/config/site";
import { dictionaries } from "@/i18n/dictionaries";
import { type Locale, localeConfig } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { getCategory, getProduct } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { type ShopRoute, shopAlternates, shopRouteHref } from "@/shop/routes";
import { lowestPrice } from "./price";

const absolute = (href: string) => (href.startsWith("http") ? href : `${SITE_ORIGIN}${href}`);

/** Stable ids of the business and the website: every page references them. */
export const ORG_ID = `${absolute(siteHref("en"))}#organization`;
export const WEBSITE_ID = `${absolute(siteHref("en"))}#website`;
/** Reference to the business, for provider / author / publisher fields. */
export const orgRef = { "@id": ORG_ID };
/** Author of articles and cases: the studio itself, named, with its page. */
export const authorRef = (locale: Locale) => ({ "@type": "Organization", "@id": ORG_ID, name: AUTHOR.name, url: absolute(siteHref(locale)) });

/** Default image for link previews and structured data (1200×630). */
export const DEFAULT_OG_IMAGE = `${ASSET_BASE}/og-default.jpg`;

/** Link-preview image (page photo or the brand image) for Open Graph + X large card. */
export function previewImage(image?: string): Pick<Metadata, "twitter"> & { images: string[] } {
  const url = absolute(image ?? DEFAULT_OG_IMAGE);
  return { images: [url], twitter: { card: "summary_large_image", images: [url] } };
}

/**
 * Business (local professional service) + website, output once on every page
 * by PageShell. Opening hours: Monday–Friday 9:00–15:00.
 */
export function siteGraphJsonLd(locale: Locale) {
  const sameAs = SOCIAL_LINKS.flatMap((s) => (s.url ? [s.url] : []));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: BUSINESS.name,
        url: absolute(siteHref(locale)),
        description: dictionaries[locale].meta.description,
        slogan: dictionaries[locale].footer.slogan,
        logo: { "@type": "ImageObject", url: absolute(`${ASSET_BASE}/logo.png`), width: 310, height: 98 },
        image: absolute(DEFAULT_OG_IMAGE),
        email: BUSINESS.email,
        telephone: BUSINESS.phoneEs,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.address.street,
          postalCode: BUSINESS.address.postalCode,
          addressLocality: BUSINESS.address.city,
          addressRegion: "Canarias",
          addressCountry: BUSINESS.address.country,
        },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "15:00",
        },
        // Based in Tenerife, serving clients anywhere.
        areaServed: "Worldwide",
        // Sister brand for La Palma; its own site declares this company as parentOrganization.
        subOrganization: { "@type": "ProfessionalService", "@id": "https://lapalmaweb.com/#organization", name: "LaPalmaWeb", url: "https://lapalmaweb.com/" },
        knowsLanguage: ["es", "en", "de"],
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer service", telephone: BUSINESS.phoneEs, email: BUSINESS.email, availableLanguage: ["es", "en", "de"], url: `https://wa.me/${BUSINESS.whatsapp}` },
          { "@type": "ContactPoint", contactType: "customer service", telephone: BUSINESS.phoneDe, areaServed: "DE", availableLanguage: ["de", "en"] },
        ],
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: BUSINESS.name,
        url: absolute(siteHref("en")),
        inLanguage: ["en", "es", "de"],
        publisher: orgRef,
      },
    ],
  };
}

export function serviceJsonLd(locale: Locale, route: Extract<ShopRoute, { type: "category" | "product" }>) {
  const copy = shopCopy[locale];
  const provider = orgRef;
  const url = absolute(shopRouteHref(locale, route));

  if (route.type === "category") {
    const text = copy.categories[route.id];
    return { "@context": "https://schema.org", "@type": "Service", name: text.name, description: text.summary, url, image: absolute(getCategory(route.id).image!), provider, inLanguage: locale };
  }

  const product = getProduct(route.id);
  const text = copy.products[route.id];

  // Bought online (WooCommerce, fixed price): a Product with one Offer per plan,
  // so search engines can show the price. Everything else stays a Service.
  if (product.woo?.length) {
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: text.name,
      description: text.summary,
      url,
      image: absolute(product.image!),
      sku: product.id,
      brand: { "@type": "Brand", name: BUSINESS.name },
      category: copy.categories[product.category].name,
      inLanguage: locale,
      offers: product.woo.map((plan, i) => ({
        "@type": "Offer",
        name: text.priceLabels?.[i] ?? text.name,
        sku: plan.slug,
        url: wooProductUrl(plan.slug),
        price: plan.amount,
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        seller: orgRef,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: plan.amount,
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          ...(plan.period && { billingDuration: 1, billingIncrement: 1, unitCode: plan.period === "month" ? "MON" : "ANN", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: plan.period === "month" ? "MON" : "ANN" } }),
        },
      })),
    };
  }

  const price = lowestPrice(product);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: text.name,
    description: text.summary,
    url,
    image: absolute(product.image!),
    provider,
    inLanguage: locale,
    category: copy.categories[product.category].name,
    areaServed: "ES",
    ...(price !== null && {
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        price,
        url: product.woo ? wooProductUrl(product.woo[0].slug) : url,
        // Catalogue prices include taxes.
        priceSpecification: {
          "@type": "PriceSpecification",
          ...(product.price.kind === "from" ? { minPrice: price } : { price }),
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
        },
      },
    }),
  };
}

/** <title>, description, canonical, hreflang and Open Graph for a shop page. */
export function shopMetadata(locale: Locale, route: ShopRoute): Metadata {
  const copy = shopCopy[locale];
  let title: string;
  let description: string;
  switch (route.type) {
    case "home":
      ({ metaTitle: title, metaDescription: description } = copy.pages.home);
      break;
    case "products":
      ({ metaTitle: title, metaDescription: description } = copy.pages.products);
      break;
    case "contact":
      ({ metaTitle: title, metaDescription: description } = copy.pages.contact);
      break;
    case "category":
      title = `${copy.categories[route.id].name} | ${copy.ui.shopName}`;
      description = copy.categories[route.id].summary;
      break;
    case "product":
      title = `${copy.products[route.id].name} | ${copy.ui.shopName}`;
      description = copy.products[route.id].summary;
      break;
  }
  const alternates = shopAlternates(route);
  const preview = previewImage(
    route.type === "product" ? getProduct(route.id).image : route.type === "category" ? getCategory(route.id).image : undefined,
  );
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title,
    description,
    twitter: preview.twitter,
    alternates: {
      canonical: alternates[locale],
      languages: { ...alternates, "x-default": alternates.en },
    },
    openGraph: {
      title,
      description,
      url: alternates[locale],
      siteName: copy.ui.shopName,
      locale: localeConfig[locale].ogLocale,
      type: "website",
      images: preview.images,
    },
  };
}

/** Ordered list of the items a listing page links to (catalog, blog, cases, sectors). */
export function itemListJsonLd(name: string, items: { name: string; url: string; image?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absolute(item.url),
      ...(item.image && { image: absolute(item.image) }),
    })),
  };
}
