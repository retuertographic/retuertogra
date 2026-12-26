import { shopHref } from "../routing";
import { legalFooterLinks } from "@/legal/registry";
import type { Dictionary } from "./types";

// Copy taken from https://retuertographicdesign.com/es/ (the source's Spanish version).
export const es: Dictionary = {
  meta: {
    title:
      "Retuerto Graphic Design | Tecnología y marketing a medida, desde Tenerife al mundo",
    description:
      "Unimos tecnología y marketing en webs, apps, IA, diseño y campañas a medida que venden, informan y dan soporte, para que llegues a quienes quieres que te escuchen.",
  },
  header: {
    switchTo: "Cambiar a",
    cart: "Ir a la tienda online",
    toggleMenu: "Menú conmutador hamburguesa",
  },
  footer: {
    slogan: "Conectando experiencias",
    about:
      "Conectamos la experiencia de vender, informar, dar soporte y comunicar con quienes quieres que te escuchen. Conocemos diferentes sectores, pensamos como tus clientes y cuidamos lo visual: si no entra por los ojos, no conecta.",
    sisterBrand: { text: "Nuestra marca para negocios de La Palma:", label: "LaPalmaWeb", href: "https://lapalmaweb.com/" },
    shop: { label: "Tienda", href: shopHref("es") },
    information: "Información",
    infoLinks: legalFooterLinks("es"),
    esPhone: "ES-Teléfono: 0034 922971723 (whatsapp)",
    dePhone: "DE-Teléfono: 0049 30 31878629",
    email: "Email: info@retuertographicdesign.com",
    hours: "Horario de oficina: 9:00 - 15:00 L - V",
    copyright: "© 2026 Todos los derechos reservados.",
  },
};
