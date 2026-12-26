import { shopHref } from "../routing";
import { legalFooterLinks } from "@/legal/registry";
import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title:
      "Retuerto Graphic Design | Tailored technology and marketing, from Tenerife to the world",
    description:
      "We combine technology and marketing in tailored websites, apps, AI, design and campaigns that sell, inform and support, so you reach the people you want listening.",
  },
  header: { switchTo: "Switch to", cart: "Go to the online shop", toggleMenu: "Toggle menu" },
  footer: {
    slogan: "Connecting experiences",
    about:
      "We connect the experience of selling, informing, supporting and communicating with the people you want listening. We know different sectors, we think like your customers and we care about the visuals: if it doesn't catch the eye, it doesn't connect.",
    sisterBrand: { text: "Our brand for businesses on La Palma:", label: "LaPalmaWeb", href: "https://lapalmaweb.com/en/" },
    shop: { label: "Shop", href: shopHref("en") },
    information: "Information",
    infoLinks: legalFooterLinks("en"),
    esPhone: "ES Phone: 0034 922971723 (whatsapp)",
    dePhone: "DE Phone: 0049 30 31878629",
    email: "Email: info@retuertographicdesign.com",
    hours: "Office hours: 9:00 -15:00 M-F",
    copyright: "© 2026 Copyright all right reserved.",
  },
};
