# Migración al dominio propio

**Dominio activo (diciembre de 2026):** https://retuertographicdesign.com
(DNS en SiteGround apuntando a GitHub Pages, dominio personalizado y HTTPS
forzado en GitHub). Antes se publicaba en https://retuertographic.github.io/retuertogra/.
El despliegue (`.github/workflows/deploy-pages.yml`) toma la dirección base y el
origen de la configuración de GitHub Pages, así que al poner un dominio propio
**no hay que cambiar código**: canonical, hreflang, sitemap, robots.txt,
llms.txt, datos estructurados e imágenes de compartir se regeneran solos con el
dominio nuevo en el siguiente despliegue.

## Decisiones tomadas

1. **Tienda**: WooCommerce pasa a `https://shop.retuertographicdesign.com`.
   Cuando la tienda esté allí, crear la variable del repositorio `WOO_ORIGIN`
   con esa dirección (Settings → Secrets and variables → Actions → Variables) y
   volver a desplegar: botones de compra, carrito y redirecciones de la tienda
   apuntarán al subdominio. Hasta entonces siguen en `retuertographicdesign.com`.
2. **Direcciones antiguas**: páginas de redirección estáticas, generadas en cada
   despliegue por `scripts/redirects.mjs` (canonical + meta refresh). Cubren los
   servicios, «sobre nosotros» (las antiguas /about-us-2/ y /about-us-3/ van a la nueva página /about-us/), contacto y citas (EN y ES) y las páginas de
   WooCommerce (carrito, pago, cuenta, productos). Las legales, `/shop/`,
   `/blog/`, `/faq/` y `/case-studies/` ya conservan su dirección. El contenido de
   demostración del tema antiguo se deja en 404 a propósito.
   - Si el dominio de la web y `WOO_ORIGIN` coinciden, el script omite las
     redirecciones de la tienda para no crear bucles: **configura `WOO_ORIGIN`
     antes de migrar**.

## Antes de migrar: la tienda en el subdominio

**Hecho (diciembre de 2026).** La tienda funciona en
`https://shop.retuertographicdesign.com` (productos, categorías, carrito, pago y
cuenta comprobados) y ese es ya el valor por defecto de la tienda en el código
(`src/config/site.ts` y `scripts/redirects.mjs`); la variable del repositorio
`WOO_ORIGIN` solo hace falta para cambiarlo.

## Pasos el día de la migración

1. **DNS** del dominio (gestionado en **SiteGround**: Site Tools → Dominio →
   Editor de zona DNS). Sustituir los A de `@` y `www` (35.214.233.145) por los
   A/AAAA de GitHub Pages (185.199.108-111.153 y 2606:50c0:8000-8003::153) y un
   CNAME `www` → `retuertographic.github.io`. No tocar `shop`, MX ni TXT de correo.
2. **GitHub** → Settings → Pages → Custom domain: escribir el dominio y activar
   «Enforce HTTPS» cuando el certificado esté listo.
3. Lanzar el despliegue (push a `main` o «Run workflow»). Comprobar:
   - `https://<dominio>/robots.txt`, `/sitemap.xml`, `/llms.txt`
     (ahora sí en la raíz, donde los buscan los robots);
   - que el canonical de las páginas usa el dominio nuevo.
4. **Search Console**:
   - Propiedad de dominio (recomendado): verificación por registro TXT en el DNS.
   - O propiedad por prefijo de URL con etiqueta meta: copiar el código en la
     variable del repositorio `GOOGLE_SITE_VERIFICATION` (Settings → Secrets and
     variables → Actions → Variables) y volver a desplegar.
   - Enviar `https://<dominio>/sitemap.xml`.
   - Si cambia de dominio respecto a una propiedad antigua: «Cambio de dirección».
5. **Bing Webmaster Tools**: importar desde Search Console, o verificar con la
   variable `BING_SITE_VERIFICATION`, y enviar el sitemap.
6. **Google Business Profile**: actualizar la web del perfil.
7. Revisar en Search Console (Mejoras) los datos estructurados: Preguntas
   frecuentes, Productos, Ruta de navegación, Artículos.
