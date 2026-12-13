# Casos en propuesta (no publicados)

Estado en `src/cases/status.ts`. Un caso en `"proposal"` conserva sus datos
(`src/cases/catalog.ts`) y sus textos en ES/EN/DE (`src/cases/i18n/*.ts`), pero
no genera página ni aparece en listados, sectores, portada, sitemap ni llms.txt.
Para publicarlo: completar la información de abajo, actualizar los textos y
cambiar su estado a `"published"`.

Casos en propuesta: **IREAUTO 2000**, **CTR Mecánica**, **BRAUT Asesores**,
**Etiquetas de Canarias**. Los textos actuales son un borrador redactado a partir
del trabajo técnico (mediciones de Lighthouse de la versión anterior y la nueva).

## Información pendiente por caso

Para cada cliente:

1. **Publicación**: URL definitiva donde estará la web nueva y fecha prevista.
2. **Permiso**: confirmación del cliente para aparecer con su nombre y logotipo.
3. **Problema**: ¿qué le preocupaba al cliente con sus palabras? (el borrador solo
   recoge fallos técnicos).
4. **Solución**: ¿algún servicio más allá de la web (chatbot, mantenimiento,
   protección de datos, SEO…)? Ver `products` en `src/cases/catalog.ts`.
5. **Resultado de negocio**: datos reales tras la publicación si los hay
   (citas o pedidos online, llamadas, contactos por WhatsApp, posiciones…).
   Las cifras de velocidad del borrador son de laboratorio.
6. **Testimonio** (opcional): una frase del cliente con nombre y cargo.
7. **Imágenes**: captura de la web nueva, logotipo o foto del negocio que se
   pueda usar (hoy usaría la foto del sector).

## Datos del borrador que conviene confirmar

- **IREAUTO 2000**: recepción online conectada con su sistema de gestión, 29
  páginas, Portal de Transparencia (45 documentos), 6,8× más rápida, −68 % de
  peso, 0/172 enlaces rotos.
- **CTR Mecánica**: cuatro talleres en el norte de Tenerife, nueve fichas de
  servicio, localizador, 25,6× más rápida, −65 % de peso, 6/6 páginas en los
  umbrales de Google.
- **BRAUT Asesores**: sedes en Barcelona y Tenerife, origen Joomla 3, textos
  revisados con el cliente, 8,8× más rápida, −54 % de peso, 0 cookies antes del
  consentimiento.
- **Etiquetas de Canarias**: tienda de 33 páginas con calculador de bobinas,
  rendimiento de portada 81 → 98, peso 4,1 → 0,7 MB, catálogo 8,0 → 2,8 s.
