import Image from "next/image";
import { FacebookIcon, GoogleIcon, InstagramIcon, LinkedInIcon, XTwitterIcon } from "@/components/layout/icons";
import { ASSET_BASE, BUSINESS, GOOGLE_BUSINESS_URL, SOCIAL_LINKS, mapAddress } from "@/config/site";
import { type Locale, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { type Alternates, siteHref } from "@/i18n/routing";
import { blogHref, blogUi, glossaryHref } from "@/blog/registry";
import { aboutCopy } from "@/about/copy";
import { aboutHref } from "@/about/routes";
import { casesCopy } from "@/cases/i18n";
import { casesHref } from "@/cases/routes";
import { industriesCopy } from "@/industries/i18n";
import { industriesHref } from "@/industries/routes";
import { cn } from "@/lib/utils";
import { categories } from "@/shop/catalog";
import { shopCopy } from "@/shop/i18n";
import { shopRouteHref } from "@/shop/routes";
import { storesCopy } from "@/stores/copy";
import { ManageConsentLink } from "@/components/layout/cookie-consent";
import { consentCopy } from "@/consent/copy";
import { Container } from "./ui";

const socialIcons = { facebook: FacebookIcon, instagram: InstagramIcon, x: XTwitterIcon, linkedin: LinkedInIcon, google: GoogleIcon };
const socialLabels = { facebook: "Facebook", instagram: "Instagram", x: "X", linkedin: "LinkedIn", google: "Google Business Profile" };
const reviewsLabel: Record<Locale, string> = { es: "Opiniones en Google", en: "Reviews on Google", de: "Bewertungen auf Google" };
const heading = "font-poppins text-base font-semibold text-ink";
const link = "font-figtree text-[15px] leading-6 text-muted transition-colors hover:text-brand-dark";

/** Shop footer (spec #13): --surface background, 4 columns, no empty payment icons. */
export function ShopFooter({ locale, alternates }: { locale: Locale; alternates: Alternates }) {
  const { footer } = dictionaries[locale];
  const { ui, categories: categoryCopy } = shopCopy[locale];
  const socials = SOCIAL_LINKS.filter((s) => s.url);

  return (
    <footer className="bg-surface pb-[88px] min-[1025px]:pb-0">
      <Container className="grid gap-10 py-14 min-[640px]:grid-cols-2 min-[1025px]:grid-cols-[1.4fr_1fr_1fr_1.2fr] min-[1025px]:gap-12 min-[1025px]:py-20">
        <div>
          <a href={siteHref(locale)} aria-label="Retuerto Graphic Design">
            <Image src={`${ASSET_BASE}/logo.png`} alt="Retuerto Graphic Design" width={310} height={98} className="h-auto w-[150px]" />
          </a>
          <p className="mt-5 font-poppins text-[17px] font-semibold text-brand-dark">{footer.slogan}</p>
          <p className={cn(link, "mt-2 max-w-[320px] hover:text-muted")}>{footer.about}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2.5">
              {socials.map(({ network, url }) => {
                const Icon = socialIcons[network];
                return (
                  <li key={network}>
                    <a
                      href={url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[network]}
                      className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand-dark"
                    >
                      <Icon className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
          <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className={cn(link, "mt-4 inline-flex items-center gap-2 font-semibold text-ink")}>
            <GoogleIcon className="size-3.5" />
            {reviewsLabel[locale]}
          </a>
        </div>

        <div>
          <h2 className={heading}>{ui.services}</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={shopRouteHref(locale, { type: "stores" })} className={link}>{storesCopy[locale].name}</a>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <a href={shopRouteHref(locale, { type: "category", id: c.id })} className={link}>
                  {categoryCopy[c.id].shortName}
                </a>
              </li>
            ))}
            <li>
              <a href={shopRouteHref(locale, { type: "products" })} className={cn(link, "font-semibold text-brand-dark")}>{ui.viewCatalog}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={heading}>{footer.information}</h2>
          <ul className="mt-4 space-y-2">
            {[
              { label: aboutCopy[locale].nav, href: aboutHref(locale) },
              { label: industriesCopy[locale].ui.nav, href: industriesHref(locale) },
              { label: casesCopy[locale].ui.nav, href: casesHref(locale) },
              { label: blogUi[locale].blog, href: blogHref(locale) },
              { label: blogUi[locale].glossary.name, href: glossaryHref(locale) },
              ...footer.infoLinks,
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <ManageConsentLink label={consentCopy(locale).manage} className={cn(link, "text-left")} />
            </li>
          </ul>
        </div>

        <div>
          <h2 className={heading}>{ui.contact}</h2>
          <ul className="mt-4 space-y-2">
            <li className={cn(link, "hover:text-muted")}>{mapAddress}</li>
            <li>
              <a href={`tel:${BUSINESS.phoneEs}`} className={link}>{footer.esPhone}</a>
            </li>
            <li>
              <a href={`tel:${BUSINESS.phoneDe}`} className={link}>{footer.dePhone}</a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className={link}>{footer.email}</a>
            </li>
            <li className={cn(link, "hover:text-muted")}>{footer.hours}</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 min-[640px]:flex-row">
          <p className="font-figtree text-sm text-muted">{footer.copyright}</p>
          <ul className="flex items-center gap-2 font-figtree text-sm font-semibold uppercase">
            {locales.map((l, i) => (
              <li key={l} className="flex items-center gap-2">
                {i > 0 && <span className="text-line" aria-hidden="true">·</span>}
                {l === locale ? (
                  <span className="text-brand-dark" aria-current="page">{l}</span>
                ) : (
                  <a href={alternates[l]} hrefLang={l} lang={l} className="text-muted hover:text-ink">{l}</a>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
