import { shopHref } from "../routing";
import { legalFooterLinks } from "@/legal/registry";
import type { Dictionary } from "./types";

// The source site has no German version; translated from the English copy.
// Legal/shop links fall back to the English source pages.
export const de: Dictionary = {
  meta: {
    title:
      "Retuerto Graphic Design | Maßgeschneiderte Technologie und Marketing – von Teneriffa in die Welt",
    description:
      "Wir verbinden Technologie und Marketing zu maßgeschneiderten Websites, Apps, KI, Design und Kampagnen, die verkaufen, informieren und unterstützen – damit Sie die Menschen erreichen, von denen Sie gehört werden möchten.",
  },
  header: { switchTo: "Wechseln zu", cart: "Zum Onlineshop", toggleMenu: "Menü umschalten" },
  footer: {
    slogan: "Erlebnisse verbinden",
    about:
      "Wir verbinden das Erlebnis des Verkaufens, Informierens, Unterstützens und Kommunizierens mit den Menschen, von denen Sie gehört werden möchten. Wir kennen verschiedene Branchen, denken wie Ihre Kunden und achten auf das Visuelle: Was nicht ins Auge fällt, verbindet nicht.",
    sisterBrand: { text: "Unsere Marke für Betriebe auf La Palma:", label: "LaPalmaWeb", href: "https://lapalmaweb.com/de/" },
    shop: { label: "Shop", href: shopHref("de") },
    information: "Informationen",
    infoLinks: legalFooterLinks("de"),
    esPhone: "Telefon ES: 0034 922971723 (WhatsApp)",
    dePhone: "Telefon DE: 0049 30 31878629",
    email: "E-Mail: info@retuertographicdesign.com",
    hours: "Bürozeiten: 9:00–15:00 Uhr, Mo–Fr",
    copyright: "© 2026 Alle Rechte vorbehalten.",
  },
};
