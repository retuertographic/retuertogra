# Imágenes provisionales: sustituir con Magnific

Se alcanzó el límite de descargas de stock de Magnific (diciembre de 2026).
Decisión del cliente: **no generar imágenes con IA**; usar fotos ya existentes,
un icono o un placeholder hasta poder volver a usar el conector de Magnific
(`stock_search` + `stock_download`, fotografías, no iconos).

Formato: `.webp`, unos 1200 px de ancho, mismo nombre de archivo. Al sustituir un
archivo en su ruta no hace falta tocar código.

Ruta base: `public/sites/retuertographicdesign/images/stock/`

## Servicios con foto provisional (fotos propias del sitio)

`products/<id>.webp`:

- `video-guide`: videoguía
- `menu-pos-sync`: sincronización de carta y TPV
- `email-marketing`: email marketing
- `seo-geo-llmo`: SEO, GEO y LLMO
- `ad-campaigns`: campañas de publicidad
- `web-maintenance`: mantenimiento web
- `data-protection`: protección de datos

## Sectores (copias provisionales de otras fotos de stock)

`industries/<id>.webp`, una foto propia por sector:

graphic-arts (artes gráficas), workshops (talleres), agriculture (agricultura;
hoy usa la imagen de fondo del CTA), hospitality (hostelería), tourism
(turismo), retail (comercio), health (salud), advisory (asesorías), insurance
(seguros), public-sector (administración pública), industry-logistics
(industria y logística), associations (asociaciones).

## Casos de éxito (hoy usan la foto de su sector)

`cases/<id>.webp` (la carpeta aún no existe; el código la usa en cuanto aparece
el archivo): `el-capricho`, `bombay-babu`, `el-puertito` y, cuando se publiquen,
`ireauto`, `ctr-mecanica`, `braut`, `etiquetas-canarias`. Preferible captura real
de la web del cliente o foto del negocio con su permiso; si no, foto de stock.

## Página «Quiénes somos»

Hoy usa `expertise-creative.webp` (manos con un móvil), en
`src/components/about/about-page.tsx` (constante `IMAGE`). Ideal: foto real del
equipo o del estudio; si no, una de stock sobre comunicación entre personas.

## Fotos que no encajan con su tema (prioridad al sustituir)

- `industries/agriculture`: carretera hacia montañas volcánicas, sin actividad agrícola.
- `products/menu-pos-sync`: capturas de boletines de correo, no carta ni TPV.
- `products/seo-geo-llmo`: compra online con tarjeta.
- `products/video-guide`: arco de roca en la costa.

## Fotos repetidas

Cada sector usa hoy una foto que ya aparece en otra parte (artículo, categoría o
servicio); `products/system-integrations` repite la de `industries/industry-logistics`.

Los textos alternativos (`src/content/image-alts.ts`) describen la foto actual:
al sustituir una imagen, actualiza también su entrada en ES/EN/DE.
