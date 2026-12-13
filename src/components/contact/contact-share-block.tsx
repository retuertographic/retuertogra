import { SITE_ORIGIN } from "@/config/site";
import { contactCopy } from "@/contact/copy";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { Container, text } from "@/components/shop/ui";
import { ContactForm } from "./contact-form";
import { ShareButtons } from "./share-buttons";

/**
 * Closing block of every article, case study and sector page (partial: change
 * it here and it changes everywhere): the WhatsApp contact form plus the share
 * buttons for the current page.
 */
export function ContactShareBlock({ locale, path, title, intro }: { locale: Locale; path: string; title: string; intro?: string }) {
  const c = contactCopy(locale).block;
  const url = path.startsWith("http") ? path : `${SITE_ORIGIN}${path}`;
  return (
    <section id="contacto" className="scroll-mt-24 py-10 min-[1025px]:py-20">
      <Container>
        <div className="grid gap-8 rounded-[28px] border border-line bg-surface p-5 min-[1025px]:grid-cols-[1fr_1.3fr] min-[1025px]:gap-14 min-[1025px]:p-12">
          <div>
            <h2 className={cn(text.h2, "min-[1025px]:text-[34px]")}>{c.title}</h2>
            <p className={cn(text.body, "mt-3")}>{c.intro}</p>
            <div className="mt-8">
              <ShareButtons url={url} title={title} copy={c} />
            </div>
          </div>
          <div className="rounded-[20px] bg-white p-5 min-[1025px]:p-7">
            <ContactForm locale={locale} intro={intro ?? title} />
          </div>
        </div>
      </Container>
    </section>
  );
}
