import type { Locale } from "@/i18n/config";
import { legalHref } from "@/legal/registry";

// Cookie notice texts, cloned from the old site's Complianz banner (opt-in,
// four categories). The old banner was only in English; es/de are translations.

export const consentCategories = ["functional", "preferences", "statistics", "marketing"] as const;
export type ConsentCategory = (typeof consentCategories)[number];
/** Categories the visitor can switch on or off ("functional" is always active). */
export type OptionalCategory = Exclude<ConsentCategory, "functional">;

export type ConsentCopy = {
  title: string;
  message: string;
  alwaysActive: string;
  categories: Record<ConsentCategory, { title: string; description: string }>;
  accept: string;
  deny: string;
  viewPreferences: string;
  savePreferences: string;
  manage: string;
  close: string;
  links: { label: string; href: string }[];
};

export function consentCopy(locale: Locale): ConsentCopy {
  const links = (labels: [string, string, string]) => [
    { label: labels[0], href: legalHref(locale, "cookies") },
    { label: labels[1], href: legalHref(locale, "privacy") },
    { label: labels[2], href: legalHref(locale, "legal-notice") },
  ];
  switch (locale) {
    case "es":
      return {
        title: "Gestionar el consentimiento",
        message:
          "Para ofrecer las mejores experiencias, utilizamos tecnologías como las cookies para almacenar y/o acceder a la información del dispositivo. El consentimiento de estas tecnologías nos permitirá procesar datos como el comportamiento de navegación o las identificaciones únicas en este sitio. No consentir o retirar el consentimiento puede afectar negativamente a ciertas características y funciones.",
        alwaysActive: "Siempre activo",
        categories: {
          functional: {
            title: "Funcional",
            description:
              "El almacenamiento o acceso técnico es estrictamente necesario para el propósito legítimo de permitir el uso de un servicio específico explícitamente solicitado por el abonado o usuario, o con el único propósito de llevar a cabo la transmisión de una comunicación a través de una red de comunicaciones electrónicas.",
          },
          preferences: {
            title: "Preferencias",
            description:
              "El almacenamiento o acceso técnico es necesario para la finalidad legítima de almacenar preferencias no solicitadas por el abonado o usuario.",
          },
          statistics: {
            title: "Estadísticas",
            description: "El almacenamiento o acceso técnico que es utilizado exclusivamente con fines estadísticos.",
          },
          marketing: {
            title: "Marketing",
            description:
              "El almacenamiento o acceso técnico es necesario para crear perfiles de usuario para enviar publicidad, o para rastrear al usuario en una web o en varias web con fines de marketing similares.",
          },
        },
        accept: "Aceptar",
        deny: "Denegar",
        viewPreferences: "Ver preferencias",
        savePreferences: "Guardar preferencias",
        manage: "Gestionar consentimiento",
        close: "Cerrar",
        links: links(["Política de cookies", "Política de privacidad", "Aviso legal"]),
      };
    case "de":
      return {
        title: "Zustimmung verwalten",
        message:
          "Um Ihnen ein optimales Erlebnis zu bieten, verwenden wir Technologien wie Cookies, um Geräteinformationen zu speichern und/oder darauf zuzugreifen. Wenn Sie diesen Technologien zustimmen, können wir Daten wie das Surfverhalten oder eindeutige IDs auf dieser Website verarbeiten. Wenn Sie Ihre Zustimmung nicht erteilen oder zurückziehen, können bestimmte Merkmale und Funktionen beeinträchtigt werden.",
        alwaysActive: "Immer aktiv",
        categories: {
          functional: {
            title: "Funktional",
            description:
              "Die technische Speicherung oder der Zugang ist unbedingt erforderlich für den rechtmäßigen Zweck, die Nutzung eines bestimmten Dienstes zu ermöglichen, der vom Teilnehmer oder Nutzer ausdrücklich gewünscht wird, oder für den alleinigen Zweck, die Übertragung einer Nachricht über ein elektronisches Kommunikationsnetz durchzuführen.",
          },
          preferences: {
            title: "Präferenzen",
            description:
              "Die technische Speicherung oder der Zugriff ist für den rechtmäßigen Zweck der Speicherung von Präferenzen erforderlich, die nicht vom Abonnenten oder Benutzer angefordert wurden.",
          },
          statistics: {
            title: "Statistiken",
            description: "Die technische Speicherung oder der Zugriff, der ausschließlich zu statistischen Zwecken erfolgt.",
          },
          marketing: {
            title: "Marketing",
            description:
              "Die technische Speicherung oder der Zugriff ist erforderlich, um Nutzerprofile zu erstellen, um Werbung zu versenden oder um den Nutzer auf einer Website oder über mehrere Websites hinweg zu ähnlichen Marketingzwecken zu verfolgen.",
          },
        },
        accept: "Akzeptieren",
        deny: "Ablehnen",
        viewPreferences: "Einstellungen ansehen",
        savePreferences: "Einstellungen speichern",
        manage: "Zustimmung verwalten",
        close: "Schließen",
        links: links(["Cookie-Richtlinie", "Datenschutzerklärung", "Impressum"]),
      };
    default:
      return {
        title: "Manage Consent",
        message:
          "To provide the best experiences, we use technologies like cookies to store and/or access device information. Consenting to these technologies will allow us to process data such as browsing behavior or unique IDs on this site. Not consenting or withdrawing consent, may adversely affect certain features and functions.",
        alwaysActive: "Always active",
        categories: {
          functional: {
            title: "Functional",
            description:
              "The technical storage or access is strictly necessary for the legitimate purpose of enabling the use of a specific service explicitly requested by the subscriber or user, or for the sole purpose of carrying out the transmission of a communication over an electronic communications network.",
          },
          preferences: {
            title: "Preferences",
            description:
              "The technical storage or access is necessary for the legitimate purpose of storing preferences that are not requested by the subscriber or user.",
          },
          statistics: {
            title: "Statistics",
            description: "The technical storage or access that is used exclusively for statistical purposes.",
          },
          marketing: {
            title: "Marketing",
            description:
              "The technical storage or access is required to create user profiles to send advertising, or to track the user on a website or across several websites for similar marketing purposes.",
          },
        },
        accept: "Accept",
        deny: "Deny",
        viewPreferences: "View preferences",
        savePreferences: "Save preferences",
        manage: "Manage consent",
        close: "Close",
        links: links(["Cookie Policy", "Privacy Policy", "Legal Notice"]),
      };
  }
}
