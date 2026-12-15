import type { Locale } from "@/i18n/config";

// Copy for the "Quiénes somos" page. Axis of the whole site: your communication
// reaches the people you want listening ("quienes quieres que te escuchen").
export type AboutCopy = {
  nav: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  imageAlt: string;
  why: {
    eyebrow: string;
    title: string;
    intro: string;
    options: { label: string; title: string; body: string; ours?: boolean }[];
    oursBadge: string;
  };
  what: { eyebrow: string; title: string; intro: string; items: { title: string; body: string }[]; link: string };
  how: { eyebrow: string; title: string; intro: string; items: { title: string; body: string }[] };
  slogan: { title: string; body: string };
  facts: { label: string; value: string }[];
  links: { industries: string; cases: string };
  homeCardLink: string;
};

const es: AboutCopy = {
  nav: "Quiénes somos",
  metaTitle: "Quiénes somos",
  metaDescription:
    "Retuerto Graphic Design: especialistas en marketing y tecnologías de la información. Desde Tenerife, para clientes de todo el mundo. Personalizamos cada proyecto para que tu comunicación llegue a quienes quieres que te escuchen.",
  eyebrow: "Conectando experiencias",
  title: "Quiénes somos",
  lead:
    "Somos Retuerto Graphic Design, especialistas en marketing y tecnologías de la información (MKT&IT Specialists). Tenemos el privilegio de trabajar desde Santa Cruz de Tenerife y damos servicio a clientes de todo el mundo, sin distinción. Ayudamos a cada organización a que su comunicación llegue a quienes quiere que la escuchen.",
  imageAlt: "Equipo joven conversa alrededor de una mesa con cafés y documentos de trabajo",
  why: {
    eyebrow: "Por qué",
    title: "La personalización es nuestra razón de ser",
    intro:
      "Solo hay tres razones por las que un modelo de negocio funciona. Somos sinceros: dos de ellas no son las nuestras.",
    options: [
      { label: "01", title: "Ser el más barato", body: "Competir solo por precio. No es nuestro caso: no somos los más baratos ni queremos serlo." },
      { label: "02", title: "Tener algo único", body: "Ofrecer un producto o servicio que nadie más hace. Tampoco: lo que hacemos lo hacen otros." },
      {
        label: "03",
        title: "Cómo prestamos el servicio",
        body: "Aquí está nuestra diferencia. Cada proyecto parte de tu negocio, de tu público y de tu forma de trabajar, nunca de una plantilla.",
        ours: true,
      },
    ],
    oursBadge: "Lo nuestro",
  },
  what: {
    eyebrow: "Qué hacemos",
    title: "Fusionamos tecnología y marketing",
    intro:
      "Somos fuertes en tecnologías de la información y en marketing, y los unimos para que la comunicación de tu organización haga su trabajo de la mejor manera posible.",
    items: [
      { title: "Que venda", body: "Webs, tiendas, campañas y automatizaciones que convierten el interés en clientes." },
      { title: "Que informe", body: "Contenidos, guías y apps que explican lo que haces de forma clara y atractiva." },
      { title: "Que dé soporte", body: "Chatbots, asistentes con IA y herramientas que atienden a tus clientes cuando te necesitan." },
      { title: "Que comunique", body: "Identidad, diseño, vídeo y redes sociales con un mensaje coherente en todos los canales." },
    ],
    link: "Ver servicios",
  },
  how: {
    eyebrow: "Cómo lo hacemos",
    title: "Nos ponemos delante de quienes quieres que te escuchen",
    intro:
      "Los entornos digitales son muchas veces una traslación de lo que hacemos en la vida real. Cuanto más prácticos y humanos seamos, mejor será la comunicación, sea cual sea el canal.",
    items: [
      {
        title: "Conocemos diferentes sectores",
        body: "Y precisamente por eso somos comedidos. Que una solución esté probada en miles de negocios no quiere decir que vaya a funcionar en el tuyo: tú haces tu negocio a tu manera y con tus particularidades.",
      },
      {
        title: "Proponemos con medida, mano a mano contigo",
        body: "Aunque existan tecnologías o soluciones que podrían funcionar, lo valoramos contigo y no proponemos nada que acabe siendo un problema de recursos humanos o de experiencia de usuario para tu equipo y, a través de él, para tus clientes.",
      },
      {
        title: "Pensamos como tus clientes",
        body: "Nos ponemos en los pies de los clientes de nuestros clientes y de todas las personas que tratan con tu organización, para que tu mensaje llegue a quienes quieres que te escuchen.",
      },
      {
        title: "Si no entra por los ojos, no conecta",
        body: "Todo va acompañado de un desarrollo gráfico y visual apropiado. Si no es atractivo, si no sorprende, no conecta.",
      },
      {
        title: "Prácticos y humanos en cualquier canal",
        body: "La experiencia de vender, de informarse, de recibir soporte y de comunicarse: diseñamos cada interacción como si fuera cara a cara, en la web, en una app, por WhatsApp o por correo.",
      },
    ],
  },
  slogan: {
    title: "Conectando experiencias",
    body: "Si en algo somos buenos es en conectar experiencias, para que tu público se sienta identificado y tu comunicación llegue a quienes quieres que te escuchen.",
  },
  facts: [
    { label: "Desde", value: "Santa Cruz de Tenerife" },
    { label: "Para", value: "Clientes de todo el mundo" },
    { label: "Idiomas", value: "Español · English · Deutsch" },
    { label: "Especialidad", value: "MKT&IT Specialists" },
  ],
  links: { industries: "Sectores en los que trabajamos", cases: "Casos de éxito" },
  homeCardLink: "Conoce quiénes somos",
};

const en: AboutCopy = {
  nav: "About us",
  metaTitle: "About us",
  metaDescription:
    "Retuerto Graphic Design: marketing and information technology specialists. From Tenerife, for clients all over the world. We tailor every project so your communication reaches the people you want listening.",
  eyebrow: "Connecting experiences",
  title: "About us",
  lead:
    "We are Retuerto Graphic Design, marketing and information technology specialists (MKT&IT Specialists). We have the privilege of working from Santa Cruz de Tenerife and serve clients all over the world, without distinction. We help every organisation make sure its communication reaches the people it wants listening.",
  imageAlt: "Young team talking around a table with coffees and work documents",
  why: {
    eyebrow: "Why",
    title: "Personalisation is why we exist",
    intro: "There are only three reasons a business model works. We'll be honest: two of them aren't ours.",
    options: [
      { label: "01", title: "Being the cheapest", body: "Competing on price alone. Not us: we aren't the cheapest and don't want to be." },
      { label: "02", title: "Having something unique", body: "Offering a product or service nobody else does. Not that either: others do what we do." },
      {
        label: "03",
        title: "How we deliver the service",
        body: "This is where we stand out. Every project starts from your business, your audience and the way you work, never from a template.",
        ours: true,
      },
    ],
    oursBadge: "That's us",
  },
  what: {
    eyebrow: "What we do",
    title: "We fuse technology and marketing",
    intro:
      "We're strong in information technology and in marketing, and we bring them together so your organisation's communication does its job as well as it possibly can.",
    items: [
      { title: "That sells", body: "Websites, shops, campaigns and automations that turn interest into customers." },
      { title: "That informs", body: "Content, guides and apps that explain what you do clearly and attractively." },
      { title: "That supports", body: "Chatbots, AI assistants and tools that look after your customers when they need you." },
      { title: "That communicates", body: "Identity, design, video and social media with a consistent message on every channel." },
    ],
    link: "See services",
  },
  how: {
    eyebrow: "How we do it",
    title: "We stand in front of the people you want listening",
    intro:
      "Digital environments are often a translation of what we do in real life. The more practical and human we are, the better the communication, whatever the channel.",
    items: [
      {
        title: "We know different sectors",
        body: "And that's exactly why we stay measured. A solution proven in thousands of businesses won't necessarily work in yours: you run your business your own way, with your own particularities.",
      },
      {
        title: "Measured proposals, hand in hand with you",
        body: "Even when there are technologies or solutions that could work, we weigh them up with you and never propose anything that ends up as a staffing or user-experience problem for your team and, through them, for your customers.",
      },
      {
        title: "We think like your customers",
        body: "We put ourselves in the shoes of our clients' customers and of everyone who deals with your organisation, so your message reaches the people you want listening.",
      },
      {
        title: "If it doesn't catch the eye, it doesn't connect",
        body: "Everything comes with the right graphic and visual design. If it isn't attractive, if it doesn't surprise, it doesn't connect.",
      },
      {
        title: "Practical and human on every channel",
        body: "The experience of selling, of finding information, of getting support and of communicating: we design each interaction as if it were face to face, on the web, in an app, on WhatsApp or by email.",
      },
    ],
  },
  slogan: {
    title: "Connecting experiences",
    body: "If there's one thing we're good at, it's connecting experiences, so your audience identifies with you and your communication reaches the people you want listening.",
  },
  facts: [
    { label: "From", value: "Santa Cruz de Tenerife" },
    { label: "For", value: "Clients all over the world" },
    { label: "Languages", value: "Español · English · Deutsch" },
    { label: "Expertise", value: "MKT&IT Specialists" },
  ],
  links: { industries: "Sectors we work in", cases: "Success stories" },
  homeCardLink: "Get to know us",
};

const de: AboutCopy = {
  nav: "Über uns",
  metaTitle: "Über uns",
  metaDescription:
    "Retuerto Graphic Design: Spezialisten für Marketing und Informationstechnologie. Von Teneriffa aus für Kunden auf der ganzen Welt. Wir gestalten jedes Projekt individuell, damit Ihre Kommunikation die Menschen erreicht, von denen Sie gehört werden möchten.",
  eyebrow: "Erlebnisse verbinden",
  title: "Über uns",
  lead:
    "Wir sind Retuerto Graphic Design, Spezialisten für Marketing und Informationstechnologie (MKT&IT Specialists). Wir haben das Privileg, von Santa Cruz de Teneriffa aus zu arbeiten, und betreuen Kunden auf der ganzen Welt, ohne Unterschied. Wir sorgen dafür, dass die Kommunikation jedes Unternehmens die Menschen erreicht, von denen es gehört werden möchte.",
  imageAlt: "Junges Team im Gespräch an einem Tisch mit Kaffee und Arbeitsunterlagen",
  why: {
    eyebrow: "Warum",
    title: "Individualisierung ist unser Antrieb",
    intro: "Es gibt nur drei Gründe, warum ein Geschäftsmodell funktioniert. Ehrlich gesagt: Zwei davon sind nicht unsere.",
    options: [
      { label: "01", title: "Der Günstigste sein", body: "Nur über den Preis konkurrieren. Nicht unser Weg: Wir sind nicht die Günstigsten und wollen es nicht sein." },
      { label: "02", title: "Etwas Einzigartiges haben", body: "Ein Produkt oder eine Leistung anbieten, die sonst niemand hat. Auch nicht: Was wir tun, tun auch andere." },
      {
        label: "03",
        title: "Wie wir die Leistung erbringen",
        body: "Hier liegt unser Unterschied. Jedes Projekt geht von Ihrem Unternehmen, Ihrer Zielgruppe und Ihrer Arbeitsweise aus, nie von einer Vorlage.",
        ours: true,
      },
    ],
    oursBadge: "Das sind wir",
  },
  what: {
    eyebrow: "Was wir tun",
    title: "Wir verbinden Technologie und Marketing",
    intro:
      "Wir sind stark in Informationstechnologie und Marketing und führen beides zusammen, damit die Kommunikation Ihres Unternehmens ihre Aufgabe so gut wie möglich erfüllt.",
    items: [
      { title: "Die verkauft", body: "Websites, Shops, Kampagnen und Automatisierungen, die Interesse in Kunden verwandeln." },
      { title: "Die informiert", body: "Inhalte, Leitfäden und Apps, die klar und ansprechend erklären, was Sie tun." },
      { title: "Die unterstützt", body: "Chatbots, KI-Assistenten und Werkzeuge, die Ihre Kunden betreuen, wenn sie Sie brauchen." },
      { title: "Die kommuniziert", body: "Identität, Design, Video und Social Media mit einer stimmigen Botschaft auf allen Kanälen." },
    ],
    link: "Leistungen ansehen",
  },
  how: {
    eyebrow: "Wie wir arbeiten",
    title: "Wir stellen uns vor die Menschen, von denen Sie gehört werden möchten",
    intro:
      "Digitale Umgebungen sind oft eine Übertragung dessen, was wir im echten Leben tun. Je praktischer und menschlicher wir sind, desto besser die Kommunikation – unabhängig vom Kanal.",
    items: [
      {
        title: "Wir kennen verschiedene Branchen",
        body: "Und gerade deshalb bleiben wir maßvoll. Dass eine Lösung in Tausenden von Unternehmen erprobt ist, heißt nicht, dass sie in Ihrem funktioniert: Sie führen Ihr Unternehmen auf Ihre Weise und mit Ihren Besonderheiten.",
      },
      {
        title: "Maßvolle Vorschläge, gemeinsam mit Ihnen",
        body: "Auch wenn es Technologien oder Lösungen gibt, die funktionieren könnten, wägen wir sie mit Ihnen ab und schlagen nichts vor, was zu einem Personal- oder Nutzererlebnis-Problem für Ihr Team und damit für Ihre Kunden wird.",
      },
      {
        title: "Wir denken wie Ihre Kunden",
        body: "Wir versetzen uns in die Lage der Kunden unserer Kunden und aller Menschen, die mit Ihrem Unternehmen zu tun haben, damit Ihre Botschaft die Menschen erreicht, von denen Sie gehört werden möchten.",
      },
      {
        title: "Was nicht ins Auge fällt, verbindet nicht",
        body: "Alles wird von passendem Grafik- und Visual-Design begleitet. Was nicht attraktiv ist und nicht überrascht, verbindet nicht.",
      },
      {
        title: "Praktisch und menschlich auf jedem Kanal",
        body: "Das Erlebnis des Verkaufens, des Sich-Informierens, des Supports und der Kommunikation: Wir gestalten jede Interaktion, als fände sie von Angesicht zu Angesicht statt – auf der Website, in einer App, per WhatsApp oder per E-Mail.",
      },
    ],
  },
  slogan: {
    title: "Erlebnisse verbinden",
    body: "Wenn wir in etwas gut sind, dann darin, Erlebnisse zu verbinden – damit sich Ihr Publikum wiedererkennt und Ihre Kommunikation die Menschen erreicht, von denen Sie gehört werden möchten.",
  },
  facts: [
    { label: "Von", value: "Santa Cruz de Teneriffa" },
    { label: "Für", value: "Kunden auf der ganzen Welt" },
    { label: "Sprachen", value: "Español · English · Deutsch" },
    { label: "Fachgebiet", value: "MKT&IT Specialists" },
  ],
  links: { industries: "Branchen, in denen wir arbeiten", cases: "Erfolgsgeschichten" },
  homeCardLink: "Mehr über uns",
};

export const aboutCopy: Record<Locale, AboutCopy> = { es, en, de };
