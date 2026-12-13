import type { IndustriesUi, IndustryCopy, IndustryId } from "../types";

export const ui: IndustriesUi = {
  nav: "Branchen",
  eyebrow: "Lösungen nach Branche",
  title: "Branchen",
  intro:
    "Jede Branche hat ihre eigenen Engpässe. Hier sehen Sie, Branche für Branche, was wir in Ihrem Unternehmen mit unseren Leistungen automatisieren, digitalisieren und verbessern können. Erlebnisse verbinden: Wir verstehen, wie jede Branche funktioniert und Geld verdient, und versetzen uns in die Lage Ihrer Kunden.",
  challengesTitle: "Typische Herausforderungen der Branche",
  helpTitle: "So helfen wir Ihnen",
  servicesTitle: "Empfohlene Leistungen",
  casesTitle: "Erfolgsgeschichten aus der Branche",
  viewSector: "Lösungen ansehen",
  viewService: "Leistung ansehen",
  homeTitle: "Lösungen für Ihre Branche",
  homeIntro: "Wir haben in sehr unterschiedlichen Branchen gearbeitet und kennen ihre Geschäftsmodelle. Wählen Sie Ihre Branche und erfahren Sie, was wir für Ihr Unternehmen tun können.",
  viewAll: "Alle Branchen ansehen",
  ctaTitle: "Ihre Branche ist nicht dabei?",
  ctaBody: "Wir arbeiten mit Unternehmen jeder Art. Erzählen Sie uns, wie Ihres funktioniert, und wir schlagen Ihnen vor, wo Sie am besten anfangen.",
};

export const industries: Record<IndustryId, IndustryCopy> = {
  "graphic-arts": {
    slug: "druck-und-grafik",
    name: "Druckereien und grafisches Gewerbe",
    short: "Angebote mit verbindlichem Festpreis in Sekunden und Bestellungen ohne Hin und Her.",
    intro:
      "In einer Druckerei hängt jedes Angebot von Format, Material, Auflage und Veredelung ab. Die Kalkulation von Hand kostet das Team Stunden und lässt den Kunden warten. Wir automatisieren diesen Ablauf, damit Ihr Kunde sofort einen verbindlichen Endpreis erhält und ohne Telefonate oder E-Mails dazwischen bestellen kann.",
    challenges: [
      "Angebote, die von Hand kalkuliert werden und Stunden oder Tage brauchen, bis sie beim Kunden sind.",
      "Druckdaten, die per E-Mail, WhatsApp oder USB-Stick ankommen, ohne geordneten Ablauf.",
      "Wiederholungsaufträge, die jedes Mal neu kalkuliert werden müssen.",
      "Lieferantenrechnungen und Lieferscheine, die von Hand abgetippt werden.",
    ],
    help: [
      {
        title: "Angebotskonfigurator mit Festpreis",
        body: "Der Kunde wählt Produkt, Format, Papier, Auflage und Veredelung, und das System wendet Ihre Preise an und nennt ihm sofort den Endpreis. Sie legen die Regeln fest, die Kalkulation läuft von selbst.",
        product: "system-integrations",
      },
      {
        title: "Website mit Bestellung und Datei-Upload",
        body: "Eine Website, auf der der Kunde bestellt, seine Druckdaten hochlädt und eine Bestätigung erhält, während der Auftrag in Ihrem System erfasst wird.",
        product: "custom-website",
      },
      {
        title: "Automatischer Kundenservice per WhatsApp",
        body: "Sofortige Antworten auf die immer gleichen Fragen (Lieferzeiten, Formate, Auftragsstatus) und Übergabe an einen Mitarbeiter, wenn es nötig ist.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Lieferantenrechnungen und Lieferscheine ohne Abtippen",
        body: "Belege für Papier, Farben oder Transporte werden automatisch ausgelesen und die Daten in Ihre Tabelle oder Ihre Warenwirtschaft übertragen.",
        product: "invoice-automation",
      },
    ],
    metaDescription:
      "Automatisierte Angebote mit Festpreis, Online-Bestellungen und Datenverwaltung für Druckereien und Unternehmen des grafischen Gewerbes.",
  },
  workshops: {
    slug: "kfz-werkstaetten",
    name: "Kfz-Werkstätten",
    short: "Online-Fahrzeugannahme, angebunden an Ihre Systeme, ohne sie zu ersetzen.",
    intro:
      "Eine Werkstatt verliert viel Zeit am Telefon und am Tresen: Termine, Fahrzeugdaten, Fotos von Schäden, Benachrichtigungen an Kunden. Wir digitalisieren Annahme und Kommunikation, damit alles geordnet ankommt und sich in die Programme einfügt, die Sie bereits nutzen, ohne dass Sie sie wechseln müssen.",
    challenges: [
      "Das Telefon unterbricht den ganzen Tag die Arbeit in der Werkstatt.",
      "Fahrzeug- und Kundendaten werden von Hand aufgenommen und gehen manchmal verloren.",
      "Fotos und Kostenvoranschläge verteilt auf Handys, Zettel und E-Mails.",
      "Kunden, die immer wieder anrufen, um zu fragen, ob ihr Auto fertig ist.",
    ],
    help: [
      {
        title: "Online-Fahrzeugannahme",
        body: "Ein Formular auf Ihrer Website, in dem der Kunde schon vor dem Besuch seine Daten, die Fahrzeugdaten und den Grund des Besuchs hinterlegt. Die Informationen gelangen über eine Schnittstelle in Ihre bestehenden Systeme, ohne dass Sie diese ersetzen müssen.",
        product: "bodyshop-app",
      },
      {
        title: "App für Karosserie- und Lackierbetriebe",
        body: "Jede Reparatur mit Fotos, Kostenvoranschlag und Status erfasst, abrufbar per Handy oder Tablet direkt in der Halle.",
        product: "bodyshop-app",
      },
      {
        title: "KI-Sprachagent für Anrufe",
        body: "Nimmt Anrufe entgegen, wenn das Team beschäftigt ist, erfasst die Daten, vergibt Termine und dokumentiert jedes Gespräch.",
        product: "voice-agent",
      },
      {
        title: "Kundenbenachrichtigungen per WhatsApp",
        body: "Der Kunde erfährt den Stand seines Fahrzeugs und klärt häufige Fragen, ohne anrufen zu müssen.",
        product: "whatsapp-chatbot",
      },
    ],
    metaDescription:
      "Online-Fahrzeugannahme, App für Karosserie- und Lackierbetriebe, KI-Sprachagent und WhatsApp für Kfz-Werkstätten.",
  },
  agriculture: {
    slug: "landwirtschaft",
    name: "Landwirtschaft und Genossenschaften",
    short: "Digitale Schlagkartei, Rückverfolgbarkeit und weniger Papierkram im Betrieb.",
    intro:
      "In der Landwirtschaft wachsen die Aufzeichnungspflichten: Pflanzenschutz, Düngung, Bewässerung, Ernte und deren Rückverfolgbarkeit. Wir entwickeln Werkzeuge für den Einsatz direkt auf dem Feld, per Handy, die diesen Papierkram in geordnete, einreichungsfertige Aufzeichnungen verwandeln.",
    challenges: [
      "Betriebshefte auf Papier, die aus dem Gedächtnis ausgefüllt werden.",
      "Neue Vorgaben zur digitalen Erfassung mit amtlichen Codes und Formaten.",
      "Genossenschaftstechniker, die wochenlang Daten ins Reine übertragen.",
      "Informationen zu Flächen, Kulturen und Bestand an verschiedenen Stellen verstreut.",
    ],
    help: [
      {
        title: "Digitale Schlagkartei",
        body: "Erfassung von Pflanzenschutz, Düngung, Bewässerung und Ernte per Handy, mit Prüfung von Dosierungen und Fristen und Erstellung des amtlichen Betriebshefts. Genau das haben wir mit CuaderCampo umgesetzt.",
        product: "custom-apps",
      },
      {
        title: "Individuelle Anwendungen für Genossenschaften",
        body: "Werkzeuge, mit denen Mitglieder und Techniker Daten teilen, ohne doppelte Arbeit: Betriebe, Parzellen, Anlieferungen oder Störungen.",
        product: "custom-apps",
      },
      {
        title: "Anbindung an Ihre Systeme",
        body: "Verbindung mit Tabellen, Verwaltungsprogrammen oder externen Plattformen, damit keine Daten von Hand übertragen werden.",
        product: "system-integrations",
      },
      {
        title: "Website und Sichtbarkeit für Betrieb oder Marke",
        body: "Eine übersichtliche Website für Ihre Produkte oder Leistungen und Präsenz in Suchmaschinen und KI-Assistenten.",
        product: "seo-geo-llmo",
      },
    ],
    highlight: {
      title: "CuaderCampo",
      body: "Digitale Schlagkartei für Landwirte und Genossenschaften, vorbereitet für SIEX: Pflanzenschutz, Düngung, Bewässerung und Ernte per Handy erfassen, sogar per Spracheingabe mit KI, und das amtliche Betriebsheft erstellen.",
      href: "https://cuadercampo.com/",
    },
    metaDescription:
      "Digitale Schlagkartei, Anwendungen für Genossenschaften und Systemanbindungen für landwirtschaftliche Betriebe.",
  },
  hospitality: {
    slug: "gastronomie",
    name: "Gastronomie und Gastgewerbe",
    short: "Speisekarte synchron mit der Kasse, Reservierungen und automatischer Kundenservice.",
    intro:
      "Im Restaurant zählt während des Service jede Minute. Wir verbinden Ihre Speisekarte, Ihre Kasse und Ihre Reservierungskanäle, damit die Preise überall übereinstimmen, Reservierungen geordnet ankommen und das Team in der Stoßzeit nicht ans Telefon muss.",
    challenges: [
      "Unterschiedliche Preise auf der Website, der digitalen Speisekarte und an der Kasse.",
      "Telefonische Reservierungen, die den Service unterbrechen.",
      "Ausländische Gäste, die die Speisekarte in ihrer Sprache brauchen.",
      "Wenig Zeit, um die sozialen Netzwerke aktiv zu halten.",
    ],
    help: [
      {
        title: "Synchronisierung von Speisekarte und Kasse",
        body: "Digitale Speisekarte und Website werden aus der Kasse aktualisiert: Eine Preisänderung oder ein ausverkauftes Gericht erscheint sofort in allen Kanälen.",
        product: "menu-pos-sync",
      },
      {
        title: "Telefonische Reservierungen mit KI",
        body: "Ein KI-Sprachagent nimmt Anrufe entgegen, prüft die Verfügbarkeit und trägt die Reservierung ein.",
        product: "voice-agent",
      },
      {
        title: "Formulare und Bestellungen per WhatsApp",
        body: "Reservierungen, Bestellungen und Anfragen von der Website landen mit fertig formulierter Nachricht in Ihrem WhatsApp.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Inhalte für soziale Netzwerke",
        body: "Planung, Gestaltung und Veröffentlichung von Inhalten, damit Ihr Lokal in den sozialen Netzwerken lebendig wirkt.",
        product: "social-content",
      },
    ],
    metaDescription:
      "Digitale Speisekarte synchron mit der Kasse, telefonische Reservierungen mit KI, WhatsApp und soziale Netzwerke für Restaurants und Bars.",
  },
  tourism: {
    slug: "tourismus",
    name: "Tourismus und Unterkünfte",
    short: "Standortbezogene Guides, Fahrzeugortung und Kundenservice in mehreren Sprachen.",
    intro:
      "Tourismus lebt vom Erlebnis der Gäste und von schnellen Antworten in ihrer Sprache. Wir erstellen standortbezogene Guides und Inhalte, Ortungssysteme für Flotten und Ausflüge sowie automatische Servicekanäle für Unterkünfte und Aktivitätsanbieter.",
    challenges: [
      "Gäste, die rund um die Uhr Informationen in mehreren Sprachen brauchen.",
      "Routen und Ausflüge, die ohne visuelle Unterstützung schwer zu erklären sind.",
      "Miet- oder Ausflugsfahrzeuge ohne Standortkontrolle.",
      "Abhängigkeit von externen Plattformen bei der Kundengewinnung.",
    ],
    help: [
      {
        title: "Standortbezogener Video-Guide",
        body: "Videos und Inhalte, die je nach Standort des Besuchers angezeigt werden, ideal für Routen, Museen oder Gemeinden.",
        product: "video-guide",
      },
      {
        title: "Fahrzeugortung mit CanaryGPS",
        body: "Flottenverfolgung, Fahrtenverlauf und Berichte für Vermieter und Ausflugsanbieter.",
        product: "canarygps",
      },
      {
        title: "Automatischer Kundenservice in mehreren Sprachen",
        body: "Antworten per WhatsApp und Website auf häufige Fragen von Gästen und Kunden, Tag und Nacht.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Eigene Sichtbarkeit in Suchmaschinen und KI",
        body: "Positionierung, damit man Sie direkt findet, ohne allein auf Vermittler angewiesen zu sein.",
        product: "seo-geo-llmo",
      },
    ],
    metaDescription:
      "Standortbezogene Video-Guides, Fahrzeugortung, mehrsprachiger Kundenservice und SEO für Tourismusunternehmen und Unterkünfte.",
  },
  retail: {
    slug: "einzelhandel",
    name: "Einzelhandel und Lebensmittel",
    short: "Onlineshop, E-Mail-Marketing und soziale Netzwerke, um über die Ladentheke hinaus zu verkaufen.",
    intro:
      "Ein Ladengeschäft kann auch im Internet an jedem Tag des Jahres verkaufen. Wir helfen Ihnen zu einer gepflegten Website oder einem Onlineshop, zum Kontakt mit Ihren Kunden und dazu, dass man Sie findet, wenn jemand sucht, was Sie verkaufen.",
    challenges: [
      "Umsatz, der auf Öffnungszeiten und Laufkundschaft beschränkt ist.",
      "Ein Online-Katalog ohne ansprechende Fotos und Beschreibungen.",
      "Kunden, die einmal kaufen und nicht wiederkommen.",
      "Wenig Präsenz bei Google gegenüber großen Plattformen.",
    ],
    help: [
      {
        title: "Individuelle Website oder Onlineshop",
        body: "Katalog mit gepflegten Fotos und Produktseiten, schnell und für das Handy optimiert, mit Bestellung über die Website oder per WhatsApp.",
        product: "custom-website",
      },
      {
        title: "E-Mail-Marketing",
        body: "Kampagnen an Ihre Kunden mit Neuheiten und Angeboten, mit Segmentierung und Ergebnisberichten.",
        product: "email-marketing",
      },
      {
        title: "Soziale Netzwerke",
        body: "Regelmäßige, professionelle Inhalte, die Ihre Produkte und Ihren Alltag zeigen.",
        product: "social-content",
      },
      {
        title: "Lokale Sichtbarkeit",
        body: "Unternehmensprofil, SEO und Präsenz in KI-Assistenten, damit man Sie in Ihrer Region findet.",
        product: "seo-geo-llmo",
      },
    ],
    metaDescription: "Onlineshops, E-Mail-Marketing, soziale Netzwerke und lokales SEO für Einzelhandel und Lebensmittelbetriebe.",
  },
  health: {
    slug: "gesundheit",
    name: "Gesundheit und Kliniken",
    short: "Telefonisch vereinbarte Termine, Erinnerungen und geschützte Daten.",
    intro:
      "In einer Klinik verbrauchen Telefon und Terminverwaltung einen guten Teil des Arbeitstags. Wir automatisieren den Service und die Kommunikation mit Patientinnen und Patienten und achten dabei besonders auf den Schutz ihrer Daten.",
    challenges: [
      "Verpasste Anrufe, während Patienten behandelt werden.",
      "Vergessene oder kurzfristig abgesagte Termine.",
      "Immer gleiche Fragen zu Öffnungszeiten, Preisen oder Vorbereitung.",
      "Strenge Pflichten beim Schutz von Gesundheitsdaten.",
    ],
    help: [
      {
        title: "KI-Sprachagent für Termine",
        body: "Nimmt Anrufe entgegen, schlägt freie Termine vor, trägt den Termin ein und übergibt Fälle, die es erfordern, an einen Mitarbeiter.",
        product: "voice-agent",
      },
      {
        title: "WhatsApp für Patienten",
        body: "Antworten auf häufige Fragen und geordnete Anfragen, mit Weiterleitung an das Team.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Website der Klinik",
        body: "Leistungen, Team und Terminanfrage auf einer übersichtlichen, schnellen und barrierefreien Website.",
        product: "custom-website",
      },
      {
        title: "Datenschutz",
        body: "Dokumentation und Verzeichnisse stets aktuell, mit einer einfachen Plattform und persönlicher Begleitung.",
        product: "data-protection",
      },
    ],
    metaDescription: "KI-Sprachagent für Termine, WhatsApp für Patienten, Websites und Datenschutz für Kliniken und Gesundheitszentren.",
  },
  advisory: {
    slug: "beratung-und-kanzleien",
    name: "Steuerberatung, Verwaltungsbüros und Kanzleien",
    short: "Weniger Belege von Hand, mehr Zeit für die Beratung.",
    intro:
      "Beratungsbüros und Kanzleien bearbeiten täglich Rechnungen, Dokumente und Anfragen vieler Mandanten. Wir automatisieren das Auslesen von Dokumenten und die Betreuung jedes Mandanten, damit das Team seine Zeit für das einsetzt, was wirklich Mehrwert bringt.",
    challenges: [
      "Rechnungen und Dokumente, die auf Papier, als Foto oder PDF eintreffen und von Hand abgetippt werden.",
      "Mandantenanfragen verteilt auf E-Mail, Telefon und WhatsApp.",
      "Neukundengewinnung, die allein von Mundpropaganda abhängt.",
      "Große Verantwortung für personenbezogene Daten Dritter.",
    ],
    help: [
      {
        title: "Automatisches Auslesen von Rechnungen",
        body: "Lieferant, Datum, Beträge und Steuern werden erfasst und in Excel, CSV oder Ihr Programm übertragen.",
        product: "invoice-automation",
      },
      {
        title: "Chat-CRM",
        body: "Alle Gespräche und die Betreuung jedes Mandanten in einem gemeinsamen Dashboard für das ganze Team.",
        product: "chat-crm",
      },
      {
        title: "Professionelle Website",
        body: "Klar erklärte Leistungen und Kontaktformulare, die mit Ihrem CRM verbunden sind.",
        product: "custom-website",
      },
      {
        title: "Datenschutz",
        body: "Eine Plattform, um Dokumentation und Verzeichnisse aktuell zu halten.",
        product: "data-protection",
      },
    ],
    metaDescription: "Rechnungsautomatisierung, Chat-CRM, Websites und Datenschutz für Steuerberatungen, Verwaltungsbüros und Kanzleien.",
  },
  insurance: {
    slug: "versicherungen",
    name: "Versicherungen und Finanzdienstleistungen",
    short: "Websites, die komplexe Produkte erklären und Anfragen gewinnen.",
    intro:
      "Versicherungen und Finanzdienstleistungen sind schwer zu erklärende Produkte. Wir erstellen Websites mit verständlichen Inhalten, Fachbegriff-Lexika und Formularen, die mit Ihrem CRM verbunden sind, damit der Kunde versteht und ohne Hürden Informationen anfordert.",
    challenges: [
      "Produkte mit vielen Fachbegriffen, die Fragen aufwerfen.",
      "Angebotsanfragen, die unvollständig ankommen oder verloren gehen.",
      "Bedarf an aktuellen Inhalten, die Vertrauen schaffen.",
      "Sehr starker Wettbewerb in den Suchmaschinen.",
    ],
    help: [
      {
        title: "Website mit Blog und Lexikon",
        body: "Praxisnahe Inhalte und ein Fachbegriff-Lexikon, das aus den Artikeln verlinkt ist, wie wir es für Retuerto y Asociados umgesetzt haben.",
        product: "custom-website",
      },
      {
        title: "Mit dem CRM verbundene Formulare",
        body: "Jede Anfrage kommt vollständig in Ihrem Dashboard an, mit Vertriebsnachverfolgung.",
        product: "chat-crm",
      },
      {
        title: "SEO-, GEO- und LLMO-Positionierung",
        body: "Sichtbarkeit bei Google und in den Antworten von KI-Assistenten.",
        product: "seo-geo-llmo",
      },
      {
        title: "E-Mail-Marketing",
        body: "Regelmäßige Kundenkommunikation: Verlängerungen, Neuigkeiten und Tipps.",
        product: "email-marketing",
      },
    ],
    metaDescription: "Websites mit Blog und Lexikon, mit dem CRM verbundene Formulare, SEO und E-Mail-Marketing für Versicherungsmakler und Finanzdienstleister.",
  },
  "public-sector": {
    slug: "oeffentliche-verwaltung",
    name: "Gemeinden und öffentliche Verwaltung",
    short: "Bürgermeldungen, Gemeinde-Guides und barrierefreie Websites.",
    intro:
      "Gemeinden und öffentliche Einrichtungen brauchen einfache Kanäle, über die Bürger Probleme melden und Informationen abrufen können. Wir entwickeln Apps für Bürgermeldungen, standortbezogene Guides und Websites, die für alle Bürger gemacht sind.",
    challenges: [
      "Meldungen von Bürgern, die telefonisch oder persönlich eingehen, ohne Nachverfolgung.",
      "Schwer zu überblicken, welche Meldungen offen sind und wer zuständig ist.",
      "Verstreute touristische oder kommunale Informationen.",
      "Anforderungen an Barrierefreiheit und Transparenz.",
    ],
    help: [
      {
        title: "App für Bürgermeldungen",
        body: "Bürger melden Probleme mit Standort und Fotos, und die Gemeinde bearbeitet sie und veröffentlicht ihren Status.",
        product: "citizen-incidents",
      },
      {
        title: "Standortbezogener Video-Guide der Gemeinde",
        body: "Touristische und kulturelle Inhalte, die je nach Standort des Besuchers erscheinen.",
        product: "video-guide",
      },
      {
        title: "Individuelle Anwendungen",
        body: "Interne Werkzeuge zur Verwaltung von Vorgängen, Diensten oder Arbeitsteams.",
        product: "custom-apps",
      },
      {
        title: "Website-Wartung",
        body: "Aktuelle, sichere Websites für Institutionen, mit Datensicherungen.",
        product: "web-maintenance",
      },
    ],
    metaDescription: "Apps für Bürgermeldungen, standortbezogene Guides, individuelle Anwendungen und Website-Wartung für Gemeinden.",
  },
  "industry-logistics": {
    slug: "industrie-logistik",
    name: "Industrie, Logistik und technische Dienstleistungen",
    short: "Geortete Flotten, verbundene Systeme und Belege ohne Abtippen.",
    intro:
      "In Industrie und Logistik wandern Informationen zwischen Lager, Fahrzeugen, Büro und Kunden. Wir verbinden diese Stellen, damit die Daten von selbst fließen und Sie jederzeit wissen, wo sich jedes Fahrzeug befindet und wie weit jeder Auftrag ist.",
    challenges: [
      "Fahrzeuge und Techniker unterwegs, ohne Überblick über ihren Standort.",
      "Daten, die von Hand zwischen ERP, Tabellen und E-Mail kopiert werden.",
      "Lieferscheine und Rechnungen auf Papier, die die Verwaltung bremsen.",
      "Langsame oder veraltete Websites, die die tatsächliche Leistungsfähigkeit des Unternehmens nicht vermitteln.",
    ],
    help: [
      {
        title: "Flottenortung mit CanaryGPS",
        body: "Fahrzeugstandorte, Fahrtenverlauf und Berichte für eine bessere Planung.",
        product: "canarygps",
      },
      {
        title: "Schnittstellen zwischen Systemen",
        body: "ERP, CRM, Lager und Tabellen verbunden, damit keine Daten doppelt erfasst werden.",
        product: "system-integrations",
      },
      {
        title: "Automatisierte Lieferscheine und Rechnungen",
        body: "Auslesen der Belege mit KI und Übertragung der Daten in Ihre Systeme.",
        product: "invoice-automation",
      },
      {
        title: "Schnelle, gewartete Website",
        body: "Optimierung und Wartung, damit Ihre Website schnell lädt und immer funktioniert.",
        product: "web-maintenance",
      },
    ],
    metaDescription: "Flottenortung, Schnittstellen zwischen Systemen, automatisierte Lieferscheine und Websites für Industrie und Logistik.",
  },
  associations: {
    slug: "vereine",
    name: "Vereine, Veranstaltungen und Organisationen",
    short: "Mitglieder, Veranstaltungen und Kommunikation ohne Umstände.",
    intro:
      "Vereine, Clubs und soziale Organisationen müssen mit wenig Mitteln kommunizieren, Mitglieder gewinnen und Veranstaltungen organisieren. Wir erstellen Websites und einfache Kanäle, die Beitritte, Bekanntmachung und Beteiligung erleichtern.",
    challenges: [
      "Mitgliedsanträge auf Papier oder per E-Mail, die schwer zu verwalten sind.",
      "Veranstaltungen, die mit kleinem Budget bekannt gemacht werden müssen.",
      "Ehrenamtliche mit wenig Zeit für die Kommunikation.",
      "Veraltete Informationen auf verschiedenen Kanälen.",
    ],
    help: [
      {
        title: "Website mit Mitgliedsantrag",
        body: "Formulare zum Herunterladen und Online-Formulare, die den Antrag fertig formuliert per WhatsApp oder E-Mail senden.",
        product: "custom-website",
      },
      {
        title: "Soziale Netzwerke",
        body: "Redaktionsplan und Gestaltung von Beiträgen für Veranstaltungen und Aktivitäten.",
        product: "social-content",
      },
      {
        title: "E-Mail-Marketing",
        body: "Newsletter für Mitglieder und Unterstützer mit den Neuigkeiten der Organisation.",
        product: "email-marketing",
      },
      {
        title: "Werbekampagnen",
        body: "Zielgerichtete Werbung in sozialen Netzwerken, um Veranstaltungen und Kampagnen bekannt zu machen.",
        product: "ad-campaigns",
      },
    ],
    metaDescription: "Websites mit Mitgliedsantrag, soziale Netzwerke, E-Mail-Marketing und Kampagnen für Vereine und Organisationen.",
  },
};
