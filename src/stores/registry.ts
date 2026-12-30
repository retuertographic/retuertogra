import type { Locale } from "@/i18n/config";
import type { CategoryId, ProductId } from "@/shop/types";
import list from "./content/features.json";

// Functions we add to online stores (service "Online stores"). Locale-independent
// data only: this file reaches the client. Copy: ./copy.ts and ./content/<locale>.json.

export const featureGroupIds = [
  "modelos-de-negocio",
  "cobros-y-pagos",
  "envios-y-logistica",
  "ficha-de-producto",
  "promociones-y-marketing",
  "clientes-y-confianza",
  "acceso-y-registro",
  "diseno-y-navegacion",
  "gestion-y-administracion",
] as const;
export type FeatureGroupId = (typeof featureGroupIds)[number];

export type StoreFeature = {
  id: string;
  group: FeatureGroupId;
  /** Slug of its own page per locale; without it, it is a sheet on the stores page. */
  page?: Record<Locale, string>;
};

export const features = list as StoreFeature[];
export const featurePages = features.filter((f) => f.page);

/** Slug of the "Online stores" page, under the services segment. */
export const storesSlug: Record<Locale, string> = { es: "tiendas-online", en: "online-stores", de: "onlineshops" };

/** Service category the page belongs to (menu, catalogue filter). */
export const storesCategory: CategoryId = "web";

export function featureSlug(locale: Locale, id: string): string {
  const page = features.find((f) => f.id === id)?.page;
  if (!page) throw new Error(`Store function without its own page: ${id}`);
  return page[locale];
}

/** Services that do the same job outside the store, linked both ways. */
export const featureServices: Record<string, ProductId[]> = {
  "productos-configurables-por-piezas": ["product-customiser", "viewer-3d"],
  "punto-de-venta-tpv": ["menu-pos-sync"],
  "facturas-y-albaranes": ["invoice-automation"],
  "recuperacion-de-carritos": ["email-marketing", "chat-crm"],
  "publicacion-en-google-shopping": ["ad-campaigns"],
  "reservas-y-citas": ["whatsapp-chatbot"],
};
export const featuresForService = (id: ProductId) => Object.keys(featureServices).filter((f) => featureServices[f].includes(id));
