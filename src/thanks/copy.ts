import type { Locale } from "@/i18n/config";

export type ThanksCopy = {
  metaTitle: string;
  eyebrow: string;
  title: string;
  lead: string;
  steps: [string, string, string];
  reopen: string;
  reopenHint: string;
  next: string;
  home: string;
  cases: string;
  about: string;
};

export const thanksCopy: Record<Locale, ThanksCopy> = {
  es: {
    metaTitle: "Gracias por tu solicitud",
    eyebrow: "Solicitud preparada",
    title: "¡Gracias! Tu mensaje ya está en WhatsApp",
    lead: "Hemos abierto WhatsApp con tu solicitud ya escrita. Solo falta que pulses «Enviar» en WhatsApp para que nos llegue.",
    steps: [
      "Pulsa «Enviar» en WhatsApp para que recibamos tu mensaje.",
      "Lo revisamos y te respondemos lo antes posible, por WhatsApp o por correo.",
      "Valoramos contigo la propuesta, mano a mano, antes de empezar nada.",
    ],
    reopen: "Abrir WhatsApp de nuevo",
    reopenHint: "¿No se ha abierto WhatsApp o lo has cerrado sin enviar? Vuelve a abrirlo con tu mensaje.",
    next: "Mientras tanto",
    home: "Volver al inicio",
    cases: "Ver casos de éxito",
    about: "Conoce quiénes somos",
  },
  en: {
    metaTitle: "Thank you for your request",
    eyebrow: "Request ready",
    title: "Thank you! Your message is ready in WhatsApp",
    lead: "We have opened WhatsApp with your request already written. Just tap “Send” in WhatsApp so it reaches us.",
    steps: [
      "Tap “Send” in WhatsApp so we receive your message.",
      "We review it and reply as soon as possible, by WhatsApp or email.",
      "We go through the proposal with you, hand in hand, before starting anything.",
    ],
    reopen: "Open WhatsApp again",
    reopenHint: "WhatsApp didn’t open, or you closed it without sending? Open it again with your message.",
    next: "In the meantime",
    home: "Back to home",
    cases: "See success stories",
    about: "Get to know us",
  },
  de: {
    metaTitle: "Vielen Dank für Ihre Anfrage",
    eyebrow: "Anfrage vorbereitet",
    title: "Vielen Dank! Ihre Nachricht liegt in WhatsApp bereit",
    lead: "Wir haben WhatsApp mit Ihrer bereits geschriebenen Anfrage geöffnet. Tippen Sie in WhatsApp nur noch auf „Senden“, damit sie uns erreicht.",
    steps: [
      "Tippen Sie in WhatsApp auf „Senden“, damit wir Ihre Nachricht erhalten.",
      "Wir prüfen sie und antworten so schnell wie möglich, per WhatsApp oder E-Mail.",
      "Wir besprechen den Vorschlag gemeinsam mit Ihnen, bevor wir etwas beginnen.",
    ],
    reopen: "WhatsApp erneut öffnen",
    reopenHint: "WhatsApp hat sich nicht geöffnet oder Sie haben es ohne Senden geschlossen? Öffnen Sie es erneut mit Ihrer Nachricht.",
    next: "In der Zwischenzeit",
    home: "Zur Startseite",
    cases: "Erfolgsgeschichten ansehen",
    about: "Lernen Sie uns kennen",
  },
};
