# Imágenes de stock (Magnific)

Decisión del cliente: **no generar imágenes con IA**; usar solo fotografías de
stock (Magnific/Freepik, `stock_search` + `stock_download`, licencia gratuita, sin
IA) o fotos reales del cliente.

Excepción (diciembre de 2026): los artículos de fechas de Canarias (`fecha-*`)
usan fotos generadas con IA en Magnific, porque no hay stock que las represente.
Llevan `aiImage: true` y muestran la nota «Imagen generada con IA».

## Estado (diciembre de 2026)

Sustituidas con fotos de stock propias, cada una distinta:

- Servicios (`stock/products/`): video-guide, menu-pos-sync, email-marketing,
  seo-geo-llmo, ad-campaigns, web-maintenance, data-protection y
  system-integrations (ya no repite la de industria y logística).
- Sectores (`stock/industries/`): los 12, incluida agricultura.
- Casos (`stock/cases/`): el-capricho, bombay-babu, el-puertito, ireauto,
  ctr-mecanica, braut y etiquetas-canarias.
- «Quiénes somos»: `about-team.webp` (equipo conversando alrededor de una mesa).

Los textos alternativos están en `src/content/image-alts.ts` (casos incluidos) y,
para «Quiénes somos», en `src/about/copy.ts`.

## Mejoras opcionales

- Casos: sustituir la foto de stock por una captura real de la web del cliente o
  una foto del negocio con su permiso.
- «Quiénes somos»: foto real del equipo o del estudio.

## Cómo sustituir una imagen

Formato `.webp`, 1600 × 1067 px (3:2; la de «Quiénes somos», 1000 × 1000), mismo
nombre de archivo. Ruta base: `public/sites/retuertographicdesign/images/stock/`.
Al sustituir un archivo en su ruta no hace falta tocar código; las variantes se
generan en el build. Actualiza también su texto alternativo en ES/EN/DE.
