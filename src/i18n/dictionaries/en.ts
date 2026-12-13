import { shopHref } from "../routing";
import { legalFooterLinks } from "@/legal/registry";
import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title:
      "Retuerto Graphic Design | Tailored technology and marketing in Tenerife",
    description:
      "We combine information technology and marketing to build personalised websites, apps, AI automations, design and campaigns that sell, inform and support.",
  },
  header: { switchTo: "Switch to", cart: "Go to the online shop", toggleMenu: "Toggle menu" },
  footer: {
    slogan: "Connecting experiences",
    about:
      "We connect the experience of selling, informing, supporting and communicating. We know many sectors, we think like your customers and we care about the visuals: if it doesn't catch the eye, it doesn't connect.",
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
