import { GlossaryPopover } from "@/components/blog/glossary-popover";
import { quoteHref, whatsappHref } from "@/components/shop/links";
import { JsonLd } from "@/components/shop/json-ld";
import { MobileCtaBar } from "@/components/shop/mobile-cta-bar";
import { siteGraphJsonLd } from "@/components/shop/structured-data";
import { ShopFooter } from "@/components/shop/shop-footer";
import { ShopHeader } from "@/components/shop/shop-header";
import { blogUi } from "@/blog/registry";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { type Alternates, siteHref } from "@/i18n/routing";
import { shopCopy } from "@/shop/i18n";
import { shopRouteHref } from "@/shop/routes";
import { storesCopy } from "@/stores/copy";
import { BookingDialog } from "@/components/contact/booking-dialog";
import { ShareStrip } from "@/components/contact/page-share";
import { QuoteDialog } from "@/components/contact/quote-dialog";
import { consentCopy } from "@/consent/copy";
import { CookieConsent } from "./cookie-consent";
import { BackToTop } from "./back-to-top";
import { LiveChat } from "./live-chat";
import { blogMenu, mainMenu, servicesMenu, siteNav } from "./main-menu";

const backToTopLabel: Record<Locale, string> = { es: "Volver arriba", en: "Back to top", de: "Nach oben" };

/**
 * Page frame shared by every page: header (desktop nav + hamburger menu),
 * footer, mobile CTA bar, glossary popover, CRM live chat, cookie notice and
 * the "book a meeting" pop-up.
 * Change it once here.
 */
export function PageShell({
  locale,
  alternates,
  activeHref,
  whatsappText,
  service,
  shareTitle,
  children,
}: {
  locale: Locale;
  /** URL of the current page in every locale. */
  alternates: Alternates;
  /** href of the highlighted nav item. */
  activeHref?: string;
  whatsappText?: string;
  /** Name of the page's service, shown in the quote pop-up. */
  service?: string;
  /** Shows the "Share this page" strip above the footer, with this title. */
  shareTitle?: string;
  children: React.ReactNode;
}) {
  const dict = dictionaries[locale];
  const { ui } = shopCopy[locale];
  return (
    <div className="shop-ui flex min-h-full flex-1 flex-col">
      <ShopHeader
        locale={locale}
        nav={siteNav(locale)}
        menu={mainMenu(locale)}
        menuActiveHref={activeHref}
        activeHref={activeHref}
        homeHref={siteHref(locale)}
        alternates={alternates}
        quoteHref={quoteHref(locale)}
        // The home page has its own search box (same layout as the shop home).
        searchHref={activeHref === siteHref(locale) ? `${siteHref(locale)}#buscar` : shopRouteHref(locale, { type: "home" }, "#buscar")}
        strings={{ ...dict.header, shop: dict.footer.shop.label, quote: ui.quoteShort, search: ui.search.open }}
        blogMenu={blogMenu(locale)}
        servicesMenu={servicesMenu(locale)}
      />
      <main className="flex-1 overflow-x-clip">{children}</main>
      {shareTitle && <ShareStrip locale={locale} path={alternates[locale]} title={shareTitle} />}
      <ShopFooter locale={locale} alternates={alternates} />
      <MobileCtaBar quoteHref={quoteHref(locale)} quoteLabel={ui.quoteShort} whatsappHref={whatsappHref(whatsappText ?? ui.whatsappMessage)} />
      <GlossaryPopover labels={{ see: blogUi[locale].glossary.seeInGlossary, close: blogUi[locale].glossary.close }} />
      <LiveChat />
      <BackToTop label={backToTopLabel[locale]} />
      <CookieConsent copy={consentCopy(locale)} />
      <BookingDialog locale={locale} />
      <QuoteDialog locale={locale} ui={ui} whatsappText={whatsappText ?? ui.whatsappMessage} chosenLabel={storesCopy[locale].chosen} service={service} />
      <JsonLd data={siteGraphJsonLd(locale)} />
    </div>
  );
}
