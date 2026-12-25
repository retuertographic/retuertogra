# Página de tienda para Elementor + ShopLentor (ES + EN)

Una sola plantilla sirve para los dos idiomas: muestra el texto que corresponde al idioma de la página (WPML).

## Opción rápida: importar
1. ShopLentor > Template Builder > Add New. Tipo **Shop**, editor **Elementor**, activa **Set Default** y guarda.
2. Edit With Elementor > icono de carpeta > Mis plantillas > importar `tienda-rgd-elementor.json` > Insertar.
3. Ajustes de página (rueda) > Diseño de página: **Elementor Full Width**. Publica.

## Opción manual: tres widgets, en este orden
1. **HTML**: pega `1-arriba.html`.
2. **Shortcode**: pega `2-productos-shortcode.txt` y en Avanzado > Clases CSS escribe `rgd-woo`.
3. **HTML**: pega `3-abajo.html`.

El contenedor va a ancho completo, con relleno y separación a 0.

Los widgets HTML y Shortcode son de Elementor gratis y la plantilla Shop está en ShopLentor gratis.
Con Elementor Pro también funciona en Theme Builder > Archivo de productos, con la condición «Página de la tienda».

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
Mientras el producto siga a 2,50 €/mes + 120 €, la página lo sustituye por la tarjeta de la web, que lleva al importe personalizado. Al cambiarlo, aparece solo el producto de WooCommerce.
