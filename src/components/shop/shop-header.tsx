"use client";

import Image from "next/image";
import { ChevronDown, Menu, Search, Store, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ASSET_BASE, wooShopUrl } from "@/config/site";
import { type Locale, localeConfig, locales } from "@/i18n/config";
import type { NavItem } from "@/i18n/dictionaries";
import type { Alternates } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { MenuBadge, MobileMenu } from "@/components/layout/mobile-menu";
import { btn } from "./ui";

type ShopHeaderProps = {
  locale: Locale;
  nav: NavItem[];
  /** Shared hamburger menu (see main-menu.ts). */
  menu: NavItem[];
  /** href of the current section in the hamburger menu. */
  menuActiveHref?: string;
  /** href of the nav item to mark as active (green underline). */
  activeHref?: string;
  homeHref: string;
  alternates: Alternates;
  quoteHref: string;
  searchHref: string;
  strings: { switchTo: string; cart: string; shop: string; toggleMenu: string; quote: string; search: string };
  /** Desktop dropdown of the nav item whose href matches: latest articles + glossary. */
  blogMenu: BlogMenu;
  /** Desktop panel of the nav item whose href matches: every service, by category. */
  servicesMenu: ServicesMenu;
};

export type ServicesMenu = {
  href: string;
  /** Each column holds whole categories; the services are their children. */
  columns: NavItem[][];
  all: { label: string; href: string };
  catalog: { label: string; href: string };
};

export type BlogMenu = {
  href: string;
  latestLabel: string;
  allLabel: string;
  glossary: { label: string; href: string };
  posts: { title: string; href: string; category: string; image?: string; minutes: string }[];
};

const circle = "flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink";

/** Desktop nav spacing: longer labels get tighter gaps so the bar fits from 1025px. */
const navGap: Record<Locale, { link: string; underline: string }> = {
  es: { link: "px-[7px]", underline: "after:inset-x-[7px]" },
  en: { link: "px-2.5", underline: "after:inset-x-2.5" },
  de: { link: "px-1.5", underline: "after:inset-x-1.5" },
};

/** "Shop" button: goes straight to the WooCommerce product grid, where orders are paid. Icon only on mobile. */
function ShopLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <a
      href={href}
      aria-label={title}
      title={title}
      className={cn(
        circle,
        "shrink-0 min-[1025px]:w-auto min-[1025px]:gap-1.5 min-[1025px]:border-brand-dark min-[1025px]:px-3.5 min-[1025px]:text-brand-dark min-[1025px]:hover:border-brand-dark min-[1025px]:hover:bg-brand-soft",
      )}
    >
      <Store className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
      <span className="hidden font-figtree text-[15px] font-semibold min-[1025px]:inline">{label}</span>
    </a>
  );
}

/** Blog mega dropdown (desktop hover / keyboard focus): latest articles with thumbnails. */
function BlogDropdown({ menu }: { menu: BlogMenu }) {
  return (
    <div className="w-[640px] rounded-2xl border border-line bg-white p-5 shadow-lg">
      <p className="font-figtree text-xs font-bold uppercase tracking-[0.12em] text-brand-dark">{menu.latestLabel}</p>
      <ul className="mt-3 grid grid-cols-3 gap-3">
        {menu.posts.map((post) => (
          <li key={post.href}>
            <a href={post.href} className="group/post block rounded-xl p-1.5 transition-colors hover:bg-surface">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-lg bg-[radial-gradient(circle_at_30%_20%,#a6d46a_0%,var(--brand)_45%,var(--brand-dark)_100%)]">
                {post.image && <Image src={post.image} alt="" fill sizes="190px" className="object-cover transition-transform duration-300 group-hover/post:scale-[1.04]" />}
              </span>
              <span className="mt-2 block font-figtree text-[11px] font-bold uppercase tracking-[0.1em] text-brand-dark">{post.category}</span>
              <span className="mt-1 line-clamp-3 block font-poppins text-sm font-semibold leading-snug text-ink group-hover/post:text-brand-dark">{post.title}</span>
              <span className="mt-1 block font-figtree text-xs text-muted">{post.minutes}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4 font-figtree text-sm font-semibold">
        <a href={menu.href} className="text-brand-dark hover:text-ink">{menu.allLabel} →</a>
        <a href={menu.glossary.href} className="text-ink hover:text-brand-dark">{menu.glossary.label} →</a>
      </div>
    </div>
  );
}

/** Services panel (desktop hover / keyboard focus), as wide as the header. */
function ServicesPanel({ menu }: { menu: ServicesMenu }) {
  return (
    <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-line bg-white p-5 shadow-lg">
      <div className="grid grid-cols-4 gap-x-5">
        {menu.columns.map((column) => (
          <div key={column[0].href} className="space-y-4">
            {column.map((category) => (
              <div key={category.href}>
                <a href={category.href} className="block px-2.5 font-poppins text-[15px] font-semibold text-brand-dark hover:text-ink">{category.label}</a>
                <ul className="mt-1">
                  {category.children?.map((service) => (
                    <li key={service.href}>
                      <a href={service.href} className="block rounded-lg px-2.5 py-1.5 font-figtree text-[14px] leading-snug text-ink hover:bg-brand-soft hover:text-brand-dark">
                        {service.label}
                        {service.badge && " "}
                        {service.badge && <MenuBadge label={service.badge} />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line px-2.5 pt-4 font-figtree text-sm font-semibold">
        <a href={menu.all.href} className="text-brand-dark hover:text-ink">{menu.all.label} →</a>
        <a href={menu.catalog.href} className="text-ink hover:text-brand-dark">{menu.catalog.label} →</a>
      </div>
    </div>
  );
}

export function ShopHeader({ locale, nav, menu, menuActiveHref, activeHref, homeHref, alternates, quoteHref, searchHref, strings, blogMenu, servicesMenu }: ShopHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const current = localeConfig[locale];
  const others = locales.filter((l) => l !== locale);

  // Close the language dropdown on outside click / Escape.
  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-lang-menu]")) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLangOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  const langMenu = (
    <div data-lang-menu className="relative">
      <button
        type="button"
        aria-expanded={langOpen}
        aria-haspopup="true"
        aria-label={`${strings.switchTo}…`}
        onClick={() => {
          setLangOpen((o) => !o);
          setMenuOpen(false);
        }}
        className={cn(
          "flex items-center gap-1.5 font-figtree text-sm font-semibold uppercase text-ink",
          "size-10 justify-center rounded-full border border-line bg-white min-[1025px]:size-auto min-[1025px]:h-10 min-[1025px]:border-0 min-[1025px]:bg-transparent min-[1025px]:px-2",
        )}
      >
        <Image src={`${ASSET_BASE}/${current.flag}`} alt="" width={18} height={12} />
        <span className="hidden min-[1025px]:inline">{locale}</span>
        <ChevronDown className={cn("hidden size-3.5 text-brand-dark transition-transform min-[1025px]:block", langOpen && "rotate-180")} />
      </button>
      {langOpen && (
        <ul className="absolute right-0 top-full z-50 mt-2 w-[180px] overflow-hidden rounded-2xl border border-line bg-white py-1 shadow-lg">
          {others.map((l) => (
            <li key={l}>
              <a
                href={alternates[l]}
                hrefLang={l}
                lang={l}
                onClick={() => setLangOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 font-figtree text-[15px] text-ink hover:bg-surface"
              >
                <Image src={`${ASSET_BASE}/${localeConfig[l].flag}`} alt="" width={18} height={12} />
                {localeConfig[l].nativeName}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 w-full max-w-[1200px] items-center gap-4 px-4 min-[1025px]:h-20 min-[1025px]:px-6">
        <a href={homeHref} className="shrink-0" aria-label="Retuerto Graphic Design">
          <Image
            src={`${ASSET_BASE}/logo.png`}
            alt="Retuerto Graphic Design"
            width={310}
            height={98}
            priority
            className="h-auto w-[104px] min-[360px]:w-[118px] min-[1025px]:w-[150px]"
          />
        </a>

        {/* Desktop */}
        <nav className="ml-auto hidden h-full items-center min-[1025px]:flex" aria-label="Main">
          {nav.map((item) => {
            const active = item.href === activeHref;
            const link = cn(
              "relative flex h-full items-center gap-1 whitespace-nowrap font-figtree text-[15px] font-medium transition-colors",
              navGap[locale].link,
              active ? cn("text-brand-dark after:absolute after:bottom-0 after:h-[3px] after:rounded-full after:bg-brand", navGap[locale].underline) : "text-ink hover:text-brand-dark",
            );
            if (item.href === servicesMenu.href) {
              return (
                <div key={item.label} className="group h-full">
                  <a href={item.href} className={link} aria-haspopup="true" aria-current={active ? "page" : undefined}>
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
                  </a>
                  <div className="invisible absolute inset-x-6 top-full z-50 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ServicesPanel menu={servicesMenu} />
                  </div>
                </div>
              );
            }
            if (item.href === blogMenu.href) {
              return (
                <div key={item.label} className="group relative h-full">
                  <a href={item.href} className={link} aria-haspopup="true" aria-current={active ? "page" : undefined}>
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
                  </a>
                  <div className="invisible absolute right-[-200px] top-full z-50 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <BlogDropdown menu={blogMenu} />
                  </div>
                </div>
              );
            }
            if (!item.children?.length) {
              return (
                <a key={item.label} href={item.href} className={link} aria-current={active ? "page" : undefined}>
                  {item.label}
                </a>
              );
            }
            return (
              <div key={item.label} className="group relative h-full">
                <a href={item.href} className={link} aria-haspopup="true" aria-current={active ? "page" : undefined}>
                  {item.label}
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
                </a>
                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-[300px] rounded-2xl border border-line bg-white p-2 shadow-lg">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <a href={child.href} className="block rounded-xl px-4 py-2.5 font-figtree text-[15px] text-ink hover:bg-brand-soft hover:text-brand-dark">
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="hidden shrink-0 items-center gap-2 min-[1025px]:flex">
          {langMenu}
          <ShopLink href={wooShopUrl(locale)} label={strings.shop} title={strings.cart} />
          <a href={quoteHref} className={cn(btn.primary, "h-11 whitespace-nowrap px-4 max-[1199px]:hidden")}>
            {strings.quote}
          </a>
        </div>

        {/* Mobile */}
        <div className="ml-auto flex items-center gap-1.5 min-[1025px]:hidden">
          <a href={searchHref} aria-label={strings.search} className={circle}>
            <Search className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </a>
          {langMenu}
          <ShopLink href={wooShopUrl(locale)} label={strings.shop} title={strings.cart} />
          <button
            type="button"
            aria-label={strings.toggleMenu}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((o) => !o);
              setLangOpen(false);
            }}
            className="flex size-10 items-center justify-center rounded-full bg-ink text-white"
          >
            {menuOpen ? <X className="size-[18px]" aria-hidden="true" /> : <Menu className="size-[18px]" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <MobileMenu items={menu} activeHref={menuActiveHref} quote={{ href: quoteHref, label: strings.quote }} onNavigate={() => setMenuOpen(false)} />
      )}
    </header>
  );
}
