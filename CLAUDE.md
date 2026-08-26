# Spa InterContinental Tegucigalpa — Contexto del proyecto

Landing page de máximo lujo (nivel ultra-premium VIP) para el Spa del Hotel Real InterContinental, Tegucigalpa (RubioWorz, agencia web). A diferencia del resto de la serie (AMARA, Zafiro, Valentina's), este proyecto usa **datos reales del negocio** (teléfono, dirección, calificación de Google) en vez de una marca ficticia. Sitio estático de una sola página, sin backend, sin build tooling.

## Stack
HTML5 semántico + CSS con custom properties + JavaScript vanilla ES6+ (IIFE clásico, sin ES Modules). Google Fonts (Playfair Display + Poppins) y Font Awesome vía CDN — sin frameworks pesados.

## Estructura
```
index.html
styles.css
script.js
```

## Decisión de alcance: sin fotografía
No se generó fotografía (real ni IA) del interior del spa. A diferencia de proyectos con marca ficticia, donde una foto ilustrativa generada por IA es aceptable como ambientación genérica, aquí el sitio representa un **hotel real e identificable**: presentar una foto fabricada como si mostrara sus instalaciones reales sería engañoso. En su lugar, la dirección de arte usa textura abstracta (gradientes radiales dorados sobre ónix) para transmitir lujo sin inventar imágenes del lugar real. Ver `[[feedback_premium_needs_real_photography]]` en memoria — el criterio ahí (real/IA, nunca desconocidos reales posando como staff) asume una marca ficticia; con una marca real e identificable el riesgo cambia y se optó por omitir fotografía en vez de fabricarla.

## Paleta
Onyx/champagne dark theme (a diferencia de las paletas claras de AMARA/Zafiro): `--onyx` (#0B0B0C), `--gold` (#D4AF37, tal como lo pidió el brief), `--ivory` (#FDFBF7, "Beige Marfil" del brief). Auditoría de contraste completa en el encabezado de `styles.css`. Se probó un acento "bronce ejecutivo" (#8C6A3F) para etiquetas pequeñas y se descartó — dio 3.98:1 sobre ónix, insuficiente para texto normal y el texto era demasiado pequeño para calificar como texto grande (umbral 3:1). El tono ejecutivo del brief se expresa como superficie elevada (`--onyx-3`), no como color de texto.

## Convenciones
- **Navbar glassmorphism flotante**, mismo patrón que el resto de la serie: `position: sticky; top: 12px` + `border-radius: 999px` + `backdrop-filter: blur(16px) saturate(160%)`.
- **Cotizador de experiencias (modal)**: a diferencia de AMARA (un solo `<select>` de servicio), aquí el brief pide explícitamente "Experiencia deseada (Individual/Pareja)" como campo propio — se implementó como `<select>` de tipo que **filtra dinámicamente** el `<select>` de tratamiento (`populateServices()` en `script.js`), leyendo `data-name`/`data-type`/`data-duration` de los botones "Reservar esta experiencia" de las tarjetas — una sola fuente de verdad. El botón de confirmación permanece `disabled` hasta que tratamiento + fecha + nombre estén completos (horario y notas son opcionales).
- **Preferencia de horario**: campo adicional pedido por este brief (no existía en AMARA) — franja Mañana/Tarde/Noche, independiente del horario de atención real (que sigue pendiente de confirmación).
- Fecha mínima del selector construida en hora LOCAL (no `toISOString()`), mismo criterio que el resto de la serie — evita bloquear el día actual en Honduras (UTC-6) entre medianoche y las 6 a.m.
- **Botón flotante de WhatsApp CON animación de pulso** (`@keyframes fab-pulse`) — pedido explícitamente en este brief, a diferencia de AMARA donde no se pidió y se omitió. Respeta `prefers-reduced-motion`.
- Mapa embebido con `google.com/maps?q=...&output=embed` (sin API key) construido a partir de la dirección real — no se inventó un Place ID.
- `scroll-margin-top: 100px` en `section[id]` para compensar el navbar flotante.

## Integridad de datos (regla estricta — igual que el resto de la serie, pero aquí la mayoría de datos SÍ son reales)
- **Teléfono/WhatsApp real**: `+504 2290-2700` → `50422902700` en `wa.me`/`tel:`. Proporcionado por el cliente, no inventado. Usado de forma consistente en 5 puntos del sitio (hero, panel de reservas, ubicación, footer, modal, FAB).
- **Dirección real**: Avenida Roble, frente al Mall Multiplaza, Hotel Real InterContinental, Tegucigalpa — proporcionada por el cliente.
- **Calificación real**: 4.6★ en Google Maps — proporcionada por el cliente, mostrada como hecho verificable con enlace a la búsqueda real en Google Maps.
- **Testimonios**: siguen siendo `[DATOS DE EJEMPLO]` — no hay texto verbatim de reseñas reales disponible. Se etiquetan explícitamente como "ilustrativos, no corresponden a citas verbatim ni a clientes identificados", dejando claro que solo la calificación agregada (4.6★) es real.
- **Catálogo de tratamientos y duraciones**: `[DATOS DE EJEMPLO]`, disclaimer visible. Se omitieron precios por completo (no se pidieron ni se proporcionaron — inventar tarifas para un hotel real sería más riesgoso que para una marca ficticia).
- **Horario de atención**: `[DATOS DE EJEMPLO]` explícito — no fue proporcionado por el cliente, pendiente de confirmar con el hotel.
- **Logo**: no se recreó el isotipo corporativo real de InterContinental (posible conflicto de marca registrada). Se usa un monograma "IC" tipográfico propio en círculo con borde dorado.

## Estándar de Entregas (regla obligatoria de la agencia)
- Todo proyecto finalizado queda **publicado en GitHub Pages inmediatamente después del QA**. Confirmado explícitamente por el usuario para este proyecto pese a usar datos reales del negocio (ver decisión registrada en la conversación — se preguntó porque era la primera vez que la serie usa datos reales, y se autorizó igualmente).
- Al terminar cada entrega, reportar: (1) URL pública HTTPS de GitHub Pages, (2) instrucciones del servidor local (`python3 -m http.server`, puerto siguiente libre si el default ya está ocupado por otro proyecto de la agencia).
- Servidor local corriendo en segundo plano apenas se termine de construir o editar el proyecto.

## Restricciones
- No usar frameworks/librerías pesadas (Bootstrap, Tailwind CDN, jQuery, Swiper).
