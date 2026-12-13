import type { IndustriesUi, IndustryCopy, IndustryId } from "../types";

export const ui: IndustriesUi = {
  nav: "Industrias",
  eyebrow: "Soluciones por sector",
  title: "Industrias",
  intro:
    "Cada sector tiene sus propios cuellos de botella. Aquí verás, sector por sector, qué podemos automatizar, digitalizar y mejorar en tu empresa con nuestros servicios. Conectando experiencias: conocemos diferentes sectores, pero cada negocio tiene sus particularidades, así que lo valoramos mano a mano contigo.",
  challengesTitle: "Retos habituales del sector",
  helpTitle: "Cómo te ayudamos",
  servicesTitle: "Servicios recomendados",
  casesTitle: "Casos de éxito del sector",
  viewSector: "Ver soluciones",
  viewService: "Ver servicio",
  homeTitle: "Soluciones para tu sector",
  homeIntro: "Conocemos diferentes sectores y modelos de negocio. Elige tu actividad y descubre qué podemos hacer por tu empresa.",
  viewAll: "Ver todas las industrias",
  ctaTitle: "¿Tu sector no aparece?",
  ctaBody: "Trabajamos con empresas de todo tipo. Cuéntanos cómo funciona la tuya y te proponemos por dónde empezar.",
};

export const industries: Record<IndustryId, IndustryCopy> = {
  "graphic-arts": {
    slug: "artes-graficas",
    name: "Artes gráficas e imprentas",
    short: "Presupuestos con precio cerrado al momento y pedidos sin idas y venidas.",
    intro:
      "En una imprenta, cada presupuesto depende de medidas, materiales, tiradas y acabados. Calcularlo a mano ocupa horas del equipo y hace esperar al cliente. Automatizamos ese proceso para que quien solicita un trabajo reciba un precio final cerrado y pueda hacer el pedido sin llamadas ni correos intermedios.",
    challenges: [
      "Presupuestos que se calculan a mano y tardan horas o días en llegar al cliente.",
      "Archivos que llegan por correo, WhatsApp o memoria USB, sin un circuito ordenado.",
      "Pedidos repetidos que hay que volver a presupuestar desde cero.",
      "Facturas y albaranes de proveedores que se transcriben a mano.",
    ],
    help: [
      {
        title: "Configurador de presupuestos con precio cerrado",
        body: "El cliente elige producto, medidas, papel, tirada y acabados, y el sistema aplica tus tarifas para darle el precio final al instante. Tú decides las reglas; el cálculo se hace solo.",
        product: "system-integrations",
      },
      {
        title: "Web con pedido y subida de archivos",
        body: "Una web donde el cliente encarga, adjunta sus archivos y recibe la confirmación, con el pedido registrado en tu sistema.",
        product: "custom-website",
      },
      {
        title: "Atención automática por WhatsApp",
        body: "Respuestas inmediatas a las preguntas de siempre (plazos, formatos, estado del pedido) y paso a una persona cuando hace falta.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Facturas y albaranes de proveedores sin teclear",
        body: "Lectura automática de los documentos de papel, tintas o transportes y volcado de sus datos en tu hoja de cálculo o programa de gestión.",
        product: "invoice-automation",
      },
    ],
    metaDescription:
      "Automatización de presupuestos con precio cerrado, pedidos online y gestión de archivos para imprentas y empresas de artes gráficas.",
  },
  workshops: {
    slug: "talleres",
    name: "Talleres de vehículos",
    short: "Recepción online de vehículos integrada con tus sistemas, sin sustituirlos.",
    intro:
      "Un taller pierde mucho tiempo al teléfono y en el mostrador: citas, datos del vehículo, fotos de los daños, avisos al cliente. Digitalizamos la recepción y la comunicación para que todo llegue ordenado y se integre con los programas que ya usas, sin obligarte a cambiarlos.",
    challenges: [
      "El teléfono interrumpe el trabajo en el taller todo el día.",
      "Los datos del vehículo y del cliente se toman a mano y a veces se pierden.",
      "Fotos y presupuestos repartidos entre móviles, papeles y correos.",
      "Clientes que llaman una y otra vez para saber si su coche está listo.",
    ],
    help: [
      {
        title: "Recepción online de vehículos",
        body: "Un formulario en tu web donde el cliente deja sus datos, los del vehículo y el motivo de la visita antes de llegar. La información entra en tus sistemas actuales mediante una integración, sin necesidad de sustituirlos.",
        product: "bodyshop-app",
      },
      {
        title: "App para el taller de chapa y pintura",
        body: "Registro de cada reparación con fotos, presupuesto y estado, accesible desde el móvil o la tableta en la propia nave.",
        product: "bodyshop-app",
      },
      {
        title: "Agente de voz para las llamadas",
        body: "Atiende las llamadas cuando el equipo está ocupado, toma los datos, da citas y deja cada conversación registrada.",
        product: "voice-agent",
      },
      {
        title: "Avisos al cliente por WhatsApp",
        body: "El cliente recibe el estado de su vehículo y resuelve dudas frecuentes sin tener que llamar.",
        product: "whatsapp-chatbot",
      },
    ],
    metaDescription:
      "Recepción online de vehículos, app para talleres de chapa y pintura, agente de voz y WhatsApp para talleres mecánicos.",
  },
  agriculture: {
    slug: "agricultura",
    name: "Agricultura y cooperativas",
    short: "Cuaderno de campo digital, trazabilidad y menos papeleo en la explotación.",
    intro:
      "El campo tiene cada vez más obligaciones de registro: tratamientos, abonados, riegos, cosechas y su trazabilidad. Desarrollamos herramientas pensadas para usarse en el tajo, desde el móvil, que convierten ese papeleo en registros ordenados y listos para presentar.",
    challenges: [
      "Cuadernos de explotación en papel que se rellenan de memoria.",
      "Nuevas exigencias de registro digital con códigos y formatos oficiales.",
      "Técnicos de cooperativa que dedican semanas a pasar datos a limpio.",
      "Información de fincas, cultivos e inventario repartida en varios sitios.",
    ],
    help: [
      {
        title: "Cuaderno de campo digital",
        body: "Registro de tratamientos, abonados, riegos y cosechas desde el móvil, con comprobación de dosis y plazos, y generación del cuaderno oficial. Es lo que hicimos con CuaderCampo.",
        product: "custom-apps",
      },
      {
        title: "Aplicaciones a medida para cooperativas",
        body: "Herramientas para que socios y técnicos compartan datos sin duplicar trabajo: fincas, parcelas, entregas o incidencias.",
        product: "custom-apps",
      },
      {
        title: "Integración con tus sistemas",
        body: "Conexión con hojas de cálculo, programas de gestión o plataformas externas para que los datos no se copien a mano.",
        product: "system-integrations",
      },
      {
        title: "Web y visibilidad para la explotación o la marca",
        body: "Web clara para tus productos o servicios y presencia en buscadores y asistentes de IA.",
        product: "seo-geo-llmo",
      },
    ],
    highlight: {
      title: "CuaderCampo",
      body: "Cuaderno de campo digital para agricultores y cooperativas, preparado para el SIEX: anota tratamientos, abonados, riegos y cosechas desde el móvil, incluso por voz con IA, y genera el cuaderno oficial.",
      href: "https://cuadercampo.com/",
    },
    metaDescription:
      "Cuaderno de campo digital, aplicaciones para cooperativas e integraciones para explotaciones agrícolas.",
  },
  hospitality: {
    slug: "restauracion",
    name: "Restauración y hostelería",
    short: "Carta sincronizada con el TPV, reservas y atención automática.",
    intro:
      "En un restaurante, cada minuto cuenta en servicio. Conectamos tu carta, tu TPV y tus canales de reserva para que los precios coincidan en todas partes, las reservas lleguen ordenadas y el equipo no tenga que atender el teléfono en plena hora punta.",
    challenges: [
      "Precios distintos en la web, la carta digital y el TPV.",
      "Reservas por teléfono que interrumpen el servicio.",
      "Clientes extranjeros que necesitan la carta en su idioma.",
      "Poco tiempo para mantener las redes sociales activas.",
    ],
    help: [
      {
        title: "Carta y TPV sincronizados",
        body: "La carta digital y la web se actualizan desde el TPV: un cambio de precio o un plato agotado se refleja en todos los canales.",
        product: "menu-pos-sync",
      },
      {
        title: "Reservas por teléfono con IA",
        body: "Un agente de voz atiende las llamadas, consulta la disponibilidad y registra la reserva.",
        product: "voice-agent",
      },
      {
        title: "Formularios y pedidos por WhatsApp",
        body: "Reservas, pedidos y consultas desde la web llegan a tu WhatsApp con el mensaje ya redactado.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Contenido para redes sociales",
        body: "Planificación, diseño y publicación de contenido para que tu local se vea vivo en redes.",
        product: "social-content",
      },
    ],
    metaDescription:
      "Carta digital sincronizada con el TPV, reservas por teléfono con IA, WhatsApp y redes sociales para restaurantes y bares.",
  },
  tourism: {
    slug: "turismo",
    name: "Turismo y alojamiento",
    short: "Guías geolocalizadas, localización de vehículos y atención en varios idiomas.",
    intro:
      "El turismo vive de la experiencia del visitante y de responder rápido, en su idioma. Creamos guías y contenidos geolocalizados, sistemas de localización para flotas y excursiones, y canales de atención automáticos para alojamientos y empresas de actividades.",
    challenges: [
      "Visitantes que necesitan información en varios idiomas a cualquier hora.",
      "Rutas y excursiones difíciles de explicar sin apoyo visual.",
      "Vehículos de alquiler o de excursiones sin control de ubicación.",
      "Dependencia de plataformas externas para conseguir clientes.",
    ],
    help: [
      {
        title: "Guía de vídeos geolocalizada",
        body: "Vídeos y contenidos que se muestran según el lugar donde está el visitante, ideales para rutas, museos o municipios.",
        product: "video-guide",
      },
      {
        title: "Localización de vehículos con CanaryGPS",
        body: "Seguimiento de la flota, historial de recorridos e informes para empresas de alquiler o de excursiones.",
        product: "canarygps",
      },
      {
        title: "Atención automática en varios idiomas",
        body: "Respuestas por WhatsApp y web a las preguntas frecuentes de huéspedes y clientes, de día y de noche.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Visibilidad propia en buscadores e IA",
        body: "Posicionamiento para que te encuentren directamente, sin depender solo de intermediarios.",
        product: "seo-geo-llmo",
      },
    ],
    metaDescription:
      "Guías de vídeo geolocalizadas, localización de vehículos, atención multidioma y SEO para empresas turísticas y alojamientos.",
  },
  retail: {
    slug: "comercio",
    name: "Comercio y alimentación",
    short: "Tienda online, email marketing y redes para vender más allá del mostrador.",
    intro:
      "Una tienda física puede vender todos los días del año también en internet. Te ayudamos a tener una web o tienda online cuidada, a mantener el contacto con tus clientes y a que te encuentren cuando buscan lo que vendes.",
    challenges: [
      "Ventas limitadas al horario y al paso de clientes por la tienda.",
      "Catálogo sin fotos ni descripciones atractivas en internet.",
      "Clientes que compran una vez y no vuelven.",
      "Poca presencia en Google frente a grandes plataformas.",
    ],
    help: [
      {
        title: "Web o tienda online a medida",
        body: "Catálogo con fotos y fichas cuidadas, rápido y adaptado al móvil, con pedidos por web o WhatsApp.",
        product: "custom-website",
      },
      {
        title: "Email marketing",
        body: "Campañas a tus clientes con novedades y ofertas, con segmentación e informes de resultados.",
        product: "email-marketing",
      },
      {
        title: "Redes sociales",
        body: "Contenido constante y profesional para mostrar tus productos y tu día a día.",
        product: "social-content",
      },
      {
        title: "Posicionamiento local",
        body: "Ficha de empresa, SEO y presencia en asistentes de IA para que te encuentren en tu zona.",
        product: "seo-geo-llmo",
      },
    ],
    metaDescription: "Tiendas online, email marketing, redes sociales y SEO local para comercios y empresas de alimentación.",
  },
  health: {
    slug: "salud",
    name: "Salud y clínicas",
    short: "Citas atendidas al teléfono, recordatorios y datos protegidos.",
    intro:
      "En una clínica, el teléfono y la gestión de citas consumen buena parte del día del equipo. Automatizamos la atención y la comunicación con los pacientes cuidando especialmente la protección de sus datos.",
    challenges: [
      "Llamadas perdidas mientras se atiende a pacientes.",
      "Citas olvidadas o canceladas a última hora.",
      "Preguntas repetidas sobre horarios, precios o preparación.",
      "Obligaciones estrictas de protección de datos de salud.",
    ],
    help: [
      {
        title: "Agente de voz para citas",
        body: "Atiende las llamadas, propone huecos, registra la cita y pasa a una persona los casos que lo requieren.",
        product: "voice-agent",
      },
      {
        title: "WhatsApp para pacientes",
        body: "Respuestas a las preguntas frecuentes y solicitudes ordenadas, con derivación al equipo.",
        product: "whatsapp-chatbot",
      },
      {
        title: "Web de la clínica",
        body: "Servicios, equipo y solicitud de cita en una web clara, rápida y accesible.",
        product: "custom-website",
      },
      {
        title: "Protección de datos",
        body: "Documentación y registros al día con una plataforma sencilla y acompañamiento.",
        product: "data-protection",
      },
    ],
    metaDescription: "Agente de voz para citas, WhatsApp para pacientes, webs y protección de datos para clínicas y centros de salud.",
  },
  advisory: {
    slug: "asesorias",
    name: "Asesorías, gestorías y despachos",
    short: "Menos documentos a mano y más tiempo para asesorar.",
    intro:
      "Asesorías y despachos manejan a diario facturas, documentos y consultas de muchos clientes. Automatizamos la lectura de documentos y el seguimiento de cada cliente para que el equipo dedique su tiempo a lo que aporta valor.",
    challenges: [
      "Facturas y documentos que llegan en papel, foto o PDF y se teclean a mano.",
      "Consultas de clientes repartidas entre correo, teléfono y WhatsApp.",
      "Captación de clientes nuevos que depende solo del boca a boca.",
      "Gran responsabilidad sobre datos personales de terceros.",
    ],
    help: [
      {
        title: "Lectura automática de facturas",
        body: "Extracción de proveedor, fechas, importes e impuestos y volcado en Excel, CSV o tu programa.",
        product: "invoice-automation",
      },
      {
        title: "Chat CRM",
        body: "Todas las conversaciones y el seguimiento de cada cliente en un único panel compartido por el equipo.",
        product: "chat-crm",
      },
      {
        title: "Web profesional",
        body: "Servicios explicados con claridad y formularios de contacto conectados a tu CRM.",
        product: "custom-website",
      },
      {
        title: "Protección de datos",
        body: "Plataforma para mantener la documentación y los registros al día.",
        product: "data-protection",
      },
    ],
    metaDescription: "Automatización de facturas, Chat CRM, webs y protección de datos para asesorías, gestorías y despachos.",
  },
  insurance: {
    slug: "seguros",
    name: "Seguros y servicios financieros",
    short: "Webs que explican productos complejos y captan solicitudes.",
    intro:
      "Los seguros y los servicios financieros son productos difíciles de explicar. Creamos webs con contenidos claros, diccionarios de términos y formularios conectados a tu CRM para que el cliente entienda y pida información sin barreras.",
    challenges: [
      "Productos con muchos términos técnicos que generan dudas.",
      "Solicitudes de presupuesto que llegan incompletas o se pierden.",
      "Necesidad de contenidos actualizados que generen confianza.",
      "Competencia muy fuerte en buscadores.",
    ],
    help: [
      {
        title: "Web con blog y diccionario",
        body: "Contenidos prácticos y un diccionario de términos enlazado desde los artículos, como hicimos para Retuerto y Asociados.",
        product: "custom-website",
      },
      {
        title: "Formularios conectados al CRM",
        body: "Cada solicitud llega completa a tu panel, con seguimiento comercial.",
        product: "chat-crm",
      },
      {
        title: "Posicionamiento SEO, GEO y LLMO",
        body: "Visibilidad en Google y en las respuestas de los asistentes de IA.",
        product: "seo-geo-llmo",
      },
      {
        title: "Email marketing",
        body: "Comunicaciones periódicas con clientes: renovaciones, novedades y consejos.",
        product: "email-marketing",
      },
    ],
    metaDescription: "Webs con blog y diccionario, formularios conectados al CRM, SEO y email marketing para corredurías y servicios financieros.",
  },
  "public-sector": {
    slug: "administracion-publica",
    name: "Ayuntamientos y administración pública",
    short: "Incidencias ciudadanas, guías del municipio y webs accesibles.",
    intro:
      "Los ayuntamientos y entidades públicas necesitan canales sencillos para que los vecinos comuniquen problemas y consulten información. Desarrollamos aplicaciones de incidencias, guías geolocalizadas y webs pensadas para cualquier ciudadano.",
    challenges: [
      "Avisos de vecinos que llegan por teléfono o en persona, sin seguimiento.",
      "Dificultad para saber qué incidencias están abiertas y quién se encarga.",
      "Información turística o municipal dispersa.",
      "Exigencias de accesibilidad y transparencia.",
    ],
    help: [
      {
        title: "App de incidencias ciudadanas",
        body: "Los vecinos comunican incidencias geolocalizadas con fotos, y el ayuntamiento las gestiona y publica su estado.",
        product: "citizen-incidents",
      },
      {
        title: "Guía de vídeos geolocalizada del municipio",
        body: "Contenidos turísticos y culturales que aparecen según el lugar donde está el visitante.",
        product: "video-guide",
      },
      {
        title: "Aplicaciones a medida",
        body: "Herramientas internas para gestionar trámites, servicios o equipos de trabajo.",
        product: "custom-apps",
      },
      {
        title: "Mantenimiento web",
        body: "Webs institucionales actualizadas, seguras y con copias de seguridad.",
        product: "web-maintenance",
      },
    ],
    metaDescription: "Apps de incidencias ciudadanas, guías geolocalizadas, aplicaciones a medida y mantenimiento web para ayuntamientos.",
  },
  "industry-logistics": {
    slug: "industria-logistica",
    name: "Industria, logística y servicios técnicos",
    short: "Flotas localizadas, sistemas conectados y documentos sin teclear.",
    intro:
      "En la industria y la logística, la información viaja entre almacén, vehículos, oficina y clientes. Conectamos esos puntos para que los datos fluyan solos y sepas en todo momento dónde está cada vehículo y en qué punto está cada pedido.",
    challenges: [
      "Vehículos y técnicos en ruta sin visibilidad de su ubicación.",
      "Datos copiados a mano entre el ERP, hojas de cálculo y correo.",
      "Albaranes y facturas en papel que retrasan la administración.",
      "Webs lentas o desactualizadas que no transmiten la capacidad real de la empresa.",
    ],
    help: [
      {
        title: "Localización de flotas con CanaryGPS",
        body: "Ubicación de vehículos, historial de recorridos e informes para planificar mejor.",
        product: "canarygps",
      },
      {
        title: "Integraciones entre sistemas",
        body: "ERP, CRM, almacén y hojas de cálculo conectados para que los datos no se dupliquen.",
        product: "system-integrations",
      },
      {
        title: "Albaranes y facturas automatizados",
        body: "Lectura con IA de los documentos y volcado de sus datos en tus sistemas.",
        product: "invoice-automation",
      },
      {
        title: "Web rápida y mantenida",
        body: "Optimización y mantenimiento para que tu web cargue rápido y funcione siempre.",
        product: "web-maintenance",
      },
    ],
    metaDescription: "Localización de flotas, integraciones entre sistemas, automatización de albaranes y webs para industria y logística.",
  },
  associations: {
    slug: "asociaciones",
    name: "Asociaciones, eventos y entidades",
    short: "Socios, eventos y comunicación sin complicaciones.",
    intro:
      "Asociaciones, clubes y entidades sociales necesitan comunicar, captar socios y organizar eventos con pocos recursos. Creamos webs y canales sencillos que facilitan las altas, la difusión y la participación.",
    challenges: [
      "Altas de socios en papel o por correo, difíciles de gestionar.",
      "Eventos que hay que difundir con poco presupuesto.",
      "Voluntarios con poco tiempo para la comunicación.",
      "Información desactualizada en distintos canales.",
    ],
    help: [
      {
        title: "Web con alta de socios",
        body: "Fichas descargables y formularios que envían la solicitud ya redactada por WhatsApp o correo.",
        product: "custom-website",
      },
      {
        title: "Redes sociales",
        body: "Calendario de publicaciones y diseño de piezas para eventos y actividades.",
        product: "social-content",
      },
      {
        title: "Email marketing",
        body: "Boletines para socios y simpatizantes con las novedades de la entidad.",
        product: "email-marketing",
      },
      {
        title: "Campañas de difusión",
        body: "Publicidad segmentada en redes para dar a conocer eventos y campañas.",
        product: "ad-campaigns",
      },
    ],
    metaDescription: "Webs con alta de socios, redes sociales, email marketing y campañas para asociaciones y entidades.",
  },
};
