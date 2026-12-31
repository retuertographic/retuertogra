# Header con idioma y carrito nativos

Una fila con cuatro widgets: HTML (logo y menú), **WPML Language Switcher**, **Menu Cart** de Elementor Pro y HTML (buscador, presupuesto y menú móvil).

## Montarlo
1. Templately > Theme Builder > **RetailHut Header** (inglés) > Edit With Elementor.
2. Icono de carpeta > Mis plantillas > importar `header-nativo-en.json` > Insertar.
3. Borra la sección antigua, la que tiene el widget HTML, y publica.
4. Haz lo mismo en el header en español con `header-nativo-es.json`.
5. WP Rocket > Clear Cache.

Edita solo el contenido con Elementor. Si guardas las condiciones del header, hazlo con el panel en **English** (ver la guía de la tienda).

## Qué cambia
- **Idioma:** lo pinta WPML y muestra el otro idioma, enlazado a la misma página traducida.
- **Carrito:** el de WooCommerce, con el número de productos y panel lateral.
- **Inicio y logo:** inglés a `retuertographicdesign.com/` y español a `retuertographicdesign.com/es/`.

## «Home» de las migas de pan
En WooCommerce apunta a la tienda. Para llevarlo a la web principal, añade `migas-home.php` en Code Snippets y actívalo.

Para regenerar los archivos: `node scripts/elementor-header.mjs`.

## Menú de Servicios
El panel de cuatro columnas sale del menú de la web. Tras cambiar los servicios: compila la web y ejecuta
`python3 scripts/elementor-header-servicios.py <carpeta out>`. Luego pega `1-logo-menu` y `4-boton-movil` en los dos
widgets HTML de cada header (288 en inglés, 1192 en español). `elementor-header.mjs` regenera el menú antiguo: ejecuta
siempre después el de Servicios.
