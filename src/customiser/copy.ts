import type { Locale } from "@/i18n/config";

/** Heading of the product customiser demo; the tool brings its own texts. */
export const customiserCopy: Record<Locale, { title: string; intro: string }> = {
  es: {
    title: "Pruébalo ahora",
    intro: "Elige un producto, sus variantes y las unidades: el precio se calcula solo. Sube tus imágenes y mira cómo queda.",
  },
  en: {
    title: "Try it now",
    intro: "Choose a product, its options and the quantity: the price is worked out for you. Upload your images and see the result.",
  },
  de: {
    title: "Jetzt ausprobieren",
    intro: "Wählen Sie Produkt, Varianten und Stückzahl: Der Preis wird automatisch berechnet. Laden Sie Ihre Bilder hoch und sehen Sie das Ergebnis.",
  },
};
