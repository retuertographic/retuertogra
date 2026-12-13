import { BOOKING_URL, BUSINESS } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { shopRouteHref } from "@/shop/routes";

export function whatsappHref(text: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Contact page anchor with the quote form (used by "Request a quote"). */
export function quoteHref(locale: Locale): string {
  return shopRouteHref(locale, { type: "contact" }, "#form");
}

export function meetingHref(locale: Locale): string {
  // Links to it carry data-booking: BookingDialog opens the booking pop-up
  // instead. The href is the no-JavaScript fallback (contact form).
  return BOOKING_URL ?? quoteHref(locale);
}
