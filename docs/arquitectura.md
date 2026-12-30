# Arquitectura del sitio

Web principal y tienda en un único proyecto Next.js (exportación estática a GitHub Pages).

## Rutas

| Idioma | Web principal | Servicios | Contacto | Catálogo (Tienda) |
|---|---|---|---|---|
| Inglés (base) | `/` | `/services/…` | `/contact/` | `/shop/catalogue/` |
| Español | `/es/` | `/servicios/…` | `/contacto/` | `/tienda/catalogo/` |
| Alemán | `/de/` | `/leistungen/…` | `/kontakt/` | `/laden/katalog/` |

Cada servicio tiene una sola página, en Servicios; el catálogo de Tienda enlaza a ella. Un producto que no sea un
servicio iría solo en Tienda. Las direcciones anteriores (`/tienda/<categoría>/…`) redirigen: `scripts/redirects.mjs`.

Cada idioma tiene su propio `<html lang>`. `src/app/(en)` sirve `/` y `src/app/(i18n)/[segment]` el resto: el
primer segmento de la URL (`es`, `servicios`, `tienda`…) decide idioma y área según `src/i18n/config.ts`.

## Dónde se cambia cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Menú, cabecera, pie y portada (textos) | `src/i18n/dictionaries/{en,es,de}.ts` |
| Diseño de la cabecera / pie (todas las páginas) | `src/components/layout/site-header.tsx`, `site-footer.tsx` |
| Menú y panel de Servicios (ordenador y móvil) | `src/components/layout/main-menu.ts`; columnas en `menuGroups` (`src/shop/catalog.ts`) |
| Filtros y orden del catálogo | `src/components/shop/catalog-browser.tsx` |
| Tiendas online: textos generales y grupos | `src/stores/copy.ts` |
| Tiendas online: las 96 funciones | `src/stores/content/{es,en,de}.json` y `features.json` (grupo y página propia) |
| Precios, imágenes, productos de WooCommerce | `src/shop/catalog.ts` |
| Textos de la tienda (categorías, productos, botones) | `src/shop/i18n/{en,es,de}.ts` |
| Email, teléfonos, WhatsApp, WooCommerce, formularios CRM, reservas | `src/config/site.ts` |
| Textos legales y FAQ | `src/content/legal/{en,es,de}/*.md` (Markdown) |
| URL, título y descripción de cada página legal | `src/legal/registry.ts` |

## Tareas habituales

- **Añadir un producto:** añade su id en `productIds` (`src/shop/types.ts`), su entrada en `src/shop/catalog.ts`
  y sus textos en los tres archivos de `src/shop/i18n/`. `npm run typecheck` avisa si falta alguno.
- **Añadir una función de tienda online:** su id y grupo en `src/stores/content/features.json`, sus textos en los tres
  JSON de idioma y su ilustración (1200×900) en `public/…/images/stores/<id>.webp`. Con `page` (slug por idioma) y los
  textos `page` tiene página propia; sin ellos es una ficha desplegable. Las ilustraciones las suministra Rick y se usan tal cual.
- **Visor 3D / realidad aumentada en un producto:** guarda el modelo (`.glb`, en metros y a tamaño real) en
  `public/sites/retuertographicdesign/models/` y añade `model: "…"` al producto en `catalog.ts` (ejemplo: `viewer-3d`).
  Con `modelDownloads` aparece el botón «Descargar modelo 3D» (GLB, USDZ, OBJ en ZIP, STL); sin él no se muestra.
  La foto del producto se usa mientras carga. Componente: `src/components/shop/model-viewer.tsx`; textos:
  `src/shop/viewer-copy.ts` (la línea `hint` describe el roll-up: cámbiala si añades otro modelo).
- **Personalizador (`product-customiser`):** demo abierta. Aquí solo está compilado
  (`public/…/mockups/customiser.*.js`); el código fuente se guarda en un repositorio privado y no debe subirse a este.
  Lo carga `src/components/shop/product-customiser.tsx` y se muestra en la ficha con `demo: "customiser"`.
- **Dónde pueden funcionar las herramientas** (DTF, visor 3D y personalizador): lista `HOSTS` en
  `src/components/shop/tool-guard.tsx`. Al instalar una a un cliente, añade su dominio. El personalizador lleva su propia copia, ya compilada.
- **Archivos de los visitantes:** se validan en `src/lib/image-file.ts` (formato real, peso y píxeles antes de abrirlos).
- **Maquetador DTF (`dtf-builder`):** herramienta propia, hecha desde cero. Interfaz en `src/components/dtf/dtf-studio.tsx`;
  distribución, imagen, exportación PNG y textos en `src/dtf/`. Se muestra en la ficha con `demo: "dtf"` en `catalog.ts`.
  Todo se procesa en el navegador; no hay servidor ni subida de archivos.
- **Enlazar la compra con WooCommerce:** en el producto de `catalog.ts`, añade
  `woo: [{ slug: "<slug-del-producto-en-woocommerce>", amount: 99 }]`. Aparece el botón «Comprar ahora».
- **Formularios:** contacto, presupuesto (pop-up) y reserva de reunión (pop-up) envían la solicitud
  solo por WhatsApp, con el mensaje ya redactado (`src/components/contact/`). No hay CRM ni envío por
  email; el chat del CRM está desactivado (`LIVE_CHAT_WIDGET_URL = null` en `src/config/site.ts`).
  Al enviar, la pestaña pasa a la página de gracias (`/es/gracias/`, `/thank-you/`, `/de/danke/`,
  noindex y fuera del sitemap) con `?f=quote|contact|booking`; es la URL de conversión de Google Ads
  y envía a GA4 el evento `whatsapp_form_submit` (`src/thanks/`, `src/components/thanks/`).
- **Analítica:** GA4 (`G-STTV1FNKY7`) y Google Tag Manager (`GTM-MTMBWTLR`) en `src/analytics/gtm.ts`,
  cargados solo con consentimiento («Estadísticas» / «Marketing») y Consent Mode v2. No añadir otra
  etiqueta de GA4 con el mismo ID dentro de GTM (duplicaría las visitas).
- **Añadir un idioma:** añádelo en `src/i18n/config.ts` (con sus segmentos de URL) y crea su diccionario en
  `src/i18n/dictionaries/` y sus textos en `src/shop/i18n/`. TypeScript señala todo lo que falta.

## Páginas legales

Privacidad, términos, cumplimiento, FAQ, aviso legal y cookies se escriben en Markdown, un archivo por idioma
(`src/content/legal/<idioma>/<página>.md`). En inglés y español conservan las URL de la web WordPress
(`/privacy-policy/`, `/es/cumplimiento/`…); en alemán usan URL propias (`/de/impressum/`…). Las páginas
traducidas muestran un aviso de que prevalece la versión en español (`translated: true` en el registro).
En la FAQ, cada pregunta es un título `###` y su respuesta el párrafo siguiente: así se generan los datos
estructurados `FAQPage`.

## SEO

Cada página genera título, descripción, canonical, `hreflang` y Open Graph. Las fichas incluyen datos
estructurados (`Service`, `Offer`, `BreadcrumbList`) y la portada de la tienda `Organization`. `sitemap.xml` y
`robots.txt` se generan en cada build.

## Publicar

`git push` a `main` → GitHub Actions compila y publica en GitHub Pages (`.github/workflows/deploy-pages.yml`).
