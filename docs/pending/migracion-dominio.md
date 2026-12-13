# Migración al dominio propio

Hoy la web se publica en https://retuertographic.github.io/retuertogra/.
El despliegue (`.github/workflows/deploy-pages.yml`) toma la dirección base y el
origen de la configuración de GitHub Pages, así que al poner un dominio propio
**no hay que cambiar código**: canonical, hreflang, sitemap, robots.txt,
llms.txt, datos estructurados e imágenes de compartir se regeneran solos con el
dominio nuevo en el siguiente despliegue.

## Antes de migrar (decisiones)

1. **Dominio**: ¿`retuertographicdesign.com` o un subdominio (p. ej. `www.`)?
2. **WordPress y WooCommerce**: hoy viven en `retuertographicdesign.com`, y los
   botones de compra y el carrito enlazan allí (`WOO_ORIGIN` en
   `src/config/site.ts`). Si la web nueva ocupa ese dominio, la tienda tiene que
   pasar a un subdominio (p. ej. `tienda.retuertographicdesign.com`) y fijar
   `NEXT_PUBLIC_WOO_ORIGIN` con esa dirección.
3. **Direcciones antiguas**: GitHub Pages no admite redirecciones 301 de
   servidor. Para conservar el posicionamiento de las URLs de WordPress que
   cambian de dirección se pueden generar páginas de redirección (canonical +
   meta refresh) o servir la web detrás de un proxy/CDN con reglas 301
   (p. ej. Cloudflare). Hace falta la lista de URLs antiguas con tráfico
   (Search Console → Páginas).

## Pasos el día de la migración

1. **DNS** del dominio: registros A/AAAA a GitHub Pages y CNAME `www`
   (skill `dns-github-pages-stackcp` para StackCP).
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
