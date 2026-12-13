"use client";

import { useEffect, useRef, useState } from "react";
import { CRM_ORIGIN, crmFormIds } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { ShopUi } from "@/shop/types";
import { ContactForm } from "@/components/contact/contact-form";

/**
 * CRM form (crmapi.retuertographicdesign.com), same contract as the one used on
 * retuertoyasociados.com: an iframe per locale whose height follows the
 * `{ height }` message the form posts. Without a form id it shows our own form,
 * which sends the request by WhatsApp.
 */
export function CrmForm({ locale, ui, whatsappText, idPrefix }: { locale: Locale; ui: ShopUi; whatsappText: string; idPrefix?: string }) {
  const formId = crmFormIds[locale];
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(680);

  useEffect(() => {
    if (!formId) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== CRM_ORIGIN || event.source !== frame.current?.contentWindow) return;
      if (typeof event.data?.height === "number") setHeight(Math.ceil(event.data.height));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [formId]);

  if (formId) {
    return (
      <iframe
        ref={frame}
        src={`${CRM_ORIGIN}/form/${formId}`}
        title={ui.form.iframeTitle}
        loading="lazy"
        scrolling="no"
        onLoad={() => frame.current?.contentWindow?.postMessage({ tipo: "pedir-alto" }, CRM_ORIGIN)}
        style={{ height }}
        className="w-full border-0"
      />
    );
  }

  // No CRM form yet: our own form, sent as a WhatsApp message.
  return <ContactForm locale={locale} intro={whatsappText} idPrefix={idPrefix} />;
}
