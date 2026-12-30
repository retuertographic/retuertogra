import { ASSET_BASE } from "@/config/site";
import type { Category, CategoryId, MenuGroupId, Product, ProductId, SolutionGroupId } from "./types";

// Locale-independent catalog: order, prices, WooCommerce links. Every category
// and product has its own stock photo (see `stock`).
// To add a product: add its id to productIds (types.ts), an entry here and its
// copy in every src/shop/i18n/<locale>.ts file (TypeScript lists what's missing).

/** Stock photo (Magnific/Freepik) stored under public/.../images/stock/<kind>/<id>.webp. */
const stock = (kind: "categories" | "products", id: string) => `${ASSET_BASE}/stock/${kind}/${id}.webp`;

/** 3D model stored under public/…/models/<file>. */
const model3d = (file: string) => `${ASSET_BASE.replace(/images$/, "models")}/${file}`;

const categoryList: Omit<Category, "image">[] = [
  { id: "automation", icon: "bot" },
  { id: "apps", icon: "smartphone" },
  { id: "web", icon: "code", cases: ["el-capricho", "bombay-babu", "el-puertito"] },
  { id: "geo", icon: "map" },
  { id: "pos", icon: "qr" },
  { id: "marketing", icon: "megaphone" },
  { id: "design", icon: "palette" },
  { id: "maintenance", icon: "wrench" },
];

export const categories: Category[] = categoryList.map((c) => ({ ...c, image: stock("categories", c.id) }));

const productList: Omit<Product, "image">[] = [
  // Automation & AI
  { id: "whatsapp-chatbot", category: "automation", price: { kind: "from", amount: 40, period: "month" }, primaryCta: "buy", featured: true },
  { id: "chat-crm", category: "automation", price: { kind: "from", amount: 40, period: "month" }, primaryCta: "buy" },
  { id: "voice-agent", category: "automation", price: { kind: "quote" }, primaryCta: "quote", featured: true },
  { id: "invoice-automation", category: "automation", price: { kind: "quote" }, primaryCta: "quote" },
  { id: "system-integrations", category: "automation", price: { kind: "quote" }, primaryCta: "meeting" },
  // Web & mobile apps
  { id: "bodyshop-app", category: "apps", price: { kind: "quote" }, primaryCta: "meeting" },
  { id: "citizen-incidents", category: "apps", price: { kind: "quote" }, primaryCta: "meeting" },
  { id: "oidococina", category: "apps", price: { kind: "quote" }, primaryCta: "quote" },
  { id: "dtf-builder", category: "apps", price: { kind: "quote" }, primaryCta: "quote", demo: "dtf" },
  { id: "custom-apps", category: "apps", price: { kind: "quote" }, primaryCta: "meeting" },
  // Web development
  { id: "custom-website", category: "web", price: { kind: "quote" }, primaryCta: "quote" },
  {
    id: "viewer-3d",
    category: "web",
    price: { kind: "quote" },
    primaryCta: "quote",
    model: model3d("rollup-rgd.glb"),
    modelDownloads: [
      { format: "glb", url: model3d("rollup-rgd.glb") },
      { format: "usdz", url: model3d("rollup-rgd.usdz") },
      { format: "obj", url: model3d("rollup-rgd-obj.zip") },
      { format: "stl", url: model3d("rollup-rgd.stl") },
    ],
  },
  { id: "product-customiser", category: "web", price: { kind: "quote" }, primaryCta: "quote", demo: "customiser" },
  // Geolocation & tourism
  { id: "video-guide", category: "geo", price: { kind: "quote" }, primaryCta: "meeting" },
  { id: "canarygps", category: "geo", price: { kind: "quote" }, primaryCta: "quote" },
  // POS integrations
  { id: "menu-pos-sync", category: "pos", price: { kind: "quote" }, primaryCta: "quote" },
  // Marketing, social media & video
  {
    id: "email-marketing",
    category: "marketing",
    price: { kind: "from", amount: 16.9, period: "month" },
    primaryCta: "buy",
    woo: [
      { slug: "email-marketing-tool-basic", amount: 16.9, period: "month" },
      { slug: "email-marketing-tool-medium", amount: 25.9, period: "month" },
    ],
    icon: "mail",
    featured: true,
  },
  { id: "seo-geo-llmo", category: "marketing", price: { kind: "quote" }, primaryCta: "quote", icon: "trending", featured: true },
  { id: "social-content", category: "marketing", price: { kind: "quote" }, primaryCta: "quote" },
  { id: "video-production", category: "marketing", price: { kind: "quote" }, primaryCta: "availability" },
  { id: "ad-campaigns", category: "marketing", price: { kind: "quote" }, primaryCta: "quote" },
  // Graphic design
  { id: "brand-identity", category: "design", price: { kind: "quote" }, primaryCta: "quote" },
  // Maintenance & support
  { id: "web-maintenance", category: "maintenance", price: { kind: "from", amount: 99, period: "month" }, primaryCta: "buy", featured: true },
  {
    id: "data-protection",
    category: "maintenance",
    price: { kind: "tiers", tiers: [{ amount: 180 }, { amount: 150, period: "year" }] },
    primaryCta: "buy",
    featured: true,
  },
];

/** Custom solutions on the shop home, grouped in four blocks. */
export const products: Product[] = productList.map((p) => ({ ...p, image: stock("products", p.id) }));

export const solutionGroups: { id: SolutionGroupId; icon: Category["icon"]; products: ProductId[] }[] = [
  { id: "automation", icon: "bot", products: ["chat-crm", "voice-agent", "invoice-automation", "system-integrations", "menu-pos-sync"] },
  { id: "apps", icon: "smartphone", products: ["bodyshop-app", "citizen-incidents", "oidococina", "dtf-builder", "custom-apps"] },
  { id: "web-geo", icon: "code", products: ["custom-website", "viewer-3d", "product-customiser", "video-guide", "canarygps"] },
  { id: "marketing-design", icon: "megaphone", products: ["seo-geo-llmo", "social-content", "video-production", "ad-campaigns", "brand-identity"] },
];

/** "Subscription" badge for monthly plans, "Custom" for quote-based services. */
export function productBadge(p: Product): "subscription" | "custom" | null {
  if (p.price.kind === "quote") return "custom";
  if (p.price.kind === "from" && p.price.period === "month") return "subscription";
  return null;
}

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
export const getProduct = (id: ProductId) => products.find((p) => p.id === id)!;
export const productsInCategory = (id: CategoryId) => products.filter((p) => p.category === id);
export const hasFixedPrice = (p: Product) => p.price.kind !== "quote";

/** The product page has something to try: a working tool or a 3D model. */
export const isTryable = (p: Product) => Boolean(p.demo || p.model);

/** Menu blocks: every category appears once, two per column on desktop. */
export const menuGroups: { id: MenuGroupId; categories: CategoryId[] }[] = [
  { id: "web", categories: ["web", "maintenance"] },
  { id: "apps", categories: ["apps", "geo"] },
  { id: "automation", categories: ["automation", "pos"] },
  { id: "marketing", categories: ["marketing", "design"] },
];
