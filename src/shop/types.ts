export const categoryIds = [
  "automation",
  "apps",
  "web",
  "geo",
  "pos",
  "marketing",
  "design",
  "maintenance",
] as const;
export type CategoryId = (typeof categoryIds)[number];

export const productIds = [
  "chat-crm",
  "invoice-automation",
  "whatsapp-chatbot",
  "voice-agent",
  "system-integrations",
  "bodyshop-app",
  "citizen-incidents",
  "oidococina",
  "custom-apps",
  "dtf-builder",
  "custom-website",
  "viewer-3d",
  "video-guide",
  "canarygps",
  "menu-pos-sync",
  "social-content",
  "video-production",
  "ad-campaigns",
  "email-marketing",
  "seo-geo-llmo",
  "product-customiser",
  "brand-identity",
  "web-maintenance",
  "data-protection",
] as const;
export type ProductId = (typeof productIds)[number];

export type BillingPeriod = "month" | "year";

/** Prices in euros. Copy for each tier/line lives in the product's locale file. */
export type Price =
  | { kind: "from"; amount: number; period?: BillingPeriod }
  | { kind: "tiers"; tiers: { amount: number; period?: BillingPeriod }[] }
  | { kind: "quote" };

export type PrimaryCta = "buy" | "quote" | "meeting" | "availability";

export type ModelFormat = "glb" | "usdz" | "obj" | "stl";

export type Product = {
  id: ProductId;
  category: CategoryId;
  price: Price;
  primaryCta: PrimaryCta;
  /** WooCommerce products where the purchase happens (slug of /product/<slug>/). */
  woo?: { slug: string; amount: number; period?: BillingPeriod }[];
  image?: string;
  /** GLB file under public/…/models: shows a 3D / AR viewer instead of the photo. */
  model?: string;
  /** Working tool shown on the product page, under the title. */
  demo?: "dtf" | "customiser";
  /** Files offered in "Download 3D model" below the viewer; leave it out to hide the button. */
  modelDownloads?: { format: ModelFormat; url: string }[];
  /** Icon for the image placeholder when there is no photo (defaults to the category icon). */
  icon?: "mail" | "trending";
  /** Shown on the shop home and in the main-site catalog. */
  featured?: boolean;
};

export const solutionGroupIds = ["automation", "apps", "web-geo", "marketing-design"] as const;
export type SolutionGroupId = (typeof solutionGroupIds)[number];

export const menuGroupIds = ["web", "apps", "automation", "marketing"] as const;
export type MenuGroupId = (typeof menuGroupIds)[number];

export type Category = {
  id: CategoryId;
  icon: "bot" | "smartphone" | "code" | "map" | "qr" | "megaphone" | "palette" | "wrench";
  image?: string;
  /** Published cases shown on the category page (needs `landing` copy). */
  cases?: string[];
};

// ---- Copy (one object per locale in src/shop/i18n) ----

export type CategoryCopy = {
  slug: string;
  name: string;
  /** Short label for cards, menus and the footer. */
  shortName: string;
  /** Filter chip label. */
  chip: string;
  /** One short line for the compact category cards. */
  shortSummary: string;
  /** One sentence for cards and meta descriptions. */
  summary: string;
  /** Commercial description shown on the category page. */
  description: string;
  services: string[];
  /** Extra blocks for a category that is also the landing page of a search (web design). */
  landing?: CategoryLanding;
};

export type CategoryLanding = {
  /** Page h1 (the category name is used in menus and breadcrumbs). */
  title: string;
  metaDescription: string;
  kinds: { title: string; items: { title: string; body: string }[] };
  process: { title: string; intro: string; items: { title: string; body: string }[] };
  cases: { title: string; intro: string };
};

export type ProductCopy = {
  slug: string;
  name: string;
  /** Short name for lists (solutions, hero price cards). Defaults to `name`. */
  shortName?: string;
  summary: string;
  problem: string;
  features: string[];
  audience: string;
  /** Labels for each price tier (Price.kind === "tiers") or Woo plan, in order. */
  priceLabels?: string[];
  /** Extra pricing/scope notes (what affects the price, what is excluded…). */
  notes?: string[];
};

export type ShopUi = {
  shopName: string;
  /** First breadcrumb of the catalogue page: the shop. */
  breadcrumbShop: string;
  services: string;
  products: string;
  projects: string;
  about: string;
  contact: string;
  home: string;
  cta: {
    buy: string;
    quote: string;
    meeting: string;
    details: string;
    /** Jumps to the working tool or 3D model of the page. */
    demo: string;
    availability: string;
    whatsapp: string;
    inquiry: string;
    woo: string;
  };
  price: {
    label: string;
    from: string;
    quote: string;
    quoteNote: string;
    perMonth: string;
    perYear: string;
    wooNote: string;
    /** Shown under every price: catalogue prices include taxes. */
    taxNote: string;
  };
  sections: {
    problem: string;
    features: string;
    audience: string;
    notes: string;
    servicesIncluded: string;
    solutions: string;
    otherCategories: string;
    relatedProducts: string;
  };
  form: {
    /** Before the service name in the quote pop-up. */
    service: string;
    title: string;
    intro: string;
    fallback: string;
    email: string;
    whatsapp: string;
    phone: string;
  };
  /** Short "Request a quote" label for the header and mobile bar. */
  quoteShort: string;
  /** Location shown in the hero eyebrow. */
  location: string;
  trust: { long: string; short: string }[];
  search: { placeholder: string; label: string; open: string; all: string; noResults: string; results: string; result: string };
  badges: { subscription: string; custom: string };
  viewServices: string;
  viewAllServices: string;
  viewCatalog: string;
  /** Services panel of the main menu. */
  menu: { groups: Record<MenuGroupId, string>; tryIt: string };
  featuredEyebrow: string;
  ctaEyebrow: string;
  steps: { title: string; items: { title: string; body: string }[] };
  solutionGroups: Record<SolutionGroupId, string>;
  /** Prefilled WhatsApp text. */
  whatsappMessage: string;
  /** Prefilled WhatsApp text on a product page; "{product}" is replaced. */
  whatsappProductMessage: string;
  floatingWhatsapp: string;
};

/** Filters and sorting of the full catalogue. */
export type CatalogBrowserCopy = {
  search: string;
  placeholder: string;
  type: string;
  types: { services: string; features: string; all: string };
  category: string;
  sector: string;
  price: string;
  prices: { all: string; priced: string; quote: string };
  sort: string;
  sorts: { recommended: string; name: string; buy: string };
  any: string;
  anySector: string;
  tryable: string;
  results: string;
  result: string;
  none: string;
  clear: string;
  featureBadge: string;
};

export type ShopPageCopy = {
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    /** Hero title, split so the second part can be highlighted. */
    titleLead: string;
    titleAccent: string;
    intro: string;
    /** Why · What · Who block under the hero (positioning: personalisation). */
    experience: { eyebrow: string; title: string; intro: string; items: { title: string; body: string }[]; link: string };
    pillars: { eyebrow: string; title: string; items: { label: string; title: string; body: string }[] };
    categoriesTitle: string;
    categoriesIntro: string;
    featuredTitle: string;
    featuredIntro: string;
    customTitle: string;
    customHeading: string;
    customNote: string;
    ctaTitle: string;
    ctaBody: string;
  };
  products: {
    slug: string;
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    browser: CatalogBrowserCopy;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    meetingTitle: string;
    meetingBody: string;
  };
};

export type ShopCopy = {
  ui: ShopUi;
  pages: ShopPageCopy;
  categories: Record<CategoryId, CategoryCopy>;
  products: Record<ProductId, ProductCopy>;
};
