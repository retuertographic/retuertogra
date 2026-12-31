import { SITE_ORIGIN } from "@/config/site";
import { contactCopy } from "@/contact/copy";
import type { Locale } from "@/i18n/config";
import { Container } from "@/components/shop/ui";
import { ShareButtons } from "./share-buttons";

type Props = { locale: Locale; path: string; title: string };

/** Compact row of share buttons, for the head of articles, services, cases and sectors. */
export function PageShare({ locale, path, title, className, hideLabel }: Props & { className?: string; hideLabel?: boolean }) {
  return (
    <div className={className}>
      <ShareButtons compact hideLabel={hideLabel} url={`${SITE_ORIGIN}${path}`} title={title} copy={contactCopy(locale).block} />
    </div>
  );
}

/** Closing strip above the footer, on every page without a ContactShareBlock. */
export function ShareStrip({ locale, path, title }: Props) {
  const c = contactCopy(locale).block;
  return (
    <section aria-label={c.sharePage} className="border-t border-line bg-white py-6">
      <Container className="flex flex-col items-center justify-center gap-3 min-[640px]:flex-row min-[640px]:gap-5">
        <p className="font-poppins text-[17px] font-semibold text-ink">{c.sharePage}</p>
        <PageShare locale={locale} path={path} title={title} hideLabel />
      </Container>
    </section>
  );
}
