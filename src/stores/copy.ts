import { ASSET_BASE } from "@/config/site";
import type { Faq } from "@/faq/types";
import type { Locale } from "@/i18n/config";
import type { FeatureGroupId } from "./registry";

/** Illustrations supplied with the catalogue, one per function plus the cover. */
export const featureImage = (id: string) => `${ASSET_BASE}/stores/${id}.webp`;
export const storesImage = featureImage("cover");

export type StoresCopy = {
  name: string;
  metaTitle: string;
  title: string;
  summary: string;
  intro: string;
  groupsTitle: string;
  groupsIntro: string;
  groups: Record<FeatureGroupId, { name: string; description: string }>;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  faqs: Faq[];
  browser: {
    search: string;
    placeholder: string;
    all: string;
    results: string;
    result: string;
    none: string;
    more: string;
    open: string;
    add: string;
    added: string;
    selected: string;
    selectedOne: string;
    clear: string;
    quote: string;
  };
  page: {
    eyebrow: string;
    benefits: string;
    features: string;
    uses: string;
    pairs: string;
    connects: string;
    connectsNote: string;
    services: string;
    back: string;
  };
  /** Heading on a service page, before the store functions that do the same job. */
  alsoInStores: string;
  /** Heading of the chosen functions in the quote pop-up and its WhatsApp message. */
  chosen: string;
  whatsapp: string;
};

export const storesCopy: Record<Locale, StoresCopy> = {
  es: {
    name: "Tiendas online",
    metaTitle: "Tiendas online a medida y sus funciones",
    title: "Tiendas online",
    summary: "Tu tienda con las funciones que necesita tu negocio: reservas, suscripciones, pagos, envíos, fidelización y mucho más.",
    intro: "Montamos tiendas nuevas y mejoramos la que ya tienes. Aquí tienes 96 funciones que puedes sumar a tu web, tu tienda o tu aplicación. Elegimos la tecnología según tu proyecto, tu presupuesto y lo que ya tienes en marcha.",
    groupsTitle: "Elige lo que necesita tu tienda",
    groupsIntro: "Marca las funciones que te interesen y pídenos presupuesto de todas a la vez.",
    groups: {
      "modelos-de-negocio": { name: "Modelos de negocio digital", description: "Marketplaces, suscripciones, reservas y otras formas de vender por internet." },
      "cobros-y-pagos": { name: "Cobros y pagos", description: "Cobra como prefieran tus clientes, con seguridad y sin perder margen." },
      "envios-y-logistica": { name: "Envíos y logística", description: "Del pedido a la puerta, con todos informados." },
      "ficha-de-producto": { name: "Ficha de producto", description: "Fichas que resuelven dudas y dejan personalizar." },
      "promociones-y-marketing": { name: "Promociones y marketing", description: "Atrae, convence y consigue que vuelvan." },
      "clientes-y-confianza": { name: "Clientes y confianza", description: "Opiniones, respuestas y buena atención después de vender." },
      "acceso-y-registro": { name: "Acceso y registro", description: "Entrar y registrarse sin esfuerzo." },
      "diseno-y-navegacion": { name: "Diseño y navegación", description: "Encontrar, elegir y pagar en menos pasos." },
      "gestion-y-administracion": { name: "Gestión y administración", description: "Menos tareas repetidas y más control del negocio." },
    },
    stepsTitle: "Cómo lo hacemos",
    steps: [
      { title: "Nos cuentas qué necesitas", body: "Revisamos cómo trabajas y qué herramientas usas." },
      { title: "Te proponemos la forma de hacerlo", body: "Con alcance, plazos y precio por escrito." },
      { title: "Lo ponemos en marcha", body: "Configuramos, probamos, te enseñamos a usarlo y seguimos a tu lado." },
    ],
    faqs: [
      { q: "¿Funciona con la web que ya tengo?", a: "En la mayoría de los casos, sí. Revisamos tu web y te decimos si se puede integrar tal cual, adaptar o si conviene otra vía." },
      { q: "¿Cuánto cuesta?", a: "Depende del alcance y de tu punto de partida. Recibes un presupuesto cerrado y sin compromiso. Si alguna herramienta tiene cuota propia, te lo indicamos aparte." },
    ],
    browser: {
      search: "Buscar funciones",
      placeholder: "Busca: reservas, cupones, envíos…",
      all: "Todas",
      results: "{n} funciones",
      result: "1 función",
      none: "No hay funciones que coincidan. Cuéntanos qué necesitas y lo vemos contigo.",
      more: "Ver qué incluye",
      open: "Ver la función",
      add: "Añadir al presupuesto",
      added: "Añadida",
      selected: "{n} funciones elegidas",
      selectedOne: "1 función elegida",
      clear: "Vaciar",
      quote: "Pedir presupuesto",
    },
    page: {
      eyebrow: "Función para tiendas online",
      benefits: "Qué ganas",
      features: "Qué incluye",
      uses: "Ejemplos de uso",
      pairs: "Combina bien con",
      connects: "Se conecta con",
      connectsNote: "Comprobamos la conexión con tus herramientas antes de darte precio.",
      services: "Servicios relacionados",
      back: "Ver todas las funciones",
    },
    alsoInStores: "También para tu tienda online",
    chosen: "Funciones elegidas",
    whatsapp: "Hola, me interesa «{name}» para mi tienda online. ¿Podéis darme más información?",
  },
  en: {
    name: "Online stores",
    metaTitle: "Custom online stores and their features",
    title: "Online stores",
    summary: "Your shop with the features your business needs: bookings, subscriptions, payments, shipping, loyalty and much more.",
    intro: "We build new shops and improve the one you already have. Here are 96 features you can add to your website, shop or app. We choose the technology to suit your project, your budget and what you already have up and running.",
    groupsTitle: "Choose what your shop needs",
    groupsIntro: "Tick the features you're interested in and ask us for one quote covering them all.",
    groups: {
      "modelos-de-negocio": { name: "Digital business models", description: "Marketplaces, subscriptions, bookings and other ways to sell online." },
      "cobros-y-pagos": { name: "Payments", description: "Get paid the way your customers prefer, securely and without losing margin." },
      "envios-y-logistica": { name: "Shipping and logistics", description: "From order to doorstep, with everyone informed." },
      "ficha-de-producto": { name: "Product pages", description: "Pages that answer questions and let people customise." },
      "promociones-y-marketing": { name: "Promotions and marketing", description: "Attract people, win them over and bring them back." },
      "clientes-y-confianza": { name: "Customers and trust", description: "Reviews, answers and good service after the sale." },
      "acceso-y-registro": { name: "Login and sign-up", description: "Log in and sign up without the effort." },
      "diseno-y-navegacion": { name: "Design and navigation", description: "Find, choose and pay in fewer steps." },
      "gestion-y-administracion": { name: "Management and admin", description: "Fewer repetitive tasks and more control over the business." },
    },
    stepsTitle: "How we do it",
    steps: [
      { title: "You tell us what you need", body: "We look at how you work and which tools you use." },
      { title: "We propose how to do it", body: "With scope, timings and price in writing." },
      { title: "We get it running", body: "We set it up, test it, show you how to use it and stay by your side." },
    ],
    faqs: [
      { q: "Does it work with the website I already have?", a: "In most cases, yes. We look at your website and tell you whether it can be added as it is, adapted, or whether another route makes more sense." },
      { q: "How much does it cost?", a: "It depends on the scope and your starting point. You get a fixed quote with no obligation. If a tool has its own fee, we tell you separately." },
    ],
    browser: {
      search: "Search features",
      placeholder: "Search: bookings, coupons, shipping…",
      all: "All",
      results: "{n} features",
      result: "1 feature",
      none: "No features match. Tell us what you need and we'll look at it with you.",
      more: "See what's included",
      open: "View feature",
      add: "Add to quote",
      added: "Added",
      selected: "{n} features chosen",
      selectedOne: "1 feature chosen",
      clear: "Clear",
      quote: "Request a quote",
    },
    page: {
      eyebrow: "Online store feature",
      benefits: "What you gain",
      features: "What's included",
      uses: "Examples",
      pairs: "Goes well with",
      connects: "Connects with",
      connectsNote: "We check the connection with your tools before giving you a price.",
      services: "Related services",
      back: "View all features",
    },
    alsoInStores: "Also for your online store",
    chosen: "Chosen features",
    whatsapp: "Hi, I'm interested in “{name}” for my online store. Could you give me more information?",
  },
  de: {
    name: "Onlineshops",
    metaTitle: "Individuelle Onlineshops und Funktionen",
    title: "Onlineshops",
    summary: "Ihr Shop mit den Funktionen, die Ihr Unternehmen braucht: Buchungen, Abonnements, Zahlungen, Versand, Kundenbindung und vieles mehr.",
    intro: "Wir erstellen neue Shops und verbessern Ihren bestehenden. Hier finden Sie 96 Funktionen für Ihre Website, Ihren Shop oder Ihre App. Die Technologie wählen wir passend zu Ihrem Projekt, Ihrem Budget und Ihren vorhandenen Systemen.",
    groupsTitle: "Wählen Sie, was Ihr Shop braucht",
    groupsIntro: "Markieren Sie die gewünschten Funktionen und fordern Sie ein gemeinsames Angebot an.",
    groups: {
      "modelos-de-negocio": { name: "Digitale Geschäftsmodelle", description: "Marktplätze, Abonnements, Buchungen und weitere Wege, online zu verkaufen." },
      "cobros-y-pagos": { name: "Zahlungen", description: "Bezahlen, wie es Ihre Kunden bevorzugen: sicher und ohne Margenverlust." },
      "envios-y-logistica": { name: "Versand und Logistik", description: "Von der Bestellung bis zur Haustür, und alle sind informiert." },
      "ficha-de-producto": { name: "Produktseite", description: "Seiten, die Fragen beantworten und Anpassungen erlauben." },
      "promociones-y-marketing": { name: "Aktionen und Marketing", description: "Gewinnen, überzeugen und zum Wiederkommen bewegen." },
      "clientes-y-confianza": { name: "Kunden und Vertrauen", description: "Bewertungen, Antworten und guter Service nach dem Kauf." },
      "acceso-y-registro": { name: "Anmeldung und Registrierung", description: "Mühelos anmelden und registrieren." },
      "diseno-y-navegacion": { name: "Design und Navigation", description: "In weniger Schritten finden, auswählen und bezahlen." },
      "gestion-y-administracion": { name: "Verwaltung", description: "Weniger Routineaufgaben und mehr Kontrolle über das Geschäft." },
    },
    stepsTitle: "So gehen wir vor",
    steps: [
      { title: "Sie sagen uns, was Sie brauchen", body: "Wir sehen uns an, wie Sie arbeiten und welche Werkzeuge Sie nutzen." },
      { title: "Wir schlagen den Weg vor", body: "Mit Umfang, Zeitplan und Preis in schriftlicher Form." },
      { title: "Wir setzen es um", body: "Wir richten ein, testen, zeigen Ihnen die Bedienung und bleiben an Ihrer Seite." },
    ],
    faqs: [
      { q: "Funktioniert das mit meiner bestehenden Website?", a: "In den meisten Fällen ja. Wir prüfen Ihre Website und sagen Ihnen, ob die Funktion direkt integriert oder angepasst werden kann oder ob ein anderer Weg sinnvoller ist." },
      { q: "Was kostet es?", a: "Das hängt vom Umfang und von Ihrer Ausgangslage ab. Sie erhalten ein unverbindliches Festpreisangebot. Hat ein Werkzeug eine eigene Gebühr, weisen wir sie getrennt aus." },
    ],
    browser: {
      search: "Funktionen suchen",
      placeholder: "Suche: Buchungen, Gutscheine, Versand…",
      all: "Alle",
      results: "{n} Funktionen",
      result: "1 Funktion",
      none: "Keine passende Funktion gefunden. Sagen Sie uns, was Sie brauchen, und wir sehen es uns gemeinsam an.",
      more: "Was ist enthalten?",
      open: "Funktion ansehen",
      add: "Zum Angebot hinzufügen",
      added: "Hinzugefügt",
      selected: "{n} Funktionen ausgewählt",
      selectedOne: "1 Funktion ausgewählt",
      clear: "Leeren",
      quote: "Angebot anfordern",
    },
    page: {
      eyebrow: "Funktion für Onlineshops",
      benefits: "Ihre Vorteile",
      features: "Was enthalten ist",
      uses: "Anwendungsbeispiele",
      pairs: "Passt gut zu",
      connects: "Verbindet sich mit",
      connectsNote: "Wir prüfen die Verbindung mit Ihren Werkzeugen, bevor wir einen Preis nennen.",
      services: "Verwandte Leistungen",
      back: "Alle Funktionen ansehen",
    },
    alsoInStores: "Auch für Ihren Onlineshop",
    chosen: "Ausgewählte Funktionen",
    whatsapp: "Hallo, ich interessiere mich für „{name}“ für meinen Onlineshop. Können Sie mir mehr Informationen geben?",
  },
};
