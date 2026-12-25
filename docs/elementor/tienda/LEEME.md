# Página de tienda para Elementor + Templately (ES + EN)

Una sola plantilla sirve para los dos idiomas: muestra el texto que corresponde al idioma de la página (WPML).

## Estado: montada el 25/12/2026
- «Retuerto's Shop» en inglés ya lleva este diseño y su versión en español es un **duplicado de WPML**: edita solo la inglesa y la española se actualiza al guardar. Si pulsas «traducir de forma independiente» en la española, deja de sincronizarse.
- El diseño anterior está en Elementor > Plantillas: «COPIA Retuertos Shop 2026-12-25 (antes del cambio)».
- En Snippets hay dos fragmentos activos: uno saca los cobros ocultos de los listados públicos y el otro lleva el «Inicio» de las migas a la web principal.
- No quites `cache="false"` del shortcode: sin él, WooCommerce mezcla los productos de los dos idiomas.

Los pasos siguientes solo hacen falta para volver a montarla.

## 1. Hacer que se vea la plantilla de Templately
La condición de «Retuerto's Shop» (Include > Archive > Product Archive) ya es la correcta. El fallo está en la lista de condiciones de Templately: al guardar una con el panel en español, la rehace solo con las plantillas que tienen versión en español, y «Retuerto's Shop» no la tiene.

1. En la barra superior de WordPress, pon el idioma en **English**.
2. Templately > Theme Builder > **Retuerto's Shop** > Edit Conditions > **Save & Close**, sin cambiar nada.
3. WP Rocket > Clear Cache. Abre `/shop/` y `/es/shop/` en una ventana de incógnito.
4. Para que no vuelva a pasar, crea la traducción al español de «Retuerto's Shop» desde la columna de idiomas (+). Hasta entonces, guarda las condiciones siempre con el panel en inglés.

Al guardar se reactivan también las otras dos plantillas sin español: Blog Page y Single Post. Revisa después el blog y una entrada.

## 2. Poner el diseño nuevo
1. Abre «Retuerto's Shop» > Edit With Elementor.
2. Icono de carpeta > Mis plantillas > importar `tienda-rgd-elementor.json` > Insertar.
3. Borra las secciones antiguas de la plantilla y publica.
4. En la traducción al español, inserta la misma plantilla.

## Opción manual: tres widgets, en este orden
1. **HTML**: pega `1-arriba.html`.
2. **Shortcode**: pega `2-productos-shortcode.txt` y en Avanzado > Clases CSS escribe `rgd-woo`.
3. **HTML**: pega `3-abajo.html`.

El contenedor va a ancho completo, con relleno y separación a 0.

## Qué se actualiza solo
- **Productos de WooCommerce visibles en el catálogo:** nombre, foto, precio y botón. Los ocultos no salen.
- **Servicios sin producto en WooCommerce:** están escritos en `3-abajo.html`. Con precio, el botón lleva al abono personalizado; sin precio, a pedir presupuesto.
- **Al dar de alta uno de esos servicios** con el slug de la tabla, su tarjeta fija desaparece y queda la de WooCommerce.

| Servicio | Slug ES | Slug EN |
|---|---|---|
| Chatbot WhatsApp + CRM | `chatbot-whatsapp` | `whatsapp-chatbot` |
| Chat CRM | `chat-crm` | `chat-crm` |
| Mantenimiento web | `mantenimiento-web` | `web-maintenance` |
| Protección de datos | ya está | `data-protection-platform` |

Para regenerar los archivos tras cambiar el catálogo de la web: `npx tsx scripts/elementor-shop.ts`.

## Protección de datos: 180 € el primer año, luego 150 €/año
En WooCommerce equivale a una suscripción de **150 € cada año** con **30 € de alta** (150 + 30 = 180 en el primer pago).
Hecho el 25/12/2026. Para que el primer pago sea de 180 €, el producto está excluido de YITH > Subscription > Renewal synchronization: ahí la opción activa no cobra la primera cuota al contratar, solo el alta.
