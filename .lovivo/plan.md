# RODATA (rodata.store) — Plan

## Brand & Context
- Marca premium de equipo para motociclistas mexicanos. **Nombre público: "RODATA"** (NUNCA "rodata.mx"). Dominio oficial: **https://rodata.store**
- Producto principal: Rodata One — soporte lumbar (MX$799). **compare_at $1,339 (40% OFF) CONFIRMADO intencional por cliente 2026-10-10.**
- Slug: `soporte-lumbar-rodata-one` (id `400026a2-c277-407c-abbb-d1683f415120`)
- **5 tallas (opción `Talla`, corregidas 2026-12-01)**: "S (60-75cm)", "M (75-90 cm)", "L (90-100 cm)", "XL (100-115 cm)", "XXL (115-135 cm)". IDs: S `37d48c11-…`, M `b6995a9e-…`, L `f4e5d229-…`, XL `f69e66aa-…`, XXL `f9a86438-8b0b-4a58-9f90-74667b453100`. Todas $799, compare_at $1,339 (XXL incluida). `track_inventory: false`. `cost: 209`.
- **DUPLICADO (lo vende la URL regalo)**: id `00155506-c9ce-4e2c-b299-296b948f3254`, slug `soporte-lumbar-rodata-one-899` (slug viejo, no cambiar), tags `lumbar,rodata,no-listar,buen-fin`.
  $799, compare_at $1,339. Mismas tallas/medidas. Variantes: S `829e3472-…`, M `16bbcf62-…`, L `c7a52514-…`, XL `dd8cee2f-…`, XXL `c0ecb11a-2f55-421d-bc4b-446cf8a08de2`.
  `GiftLanding` usa compare_at del duplicado; si faltara, cae al del producto ORIGINAL.
- **Tallas más vendidas: L y XL** (XL = lo más común en México según cliente; XXL nueva, espera que se venda mucho) → PDP preselecciona L. **Reseñas publicadas: 168** (reales). Rating ≈ **4.6**.
- **Pedidos: "más de 1,000"** (dato del dueño 2026-11-11, usado en advertorial).
- **Muñequeras RODATA (par)** slug `munequeras-rodata`, precio PROVISIONAL $449 / compare $599. NO en home ni menú.
- **Producto REGALO**: id `f29e9557-14ac-4101-8c97-7c7b427c5e70`, slug `regalo-munequeras-rodata`, price 0, compare_at 449. Tags `regalo,no-listar`.
- Tono: directo, técnico-emocional, sin fluff. Habla como rider, no como médico.
- **Avatar 1**: rider carretera → PDP · **Avatar 2**: repartidor → `/repartidores` (usa `DeliveryPDPUI`). Tráfico 94% mobile, ~80% Meta Ads.
- **Política oficial (2026-09-28)**: 30 días · devolución normal = cliente paga regreso · defectuoso = RODATA cubre · 1er cambio de talla SIN COSTO ·
  reembolso máx 10 días hábiles · envío estándar gratis en MX · preparación 24–48 h.
- WhatsApp: +52 55 3121 5386. **No existe razón social/RFC/dirección/email públicos — NO inventarlos.**
- **Cliente (2026-11-11)**: nombres de países lejanos se sienten ajenos → hablar de QUIÉN se estudió, no de DÓNDE. Anuncios Meta numerados CR-MX-125…138.
- Al cliente le sobraron muñequeras de regalo → URL regalo sigue viva hasta agotarlas (2026-11-19).

## Design System
- Dark theme: `brand-carbon` #111315, `brand-graphite` #1D2125, `brand-steel` #5E6670, `brand-smoke` #C7CDD3, `brand-offwhite` #F5F7F8
- Amber: `brand-amber` #C98B2E / `brand-amber-light` #E5A842 — único acento. Sora (headings), Inter (body).
- **Identidad pública — `src/lib/brand.ts`**. Páginas legales: `PolicyLayout.tsx`.
- **Guía de tallas = FUENTE ÚNICA `src/lib/size-guide.ts`** (SIZE_GUIDE, getSizeKey, findSizeRow, SIZE_GUIDE_INLINE para FAQs). Botones = `src/components/pdp/SizeButtons.tsx` (todas las tallas en UN renglón). **Las medidas NO salen del Dashboard: si el cliente cambia nombres de variantes, revisar con list-data y editar SOLO size-guide.ts.**
- **Columna "Tipo" de la guía (cliente 2026-12-01)**: S "Cintura muy delgada" · M "Cintura delgada" · L "Talla promedio" · XL "Complexión robusta" · XXL "Espalda ancha". PROHIBIDO "Extra grande"/"Doble extra grande"/"Talla grande" (suena despectivo).
- Imágenes Supabase: `render/image/public` + `?width=xxx&quality=75`
- **Landings/PDP dedicadas**: forkear `ProductPageUI`/`DeliveryPDPUI` + ruta estática antes de `/productos/:slug`.
- **PDP regalo = MISMA `ProductPageUI` con prop `giftOffer`**. Bloques en `src/components/gift/GiftPDPBlocks.tsx`. NO volver a forkear.
  **Interruptor de la URL regalo = `GIFT_OFFER_ENABLED` en `src/lib/gift-offer.ts`** (true = activa; false = redirige a PDP normal y deja de agregar regalo).
  `GIFT_OFFER_ENDS_AT` = null (sin fecha). Urgencia = `GIFT_URGENCY_LABEL` ("Últimas piezas") — stock real limitado, SIN contador inventado.
- **Advertorial** `/lectura/espalda-baja-moto`: página standalone SIN EcommerceTemplate, columna 680px, texto 18px, noindex.
  Contenido en `src/data/advertorialEspalda.ts`; medición en `src/hooks/useAdvertorialTracking.ts`; SVG en `src/components/advertorial/`.
  **`?v=125…138`** cambia titular + bajada + imagen. Sin v → `default` (= 128). SIN precio. CTAs → PDP conservando UTMs + `utm_term=adv_<v>_<cta>`.
  **Reglas advertorial**: CERO links salientes en el cuerpo. Reseñas sin palabras de salud. Rating/conteo desde `REVIEW_STATS`. **Solo datos verificados**.
- **Pixel**: `facebook-pixel.ts` manda eventos NO estándar con `trackCustom` automáticamente (2026-11-11).
- **Regla del cliente**: en `/repartidores` SOLO fotos reales. Errores de pago: nunca culpar al cliente. Precios: NUNCA hardcodear.
- **Precio distinto por URL = PRODUCTO DUPLICADO en la BD**. Duplicados llevan tag `no-listar` + redirect de su slug.
- **⚠️ `ecommerce--update-product` con `variants_config` REGENERA IDs de variantes. Usar SOLO `{Talla, price}`. compare_at de producto no persiste.**
- `isListableProduct()` en `src/lib/gift-offer.ts` filtra `no-listar`. `HeadlessIndex` es FORBIDDEN.
- Copy devolución: "30 días para devolver", NO "garantía"/"prueba". Sin claims médicos. Un solo ancla de precio. **NO "Oferta de Lanzamiento"**.
- **Urgencia: SOLO real**. **Vibración**: "para que la vibración del manubrio te canse menos". PROHIBIDO "elimina...".
- Tracking: event_id ÚNICO POR OCURRENCIA; stableId SOLO con order_id.
- **Reseñas: fuente única `src/data/rodataReviews.ts`**. Rating/conteo NUNCA hardcodeados (`REVIEW_STATS`).
- **Galería PDP: SOLO fotos de catálogo**. **CHECKOUT**: con pedido, totales = valores del pedido (`src/lib/order-totals.ts`).
- **Confirmación de entrega (2026-12-03)**: `ConfirmDeliveryCard` (aviso rojo celular falso + "¿Tu dirección es correcta?" + form corregir).
  Endpoint `order-update-contact` vía `src/lib/order-contact.ts` (fetch directo que SIEMPRE lee el cuerpo, porque callEdge pierde el cuerpo de 409/400).
  Validación celular = `src/lib/phoneQuality.ts`. Flag local `contact_confirmed:<token>`. Se usa en `/gracias` (source thank_you) y `/pedido/confirmar?token=` (source email_link, noindex).
  En /gracias: si celular falso → tarjeta ARRIBA (posición se fija al cargar); si no → dentro de "Información de Entrega". NO toca checkout/pagos.

## Active Plan

### 📦 Confirmación datos de entrega (CONSTRUIDO 2026-12-03)
- Pendiente: QA real con pedido pagado de prueba (5555555555 → guardar → "Sí, es correcta" → recargar). Falta que el email de Lovivo enlace a `/pedido/confirmar?token=<checkout_token>`.

### 📏 Tallas corregidas (HECHO 2026-12-01)
- Pendiente cliente: ¿L sigue siendo la talla a preseleccionar?

### 🎁 URL regalo "hasta agotar" (CONSTRUIDO 2026-11-19)
- **Cuando el cliente avise que se acabaron → `GIFT_OFFER_ENABLED = false`**.

### 📰 Advertorial v2 + variantes por anuncio (CONSTRUIDO 2026-11-11)
- 14 anuncios `?v=125…138` + default. **Pendiente cliente**: ¿Historia real del fundador?
- **NO hacer**: autor/médico inventado, logos de medios, fecha falsa, contador de urgencia, precio en la página, reseñas editadas.

### 📱 Mejora PDP móvil — POR PASOS. **Paso 3** galería. **Paso 4** encuesta. **Paso 5** /pagar regreso.
### 🏠 Formulario dirección MX (PLANEADO — esperando OK). PDP Muñequeras / Merchant Center — pendiente cliente.

## Recent Changes
- **📦 Confirmación de datos de entrega en /gracias + nueva página /pedido/confirmar (2026-12-03)**.
- **📏 Columna "Tipo" de guía de tallas: muy delgada / delgada / promedio / complexión robusta / espalda ancha (2026-12-01)**.
- **📏 Tallas corregidas otra vez según variantes del Dashboard: S 60–75 … XXL 115–135 (2026-12-01)**.
- **📏 Talla XXL + medidas nuevas: guía central `size-guide.ts`, botones `SizeButtons` en 1 renglón (PDP, regalo, repartidores), FAQs (2026-12-01)**.
- **🎁 URL regalo reactivada sin fecha: interruptor `GIFT_OFFER_ENABLED`, urgencia "últimas piezas", quitados logo y QR Buen Fin (2026-11-19)**.
- **🛍️ Logo Buen Fin: nuevo archivo oficial sin fondo, dentro de la foto (2026-11-11)**.
- **🛍️ URL Buen Fin: duplicado a $799 (tachado $1,339), logo Buen Fin movido a galería (2026-11-11)**.
- **🛍️ URL regalo → oferta Buen Fin hasta 17 nov: copy, logo, QR oficial al pie (2026-11-11)**.
- **📰 Advertorial: bloque 5 usa foto coche-vs-moto (2026-11-11)**.
- **📰 Advertorial: variantes `?v=125…138` con titular, bajada e imagen por anuncio (2026-11-11)**.
- **📰 Advertorial v2: sin países, fuentes plegadas, reseñas + rating + fotos UGC, FAQ, Pixel trackCustom (2026-11-11)**.
- **📋 Plan Advertorial v2 (2026-11-11)**.
- **📰 Advertorial `/lectura/espalda-baja-moto` con variantes ?v=, 3 CTAs + barra fija (2026-11-11)**.
- **🔁 URL regalo unificada: usa la PDP normal + bloques de regalo; GiftPDPUI borrado (2026-10-26)**.
- **💰 URL regalo vende duplicado Rodata One + regalo (2026-10-26)**.

## Image Inventory
- `SB_PROD` = `https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/render/image/public/product-images/cdddcb57-6bb6-4cd1-8062-d3fa8617d1cf`
- `SB_MSG` = `.../render/image/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1`
- **Buen Fin 2026 (YA NO SE USA)**: logo `object/public/product-images/cdddcb57-.../buen-fin-2026-logo.webp` · QR `object/public/message-images/0f3c776b-.../1794427528866-38mnaj0p5ig.webp`.
- **Anuncios advertorial CR-MX (1:1)** `SB_MSG/`: 125 `1794420461297-6t16v1adhd6` · 126 `1794420461298-pa4gy6tk98` · 127 `…-gozxkcg96dj` · 128 `…-qk0u2y7eswn` (default) · 129 `…-45v9h42v3jd` · 130 `…-b5u75g7jkme` · 131 `…-9xzxueaao8t` · 132 `…-lwezis2obqk` · 133 `…-21cj3hu2vgf` · 134 `…-q3xeo7zz6t`. Todas `.webp`.
- **UGC REALES** `SB_MSG/1791657732114-`: `ghaahb3lsec.webp` = Alan M., `u068d1b4pr.webp` = Pablo B., `c3mx3z3w5kt.webp` = Esteban V.
- **UGC REALES** `SB_MSG/1791663680441-`: `cr0tattp1ss.webp` = Leonel B., `8818z991fgk.webp` = Emilio Z.
- **UGC REAL (feature 02)** `SB_MSG/1791664562254-pgzyfsa1vdo.webp` → `FEAT_IMG_2`. `FEAT_IMG_1` `SB_MSG/1775777133671-80hvv9dmxa.webp`.
- Catálogo lumbar: `product-images/products/` `zcop2dp0bh` (hero), `j8kw94s83hn`, `pjleekrch4l`, `b5mg4lv2qbf`, `0evbcgfgplnh`.
- **Kit regalo**: `SB_PROD/kit-rodata-one-munequeras.webp`. Muñequeras (reales) `SB_MSG/1790638502334-*`.
- PDP carretera: `/pdp-lifestyle-1.jpg` · `SB_MSG/1775768374485-uca4dkx21g.webp`. Home HERO `SB_MSG/1775772513540-16g7elmcuii.webp`.
- Repartidor real: `SB_MSG/1787249204164-*`, `1787251752010-*`. DEPRECADAS `SB_PROD/dlv-*.webp`.

## Known Issues
- **Confirmación de entrega (2026-12-03)**: sin QA con pedido pagado real todavía. /gracias lee el pedido de localStorage (`completed_order`); no vuelve a pedir order-get, así que `contact_confirmed_at` del servidor solo llega por el flag local.
- **imagegen sin créditos (2026-11-11)**: Gemini 402 RESOURCE_EXHAUSTED.
- **`GiftPDPUI.tsx` y `GiftCountdown.tsx` siguen en el repo sin uso** — borrar. `DeliveryLandingUI.tsx` tampoco se usa en rutas.
- Checkout links de pago (2026-10-12): sin QA con link real.
- "4.9 · +800 riders" hardcodeado en `StripePayment.tsx` y barra superior → alinear con `REVIEW_STATS`.
- Checkout: etiquetas Stripe confusas + sin Colonia. `clients-upsert` 400. "Garantía 30 días" en `StripePayment.tsx`/`DeliveryLandingUI.tsx`. Código `DEDE` 98%. `useURLCartLoader` roto.

## Pending / Future Sessions
- **[ALTA]** QA confirmación de entrega con pedido pagado de prueba (celular 5555555555) en /gracias y /pedido/confirmar.
- **[ALTA]** Apagar URL regalo (`GIFT_OFFER_ENABLED=false`) cuando se acaben las muñequeras.
- **[ALTA]** QA compra de prueba URL regalo ($799 + regalo $0) y talla XXL.
- **[ALTA]** Advertorial: QA móvil de las 14 variantes + embudo PostHog por variante.
- **[MEDIA]** Advertorial: variante repartidores (`?v=r1`). ¿Historia real del fundador?
- **[ALTA]** QA links de pago con descuento manual. **[ALTA]** Medir PDP móvil + encuesta PostHog.
- **[ALTA]** Formulario dirección MX. **[ALTA]** Muñequeras precio final. **[ALTA]** Merchant Center. **[CRÍTICA]** decisión `DEDE`.
- **[MEDIA]** Guía visual "cómo ajustarla". **[BAJA]** Borrar `PackOfferSelector.tsx`, `GiftPDPUI.tsx`, `GiftCountdown.tsx`, `DeliveryLandingUI.tsx` si sin uso.