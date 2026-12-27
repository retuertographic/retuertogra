"use client";

import { useEffect, useSyncExternalStore } from "react";
import { trackEvent } from "@/analytics/gtm";
import { LAST_WHATSAPP_KEY, PENDING_SUBMIT_KEY } from "@/thanks/routes";
import { btn, WhatsAppIcon } from "@/components/shop/ui";
import { cn } from "@/lib/utils";

const noop = () => () => {};

function lastWhatsapp(): string | null {
  try {
    const last = sessionStorage.getItem(LAST_WHATSAPP_KEY);
    return last?.startsWith("https://wa.me/") ? last : null;
  } catch {
    return null; // storage blocked
  }
}

/** Sends whatsapp_form_submit once per form submission (the form leaves a flag). */
export function ReportSubmit() {
  useEffect(() => {
    try {
      const form = sessionStorage.getItem(PENDING_SUBMIT_KEY);
      if (!form) return;
      sessionStorage.removeItem(PENDING_SUBMIT_KEY);
      trackEvent("whatsapp_form_submit", { form });
    } catch {
      // storage blocked: nothing to report
    }
  }, []);
  return null;
}

/** Reopens the last pre-filled WhatsApp message (kept in sessionStorage), or a plain chat. */
export function ReopenWhatsapp({ label, fallbackHref }: { label: string; fallbackHref: string }) {
  const href = useSyncExternalStore(noop, lastWhatsapp, () => null) ?? fallbackHref;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-wa-reopen className={cn(btn.primary, "gap-2")}>
      <WhatsAppIcon className="size-5" />
      {label}
    </a>
  );
}
