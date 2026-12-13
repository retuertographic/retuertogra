import type { Locale } from "@/i18n/config";

// Copy for the contact form and the meeting booking pop-up. Both send the
// request as a pre-filled WhatsApp message (email sending is not set up yet:
// see CONTACT_EMAIL_ENDPOINT in config/site.ts).

export type FieldsCopy = {
  name: string;
  phone: string;
  prefix: string;
  email: string;
  message: string;
  messagePlaceholder: string;
  required: string;
  invalidEmail: string;
  invalidPhone: string;
  sendWhatsapp: string;
  sendEmail: string;
  sent: string;
};

export type BookingCopy = {
  title: string;
  intro: string;
  steps: [string, string, string];
  hours: string;
  prevMonth: string;
  nextMonth: string;
  pickDate: string;
  pickTime: string;
  noSlots: string;
  change: string;
  back: string;
  next: string;
  close: string;
  messagePlaceholder: string;
  /** WhatsApp message header. */
  waTitle: string;
  waDate: string;
  waTime: string;
};

export type ShareBlockCopy = {
  title: string;
  intro: string;
  share: string;
  copyLink: string;
  copied: string;
  more: string;
};

export type ContactCopy = { fields: FieldsCopy; booking: BookingCopy; waContactTitle: string; block: ShareBlockCopy };

const copy: Record<Locale, ContactCopy> = {
  es: {
    fields: {
      name: "Nombre",
      phone: "Teléfono",
      prefix: "Prefijo internacional",
      email: "Email",
      message: "Mensaje",
      messagePlaceholder: "Cuéntanos qué necesitas",
      required: "Este campo es obligatorio.",
      invalidEmail: "Revisa el email.",
      invalidPhone: "Revisa el teléfono.",
      sendWhatsapp: "Enviar por WhatsApp",
      sendEmail: "Enviar por email",
      sent: "Se ha abierto WhatsApp con tu mensaje. Pulsa enviar en WhatsApp para completarlo.",
    },
    booking: {
      title: "Reservar una reunión",
      intro: "Elige el día y la hora que mejor te vengan y te confirmamos la cita.",
      steps: ["Fecha", "Hora", "Tus datos"],
      hours: "De lunes a viernes, de 9:00 a 17:00. Reuniones de 1 hora.",
      prevMonth: "Mes anterior",
      nextMonth: "Mes siguiente",
      pickDate: "Elige un día",
      pickTime: "Elige una hora",
      noSlots: "No quedan horas libres este día. Elige otro.",
      change: "Cambiar",
      back: "Atrás",
      next: "Continuar",
      close: "Cerrar",
      messagePlaceholder: "Motivo de la reunión",
      waTitle: "Solicitud de cita",
      waDate: "Fecha",
      waTime: "Hora",
    },
    waContactTitle: "Solicitud de contacto",
    block: {
      title: "¿Hablamos de tu proyecto?",
      intro: "Déjanos tus datos y te respondemos por WhatsApp. Sin compromiso.",
      share: "Compartir",
      copyLink: "Copiar enlace",
      copied: "Enlace copiado",
      more: "Más opciones",
    },
  },
  en: {
    fields: {
      name: "Name",
      phone: "Phone",
      prefix: "Country code",
      email: "Email",
      message: "Message",
      messagePlaceholder: "Tell us what you need",
      required: "This field is required.",
      invalidEmail: "Please check the email.",
      invalidPhone: "Please check the phone number.",
      sendWhatsapp: "Send via WhatsApp",
      sendEmail: "Send by email",
      sent: "WhatsApp has opened with your message. Tap send in WhatsApp to complete it.",
    },
    booking: {
      title: "Book a meeting",
      intro: "Choose the day and time that suit you best and we will confirm your appointment.",
      steps: ["Date", "Time", "Your details"],
      hours: "Monday to Friday, 9:00 to 17:00. One-hour meetings.",
      prevMonth: "Previous month",
      nextMonth: "Next month",
      pickDate: "Choose a day",
      pickTime: "Choose a time",
      noSlots: "No times left on this day. Please choose another.",
      change: "Change",
      back: "Back",
      next: "Continue",
      close: "Close",
      messagePlaceholder: "Reason for the meeting",
      waTitle: "Appointment request",
      waDate: "Date",
      waTime: "Time",
    },
    waContactTitle: "Contact request",
    block: {
      title: "Shall we talk about your project?",
      intro: "Leave your details and we will reply on WhatsApp. No obligation.",
      share: "Share",
      copyLink: "Copy link",
      copied: "Link copied",
      more: "More options",
    },
  },
  de: {
    fields: {
      name: "Name",
      phone: "Telefon",
      prefix: "Ländervorwahl",
      email: "E-Mail",
      message: "Nachricht",
      messagePlaceholder: "Erzählen Sie uns, was Sie brauchen",
      required: "Dieses Feld ist erforderlich.",
      invalidEmail: "Bitte prüfen Sie die E-Mail-Adresse.",
      invalidPhone: "Bitte prüfen Sie die Telefonnummer.",
      sendWhatsapp: "Per WhatsApp senden",
      sendEmail: "Per E-Mail senden",
      sent: "WhatsApp wurde mit Ihrer Nachricht geöffnet. Tippen Sie in WhatsApp auf Senden, um sie abzuschließen.",
    },
    booking: {
      title: "Termin vereinbaren",
      intro: "Wählen Sie den passenden Tag und die Uhrzeit, wir bestätigen Ihnen den Termin.",
      steps: ["Datum", "Uhrzeit", "Ihre Angaben"],
      hours: "Montag bis Freitag, 9:00 bis 17:00 Uhr. Termine à 1 Stunde.",
      prevMonth: "Vorheriger Monat",
      nextMonth: "Nächster Monat",
      pickDate: "Wählen Sie einen Tag",
      pickTime: "Wählen Sie eine Uhrzeit",
      noSlots: "An diesem Tag sind keine Zeiten mehr frei. Bitte wählen Sie einen anderen.",
      change: "Ändern",
      back: "Zurück",
      next: "Weiter",
      close: "Schließen",
      messagePlaceholder: "Anlass des Termins",
      waTitle: "Terminanfrage",
      waDate: "Datum",
      waTime: "Uhrzeit",
    },
    waContactTitle: "Kontaktanfrage",
    block: {
      title: "Sprechen wir über Ihr Projekt?",
      intro: "Hinterlassen Sie Ihre Daten, wir antworten per WhatsApp. Unverbindlich.",
      share: "Teilen",
      copyLink: "Link kopieren",
      copied: "Link kopiert",
      more: "Weitere Optionen",
    },
  },
};

export const contactCopy = (locale: Locale) => copy[locale];

/** Booking slots: one-hour meetings starting 9:00 … 16:00 (last one ends at 17:00). */
export const SLOT_HOURS = [9, 10, 11, 12, 13, 14, 15, 16];
/** How far ahead a meeting can be booked. */
export const BOOKING_DAYS_AHEAD = 60;

export type ContactData = { name: string; phone: string; email: string; message: string };

/** WhatsApp text: bold title, optional intro line, then one "Label: value" per line. */
export function composeMessage(title: string, lines: [string, string][], intro?: string) {
  return [intro, `*${title}*`, ...lines.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`)].filter(Boolean).join("\n");
}
