import type { IndustriesUi, IndustryCopy, IndustryId } from "../types";

export const ui: IndustriesUi = {
  nav: "Industries",
  eyebrow: "Solutions by sector",
  title: "Industries",
  intro:
    "Every sector has its own bottlenecks. Here you'll see, sector by sector, what we can automate, digitise and improve in your business with our services. Connecting experiences: we understand how each sector works and makes money, and we put ourselves in your customers' shoes.",
  challengesTitle: "Common challenges in the sector",
  helpTitle: "How we help",
  servicesTitle: "Recommended services",
  casesTitle: "Case studies from the sector",
  viewSector: "See solutions",
  viewService: "See service",
  homeTitle: "Solutions for your sector",
  homeIntro: "We've worked across very different sectors and know their business models. Choose your line of business and find out what we can do for your company.",
  viewAll: "See all industries",
  ctaTitle: "Your sector isn't listed?",
  ctaBody: "We work with all kinds of businesses. Tell us how yours works and we'll suggest where to start.",
};

export const industries: Record<IndustryId, IndustryCopy> = {
  "graphic-arts": {
    slug: "graphic-arts",
    name: "Graphic arts and printers",
    short: "Instant fixed-price quotes and orders without the back-and-forth.",
    intro:
      "At a print shop, every quote depends on sizes, materials, print runs and finishes. Working it out by hand takes up hours of the team's time and keeps the customer waiting. We automate that process so that anyone requesting a job gets a final, fixed price and can place the order without intermediate calls or emails.",
    challenges: [
      "Quotes calculated by hand that take hours or days to reach the customer.",
      "Files arriving by email, WhatsApp or USB stick, with no orderly workflow.",
      "Repeat orders that have to be quoted again from scratch.",
      "Supplier invoices and delivery notes typed up by hand.",
    ],
    help: [
      {
        title: "Quote configurator with fixed prices",
        body: "The customer chooses the product, size, paper, print run and finishes, and the system applies your rates to give them the final price instantly. You set the rules; the calculation takes care of itself.",
        product: "system-integrations",
      },
      {
        title: "Website with ordering and file upload",
        body: "A website where customers place orders, attach their files and receive confirmation, with the order logged in your system.",
        product: "custom-website",
      },
      {
        title: "Automated customer service on WhatsApp",
        body: "Instant answers to the usual questions (turnaround times, formats, order status), with hand-off to a person when needed.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Supplier invoices and delivery notes without typing",
        body: "Automatic reading of documents for paper, inks or transport, with their data transferred to your spreadsheet or management software.",
        product: "invoice-automation",
      },
    ],
    metaDescription:
      "Fixed-price quote automation, online ordering and file management for printers and graphic arts businesses.",
  },
  workshops: {
    slug: "vehicle-workshops",
    name: "Vehicle workshops",
    short: "Online vehicle check-in integrated with your systems, without replacing them.",
    intro:
      "A workshop loses a lot of time on the phone and at the front desk: appointments, vehicle details, photos of the damage, customer updates. We digitise check-in and communication so that everything arrives in order and integrates with the software you already use, without forcing you to change it.",
    challenges: [
      "The phone interrupts work in the workshop all day long.",
      "Vehicle and customer details are taken down by hand and sometimes get lost.",
      "Photos and quotes scattered across mobiles, paper and emails.",
      "Customers ringing again and again to find out whether their car is ready.",
    ],
    help: [
      {
        title: "Online vehicle check-in",
        body: "A form on your website where customers leave their details, the vehicle's details and the reason for their visit before they arrive. The information goes into your current systems through an integration, with no need to replace them.",
        product: "bodyshop-app",
      },
      {
        title: "App for body and paint shops",
        body: "A record of each repair with photos, quote and status, available from a mobile or tablet right there in the workshop.",
        product: "bodyshop-app",
      },
      {
        title: "AI voice agent for calls",
        body: "Answers calls when the team is busy, takes down details, books appointments and logs every conversation.",
        product: "voice-agent",
      },
      {
        title: "Customer updates on WhatsApp",
        body: "Customers receive their vehicle's status and get answers to common questions without having to phone.",
        product: "whatsapp-chatbot",
      },
    ],
    metaDescription:
      "Online vehicle check-in, an app for body and paint shops, an AI voice agent and WhatsApp for car repair workshops.",
  },
  agriculture: {
    slug: "agriculture",
    name: "Agriculture and cooperatives",
    short: "Digital farm record book, traceability and less paperwork on the farm.",
    intro:
      "Farming comes with more and more record-keeping obligations: treatments, fertilising, irrigation, harvests and their traceability. We build tools designed to be used out in the field, from a mobile, that turn that paperwork into orderly records ready to submit.",
    challenges: [
      "Paper farm record books filled in from memory.",
      "New digital record-keeping requirements with official codes and formats.",
      "Cooperative technicians spending weeks writing up data.",
      "Information on plots, crops and inventory spread across several places.",
    ],
    help: [
      {
        title: "Digital farm record book",
        body: "Log treatments, fertilising, irrigation and harvests from your mobile, with dosage and timing checks, and generate the official record book. That's what we did with CuaderCampo.",
        product: "custom-apps",
      },
      {
        title: "Custom apps for cooperatives",
        body: "Tools that let members and technicians share data without duplicating work: farms, plots, deliveries or incidents.",
        product: "custom-apps",
      },
      {
        title: "Integration with your systems",
        body: "Connections to spreadsheets, management software or external platforms so that data isn't copied by hand.",
        product: "system-integrations",
      },
      {
        title: "Website and visibility for your farm or brand",
        body: "A clear website for your products or services and a presence in search engines and AI assistants.",
        product: "seo-geo-llmo",
      },
    ],
    highlight: {
      title: "CuaderCampo",
      body: "A digital farm record book for farmers and cooperatives, ready for SIEX: log treatments, fertilising, irrigation and harvests from your mobile, even by voice with AI, and generate the official record book.",
      href: "https://cuadercampo.com/",
    },
    metaDescription:
      "Digital farm record book, apps for cooperatives and integrations for agricultural businesses.",
  },
  hospitality: {
    slug: "hospitality",
    name: "Restaurants and hospitality",
    short: "Menu synced with your POS, bookings and automated customer service.",
    intro:
      "In a restaurant, every minute counts during service. We connect your menu, your POS and your booking channels so that prices match everywhere, bookings arrive in order and the team doesn't have to answer the phone in the middle of the rush.",
    challenges: [
      "Different prices on the website, the digital menu and the POS.",
      "Phone bookings that interrupt service.",
      "Overseas customers who need the menu in their own language.",
      "Little time to keep social media active.",
    ],
    help: [
      {
        title: "Menu and POS sync",
        body: "The digital menu and the website are updated from the POS: a price change or a dish that has sold out is reflected across every channel.",
        product: "menu-pos-sync",
      },
      {
        title: "Phone bookings with AI",
        body: "An AI voice agent answers calls, checks availability and records the booking.",
        product: "voice-agent",
      },
      {
        title: "Forms and orders via WhatsApp",
        body: "Bookings, orders and enquiries from the website reach your WhatsApp with the message already written.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Social media content",
        body: "Planning, design and publishing of content so that your venue looks lively on social media.",
        product: "social-content",
      },
    ],
    metaDescription:
      "Digital menu synced with your POS, AI phone bookings, WhatsApp and social media for restaurants and bars.",
  },
  tourism: {
    slug: "tourism",
    name: "Tourism and accommodation",
    short: "Geolocated guides, vehicle tracking and customer service in several languages.",
    intro:
      "Tourism depends on the visitor experience and on responding quickly, in the visitor's language. We create geolocated guides and content, tracking systems for fleets and excursions, and automated customer service channels for accommodation providers and activity companies.",
    challenges: [
      "Visitors who need information in several languages at any time of day.",
      "Routes and excursions that are hard to explain without visual support.",
      "Hire or excursion vehicles with no location tracking.",
      "Reliance on third-party platforms to win customers.",
    ],
    help: [
      {
        title: "Geolocated video guide",
        body: "Videos and content shown according to where the visitor is, ideal for routes, museums or towns.",
        product: "video-guide",
      },
      {
        title: "Vehicle tracking with CanaryGPS",
        body: "Fleet tracking, route history and reports for hire or excursion companies.",
        product: "canarygps",
      },
      {
        title: "Automated customer service in several languages",
        body: "Answers via WhatsApp and the website to frequently asked questions from guests and customers, day and night.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Your own visibility in search engines and AI",
        body: "Search positioning so that people find you directly, without relying solely on intermediaries.",
        product: "seo-geo-llmo",
      },
    ],
    metaDescription:
      "Geolocated video guides, vehicle tracking, multilingual customer service and SEO for tourism businesses and accommodation providers.",
  },
  retail: {
    slug: "retail",
    name: "Retail and food",
    short: "Online shop, email marketing and social media to sell beyond the counter.",
    intro:
      "A high-street shop can also sell online every day of the year. We help you have a well-crafted website or online shop, stay in touch with your customers and get found when people search for what you sell.",
    challenges: [
      "Sales limited to opening hours and footfall in the shop.",
      "An online catalogue without appealing photos or descriptions.",
      "Customers who buy once and never come back.",
      "Little presence on Google compared with the big platforms.",
    ],
    help: [
      {
        title: "Custom website or online shop",
        body: "A catalogue with carefully prepared photos and product pages, fast and mobile-friendly, with orders via the website or WhatsApp.",
        product: "custom-website",
      },
      {
        title: "Email marketing",
        body: "Campaigns to your customers with news and offers, with segmentation and results reports.",
        product: "email-marketing",
      },
      {
        title: "Social media",
        body: "Regular, professional content to showcase your products and your day-to-day.",
        product: "social-content",
      },
      {
        title: "Local search positioning",
        body: "Business profile, SEO and a presence in AI assistants so that people in your area can find you.",
        product: "seo-geo-llmo",
      },
    ],
    metaDescription: "Online shops, email marketing, social media and local SEO for shops and food businesses.",
  },
  health: {
    slug: "health",
    name: "Healthcare and clinics",
    short: "Appointments handled by phone, reminders and protected data.",
    intro:
      "In a clinic, the phone and appointment management take up a good part of the team's day. We automate customer service and communication with patients, taking particular care to protect their data.",
    challenges: [
      "Missed calls while patients are being seen.",
      "Forgotten appointments or last-minute cancellations.",
      "Repeated questions about opening hours, prices or preparation.",
      "Strict obligations to protect health data.",
    ],
    help: [
      {
        title: "AI voice agent for appointments",
        body: "Answers calls, suggests available slots, books the appointment and passes cases that need it on to a person.",
        product: "voice-agent",
      },
      {
        title: "WhatsApp for patients",
        body: "Answers to frequently asked questions and orderly requests, with referral to the team.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Clinic website",
        body: "Services, team and appointment requests on a clear, fast and accessible website.",
        product: "custom-website",
      },
      {
        title: "Data protection",
        body: "Documentation and records kept up to date with a simple platform and ongoing support.",
        product: "data-protection",
      },
    ],
    metaDescription: "AI voice agent for appointments, WhatsApp for patients, websites and data protection for clinics and healthcare centres.",
  },
  advisory: {
    slug: "advisory-firms",
    name: "Accountancy, advisory and law firms",
    short: "Less manual paperwork and more time to advise.",
    intro:
      "Advisory and law firms handle invoices, documents and enquiries from many clients every day. We automate document reading and client follow-up so that the team can spend its time on what adds value.",
    challenges: [
      "Invoices and documents arriving on paper, as photos or as PDFs and typed up by hand.",
      "Client enquiries spread across email, phone and WhatsApp.",
      "Winning new clients that depends solely on word of mouth.",
      "Significant responsibility for third parties' personal data.",
    ],
    help: [
      {
        title: "Automatic invoice reading",
        body: "Extraction of supplier, dates, amounts and taxes, transferred to Excel, CSV or your software.",
        product: "invoice-automation",
      },
      {
        title: "Chat CRM",
        body: "All conversations and the follow-up for each client in a single dashboard shared by the team.",
        product: "chat-crm",
      },
      {
        title: "Professional website",
        body: "Services explained clearly and contact forms connected to your CRM.",
        product: "custom-website",
      },
      {
        title: "Data protection",
        body: "A platform to keep documentation and records up to date.",
        product: "data-protection",
      },
    ],
    metaDescription: "Invoice automation, Chat CRM, websites and data protection for accountancy, advisory and law firms.",
  },
  insurance: {
    slug: "insurance",
    name: "Insurance and financial services",
    short: "Websites that explain complex products and capture enquiries.",
    intro:
      "Insurance and financial services are hard products to explain. We create websites with clear content, glossaries of terms and forms connected to your CRM so that customers understand and request information without obstacles.",
    challenges: [
      "Products with lots of technical terms that raise questions.",
      "Quote requests that arrive incomplete or get lost.",
      "The need for up-to-date content that builds trust.",
      "Very strong competition in search engines.",
    ],
    help: [
      {
        title: "Website with blog and glossary",
        body: "Practical content and a glossary of terms linked from the articles, as we did for Retuerto y Asociados.",
        product: "custom-website",
      },
      {
        title: "Forms connected to your CRM",
        body: "Every request reaches your dashboard complete, with sales follow-up.",
        product: "chat-crm",
      },
      {
        title: "SEO, GEO and LLMO positioning",
        body: "Visibility on Google and in the answers given by AI assistants.",
        product: "seo-geo-llmo",
      },
      {
        title: "Email marketing",
        body: "Regular communications with customers: renewals, news and advice.",
        product: "email-marketing",
      },
    ],
    metaDescription: "Websites with blog and glossary, forms connected to your CRM, SEO and email marketing for insurance brokers and financial services.",
  },
  "public-sector": {
    slug: "public-sector",
    name: "Local councils and public administration",
    short: "Citizen incident reports, local guides and accessible websites.",
    intro:
      "Local councils and public bodies need simple channels for residents to report problems and look up information. We develop incident-reporting apps, geolocated guides and websites designed for every citizen.",
    challenges: [
      "Reports from residents arriving by phone or in person, with no follow-up.",
      "Difficulty knowing which incidents are open and who is handling them.",
      "Scattered tourist or municipal information.",
      "Accessibility and transparency requirements.",
    ],
    help: [
      {
        title: "Citizen incident-reporting app",
        body: "Residents report geolocated incidents with photos, and the council manages them and publishes their status.",
        product: "citizen-incidents",
      },
      {
        title: "Geolocated video guide to the town",
        body: "Tourist and cultural content that appears according to where the visitor is.",
        product: "video-guide",
      },
      {
        title: "Custom apps",
        body: "Internal tools to manage procedures, services or work teams.",
        product: "custom-apps",
      },
      {
        title: "Basic website maintenance",
        body: "Institutional websites kept up to date, secure and backed up.",
        product: "web-maintenance",
      },
    ],
    metaDescription: "Citizen incident-reporting apps, geolocated guides, custom apps and website maintenance for local councils.",
  },
  "industry-logistics": {
    slug: "industry-logistics",
    name: "Industry, logistics and technical services",
    short: "Tracked fleets, connected systems and documents without typing.",
    intro:
      "In industry and logistics, information travels between the warehouse, vehicles, the office and customers. We connect those points so that data flows on its own and you always know where each vehicle is and what stage each order has reached.",
    challenges: [
      "Vehicles and technicians on the road with no visibility of their location.",
      "Data copied by hand between the ERP, spreadsheets and email.",
      "Paper delivery notes and invoices that hold up administration.",
      "Slow or outdated websites that don't convey the company's real capabilities.",
    ],
    help: [
      {
        title: "Fleet tracking with CanaryGPS",
        body: "Vehicle location, route history and reports for better planning.",
        product: "canarygps",
      },
      {
        title: "System integrations",
        body: "ERP, CRM, warehouse and spreadsheets connected so that data isn't duplicated.",
        product: "system-integrations",
      },
      {
        title: "Automated delivery notes and invoices",
        body: "AI reading of documents, with their data transferred to your systems.",
        product: "invoice-automation",
      },
      {
        title: "A fast, well-maintained website",
        body: "Optimisation and maintenance so that your website loads quickly and always works.",
        product: "web-maintenance",
      },
    ],
    metaDescription: "Fleet tracking, system integrations, delivery note automation and websites for industry and logistics.",
  },
  associations: {
    slug: "associations",
    name: "Associations, events and organisations",
    short: "Members, events and communication made simple.",
    intro:
      "Associations, clubs and community organisations need to communicate, attract members and organise events with limited resources. We create simple websites and channels that make sign-ups, outreach and participation easier.",
    challenges: [
      "Member sign-ups on paper or by email that are hard to manage.",
      "Events that need promoting on a small budget.",
      "Volunteers with little time for communication.",
      "Outdated information across different channels.",
    ],
    help: [
      {
        title: "Website with member sign-up",
        body: "Downloadable forms and online forms that send the application, already written, via WhatsApp or email.",
        product: "custom-website",
      },
      {
        title: "Social media",
        body: "A posting calendar and designs for events and activities.",
        product: "social-content",
      },
      {
        title: "Email marketing",
        body: "Newsletters for members and supporters with the organisation's latest news.",
        product: "email-marketing",
      },
      {
        title: "Outreach campaigns",
        body: "Targeted social media advertising to promote events and campaigns.",
        product: "ad-campaigns",
      },
    ],
    metaDescription: "Websites with member sign-up, social media, email marketing and campaigns for associations and organisations.",
  },
};
