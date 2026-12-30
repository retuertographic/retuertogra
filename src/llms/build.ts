import { aboutCopy } from "@/about/copy";
import { aboutHref } from "@/about/routes";
import { BASE_PATH, BUSINESS, SITE_ORIGIN } from "@/config/site";
import { type Locale, locales } from "@/i18n/config";
import { siteHref } from "@/i18n/routing";
import { allPosts } from "@/blog/content";
import { blogHref, glossaryHref } from "@/blog/registry";
import { cases } from "@/cases/catalog";
import { casesCopy } from "@/cases/i18n";
import { casesHref } from "@/cases/routes";
import { industries } from "@/industries/catalog";
import { industriesCopy } from "@/industries/i18n";
import { industriesHref } from "@/industries/routes";
import { legalDocs, legalHref } from "@/legal/registry";
import { categories, productsInCategory } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { featureHref, shopRouteHref } from "@/shop/routes";
import { featureCopy } from "@/stores/content";
import { storesCopy } from "@/stores/copy";
import { featureGroupIds, features } from "@/stores/registry";
import { industryFaqs, productFaqs } from "@/faq";
import type { Faq } from "@/faq/types";
import { plainFaqText } from "@/faq/text";
import { priceLine } from "@/components/shop/price";

// llms.txt (https://llmstxt.org): a Markdown map of the site for AI assistants.
// Generated at build time from the same catalog and copy as the pages, in Spanish
// (the business's main language), with links to the English and German versions.

const L: Locale = "es";
const url = (href: string) => (href.startsWith("http") ? href : `${SITE_ORIGIN}${href}`);
const link = (title: string, href: string, note?: string) => `- [${title}](${url(href)})${note ? `: ${note}` : ""}`;
const languageName: Record<Locale, string> = { es: "Español", en: "English", de: "Deutsch" };

function header(): string[] {
  return [
    `# ${BUSINESS.name}`,
    "",
    "> Especialistas en marketing y tecnologías de la información (MKT&IT Specialists) con sede en Santa Cruz de Tenerife (Canarias, España) y clientes en todo el mundo. Su valor diferencial es la personalización: cada proyecto parte del negocio, el público y la forma de trabajar del cliente. Fusionan tecnología y marketing (webs, apps, automatizaciones con IA, diseño, vídeo y campañas) para que la comunicación de cada organización venda, informe y dé soporte, y llegue a quienes quiere que la escuchen. Su lema es «Conectando experiencias»: la experiencia de vender, de informarse, de recibir soporte y de comunicarse, conociendo diferentes sectores y modelos de negocio pero con propuestas comedidas, valoradas mano a mano con cada cliente para no crear problemas de recursos humanos ni de experiencia de usuario, poniéndose en el lugar de los clientes de sus clientes y con un diseño visual que conecta. Trabajan desde Tenerife para clientes de todo el mundo, sin distinción, en español, inglés y alemán.",
    "",
    `- Dirección: ${BUSINESS.address.street}, ${BUSINESS.address.postalCode} ${BUSINESS.address.city}, España`,
    "- Horario: lunes a viernes, 9:00–15:00",
    `- Teléfono (ES): ${BUSINESS.phoneEs} · Teléfono (DE): ${BUSINESS.phoneDe}`,
    `- WhatsApp: https://wa.me/${BUSINESS.whatsapp}`,
    `- Correo: ${BUSINESS.email}`,
    "- Precios: todos los precios publicados incluyen impuestos.",
    `- Idiomas del sitio: ${locales.map((l) => `[${languageName[l]}](${url(siteHref(l))})`).join(" · ")}`,
  ];
}

function faqLines(faqs: Faq[]): string[] {
  return faqs.flatMap((f) => [`**${f.q}**`, plainFaqText(f.a), ""]);
}

function services(full: boolean): string[] {
  const shop = shopCopy[L];
  return categories.flatMap((c) => {
    const cat = shop.categories[c.id];
    const lines = ["", `### ${cat.name}`, "", cat.summary, ""];
    for (const p of productsInCategory(c.id)) {
      const copy = shop.products[p.id];
      const href = shopRouteHref(L, { type: "product", id: p.id });
      if (!full) {
        lines.push(link(copy.name, href, `${copy.summary} (${priceLine(L, shop.ui, p)})`));
        continue;
      }
      lines.push(
        `#### ${copy.name}`,
        "",
        `URL: ${url(href)}`,
        `Precio: ${priceLine(L, shop.ui, p)}`,
        "",
        copy.summary,
        "",
        ...copy.features.map((f) => `- ${f}`),
        "",
        ...faqLines(productFaqs[L][p.id] ?? []),
      );
    }
    return lines;
  });
}

/** "Online stores" service: its functions, by group. */
function stores(full: boolean): string[] {
  const t = storesCopy[L];
  return [
    "",
    `### ${t.name}`,
    "",
    link(t.name, shopRouteHref(L, { type: "stores" }), t.summary),
    ...featureGroupIds.flatMap((g) => {
      const items = features.filter((f) => f.group === g).map((f) => ({ ...f, copy: featureCopy[L][f.id] }));
      return full
        ? ["", `#### ${t.groups[g].name}`, "", ...items.map((f) => link(f.copy.name, featureHref(L, f.id), f.copy.summary))]
        : [`- ${t.groups[g].name}: ${items.map((f) => f.copy.name).join(", ")}`];
    }),
  ];
}

function sectors(full: boolean): string[] {
  const copy = industriesCopy[L].industries;
  return industries.flatMap((i) => {
    const c = copy[i.id];
    const href = industriesHref(L, i.id);
    if (!full) return [link(c.name, href, c.short)];
    return [
      "",
      `### ${c.name}`,
      "",
      `URL: ${url(href)}`,
      "",
      c.intro,
      "",
      ...c.help.map((h) => `- **${h.title}**: ${h.body}`),
      "",
      ...faqLines(industryFaqs[L][i.id] ?? []),
    ];
  });
}

function caseStudies(full: boolean): string[] {
  const copy = casesCopy[L].cases;
  return cases.flatMap((c) => {
    const k = copy[c.id];
    const href = casesHref(L, c.id);
    if (!full) return [link(`${k.client}: ${k.title}`, href, k.summary)];
    return [
      "",
      `### ${k.client}: ${k.title}`,
      "",
      `URL: ${url(href)}${c.url ? ` · Proyecto: ${c.url}` : ""}`,
      "",
      `**Problema:** ${k.problem}`,
      "",
      "**Solución:**",
      ...k.solution.map((s) => `- ${s}`),
      "",
      "**Resultado:**",
      ...k.result.map((r) => `- ${r}`),
    ];
  });
}

function articles(full: boolean): string[] {
  return allPosts(L).map((p) => link(p.title, p.href, full && p.summary ? p.summary : p.description));
}

function moreLinks(): string[] {
  const docs = legalDocs[L];
  return [
    link(aboutCopy[L].title, aboutHref(L), aboutCopy[L].metaDescription),
    link(docs.faq.title, legalHref(L, "faq"), docs.faq.description),
    link("Catálogo completo", shopRouteHref(L, { type: "products" }), "Todos los servicios y funciones, con buscador, filtros y orden"),
    link("Contacto", shopRouteHref(L, { type: "contact" }), "Formulario por WhatsApp y reserva de reuniones"),
    link("Diccionario", glossaryHref(L), "Glosario de términos de diseño, web, marketing e IA"),
    link(docs.privacy.title, legalHref(L, "privacy")),
    link(docs["legal-notice"].title, legalHref(L, "legal-notice")),
    ...(["en", "de"] as const).flatMap((l) => [
      link(`${languageName[l]}: ${l === "en" ? "Services" : "Leistungen"}`, shopRouteHref(l, { type: "home" })),
      link(`${languageName[l]}: ${industriesCopy[l].ui.nav}`, industriesHref(l)),
      link(`${languageName[l]}: ${casesCopy[l].ui.nav}`, casesHref(l)),
      link(`${languageName[l]}: Blog`, blogHref(l)),
    ]),
  ];
}

export function buildLlmsTxt(full: boolean): string {
  const lines = [
    ...header(),
    "",
    "## Servicios",
    ...services(full),
    ...stores(full),
    "",
    "## Sectores",
    ...(full ? [] : [""]),
    ...sectors(full),
    "",
    "## Casos de éxito",
    ...(full ? [] : [""]),
    ...caseStudies(full),
    "",
    "## Blog",
    "",
    ...articles(full),
    "",
    "## Optional",
    "",
    ...moreLinks(),
    ...(full ? [] : ["", `Versión completa con fichas de servicio y preguntas frecuentes: ${`${SITE_ORIGIN}${BASE_PATH}/llms-full.txt`}`]),
  ];
  return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}
