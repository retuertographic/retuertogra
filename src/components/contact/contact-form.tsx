"use client";

import type { Locale } from "@/i18n/config";
import { composeMessage, contactCopy } from "@/contact/copy";
import { whatsappHref } from "@/components/shop/links";
import { ContactFields, openWhatsapp } from "./contact-fields";

/** Contact / quote form: the request is sent as a pre-filled WhatsApp message. */
export function ContactForm({ locale, intro, idPrefix = "contact" }: { locale: Locale; intro?: string; idPrefix?: string }) {
  const c = contactCopy(locale);
  return (
    <ContactFields
      locale={locale}
      copy={c.fields}
      idPrefix={idPrefix}
      onWhatsapp={(d) =>
        openWhatsapp(
          whatsappHref(
            composeMessage(
              c.waContactTitle,
              [
                [c.fields.name, d.name],
                [c.fields.phone, d.phone],
                [c.fields.email, d.email],
                [c.fields.message, d.message],
              ],
              intro,
            ),
          ),
          { locale, form: idPrefix },
        )
      }
    />
  );
}
