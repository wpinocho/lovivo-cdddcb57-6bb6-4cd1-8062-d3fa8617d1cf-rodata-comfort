# RODATA (rodata.store) — Plan

## Brand & Context
- Marca premium de equipo para motociclistas mexicanos. **Nombre público: "RODATA"** (NUNCA "rodata.mx"). Dominio oficial: **https://rodata.store**
- Producto principal: Rodata One — soporte lumbar (MX$799). **compare_at $1,339 (40% OFF) CONFIRMADO intencional por cliente 2026-10-10.**
- Slug: `soporte-lumbar-rodata-one` (id `400026a2-c277-407c-abbb-d1683f415120`)
- **5 tallas (opción `Talla`, corregidas 2026-12-01)**: "S (60-75cm)", "M (75-90 cm)", "L (90-100 cm)", "XL (100-115 cm)", "XXL (115-135 cm)". IDs: S `37d48c11-…`, M `b6995a9e-…`, L `f4e5d229-…`, XL `f69e66aa-…`, XXL `f9a86438-8b0b-4a58-9f90-74667b453100`. Todas $799, compare_at $1,339 (XXL incluida). `track_inventory: false`. `cost: 209`.
- **DUPLICADO (lo vende la URL regalo)**: id `00155506-c9ce-4e2c-b299-296b948f3254`, slug `soporte-lumbar-rodata-one-899` (slug viejo, no cambiar), tags `lumbar,rodata,no-listar,buen-fin`.
  $799, compare_at $1,339. Mismas tallas/medidas. Variantes: S `829e3472-…`, M `16bbcf62-…`, L `c7a52514-…`, XL `dd8cee2f-…`, XXL `c0ecb11a-2f55-421d-bc4b-446cf8a08de2`.
  `GiftLanding` usa compare_at del duplicado; si faltara, cae al del producto ORIGINAL.
- **Tallas más vendidas: L y XL** → PDP preselecciona L. **Reseñas publicadas: 168** (reales). Rating ≈ **4.6**.
- **Pedidos: "más de 1,000"** (dato del dueño 2026-11-11, usado en advertorial).
- **Muñequeras RODATA (par)** slug `munequeras-rodata`, precio PROVISIONAL $449 / compare $599. NO en home ni menú.
- **Producto REGALO**: id `f29e9557-14ac-4101-8c97-7c7b427c5e70`, slug `regalo-munequeras-rodata`, price 0, compare_at 449. Tags `regalo,no-listar`.
- **NUEVO (2026-12-05): "Rodata Ruta"** = cojín de gel de celdas para asiento de moto. MISMO producto/proveedor que SelleZen de ZenRider (https://es-sellezen.zenrider.co/). Cliente quiere replicar esa PDP casi igual (textos, secciones, claims de producto) con colores/estructura RODATA. Fotos las sube el cliente. Reseñas propias (de usuarios de prueba) las sube después.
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
- **Guía de tallas = FUENTE ÚNICA `src/lib/size-guide.ts`**. Botones = `src/components/pdp/SizeButtons.tsx`. **Las medidas NO salen del Dashboard.**
- **Columna "Tipo" de la guía (cliente 2026-12-01)**: S "Cintura muy delgada" · M "Cintura delgada" · L "Talla promedio" · XL "Complexión robusta" · XXL "Espalda ancha". PROHIBIDO "Extra grande"/"Talla grande".
- Imágenes Supabase: `render/image/public` + `?width=xxx&quality=75`
- **Landings/PDP dedicadas**: forkear `ProductPageUI`/`DeliveryPDPUI` + ruta estática antes de `/productos/:slug`.
- **PDP regalo = MISMA `ProductPageUI` con prop `giftOffer`**. Bloques en `src/components/gift/GiftPDPBlocks.tsx`. NO volver a forkear.
  **Interruptor URL regalo = `GIFT_OFFER_ENABLED` en `src/lib/gift-offer.ts`**. `GIFT_OFFER_ENDS_AT` = null. Urgencia = `GIFT_URGENCY_LABEL` ("Últimas piezas").
- **Advertorial** `/lectura/espalda-baja-moto`: standalone SIN EcommerceTemplate, 680px, noindex. Contenido `src/data/advertorialEspalda.ts`; tracking `src/hooks/useAdvertorialTracking.ts`.
  **`?v=125…138`** cambia titular + bajada + imagen. Sin precio. CTAs → PDP con UTMs + `utm_term=adv_<v>_<cta>`. Cero links salientes. Solo datos verificados.
- **Pixel**: `facebook-pixel.ts` manda eventos NO estándar con `trackCustom` automáticamente.
- **Regla del cliente**: en `/repartidores` SOLO fotos reales. Errores de pago: nunca culpar al cliente. Precios: NUNCA hardcodear.
- **Precio distinto por URL = PRODUCTO DUPLICADO en la BD**. Duplicados llevan tag `no-listar` + redirect de su slug.
- **⚠️ `ecommerce--update-product` con `variants_config` REGENERA IDs de variantes. Usar SOLO `{Talla, price}`. compare_at de producto no persiste.**
- `isListableProduct()` en `src/lib/gift-offer.ts` filtra `no-listar`. `HeadlessIndex` es FORBIDDEN.
- Copy devolución: "30 días para devolver", NO "garantía"/"prueba". Sin claims médicos. Un solo ancla de precio. **NO "Oferta de Lanzamiento"**.
- **Urgencia: SOLO real**. **Vibración**: "para que la vibración del manubrio te canse menos". PROHIBIDO "elimina...".
- Tracking: event_id ÚNICO POR OCURRENCIA; stableId SOLO con order_id.
- **Reseñas: fuente única `src/data/rodataReviews.ts`**. Rating/conteo NUNCA hardcodeados (`REVIEW_STATS`).
- **Galería PDP: SOLO fotos de catálogo**. **CHECKOUT**: con pedido, totales = valores del pedido (`src/lib/order-totals.ts`).
- **Confirmación de entrega (2026-12-03)**: `ConfirmDeliveryCard` + endpoint `order-update-contact` vía `src/lib/order-contact.ts`. Validación celular `src/lib/phoneQuality.ts`. En `/gracias` y `/pedido/confirmar?token=`.

## Active Plan

### 🪑 Rodata Ruta — PDP clon de SelleZen (ANÁLISIS HECHO 2026-12-05, esperando respuestas del cliente)
**Referencia**: https://es-sellezen.zenrider.co/ (contenido completo ya leído). Base visual: nuestra `ProductPageUI` (header, carrito, barra fija, galería).
**Arquitectura propuesta**: ruta estática `/productos/rodata-ruta` (antes de `/productos/:slug`) → `src/pages/RodataRuta.tsx` + `src/pages/ui/RodataRutaPDPUI.tsx`;
secciones en `src/components/ruta/*.tsx`; TODO el copy en `src/data/rodataRuta.ts` (fácil de editar). Galería = imágenes del producto en Dashboard.

**Secciones (orden de la referencia → adaptación RODATA)**:
1. Barra superior de oferta (solo si hay oferta real)
2. Galería (15 slots: hero, por qué, características, sin/con, reseñas foto, compatibilidad, 3 capas, 8 h, pasajero, medidas) — fotos del cliente
3. Rating + H1 "Se acabó el dolor sobre la moto en las rutas largas" + bajada + párrafo
4. Precio + chip % descuento (desde BD)
5. Iconos tipos de moto: Touring, Custom, Trail, Deportiva, Scooter, Y más
6. "¿Es compatible con tu moto?" selector marca (marcas MX: Italika, Honda, Yamaha, Suzuki, Bajaj, Vento, KTM, BMW, Harley, Kawasaki, Royal Enfield, Otra) → siempre "✓ Compatible"
7. Caja de oferta: producto + extras GRATIS tachados + upsell cojín pasajero (checkbox)
8. 3 bullets + CTA "MI TRASERO DICE GRACIAS"
9. Medios de pago + trust (devolución, envío gratis, devoluciones fáciles)
10. 3 mini-reseñas con foto (NUESTRAS)
11. Acordeones: Cómo funciona · Devoluciones · Envío · ¿Compatible? · ¿Sube altura? · ¿Peso máx? · Características (medidas piloto/pasajero)
12. "Tres piezas de ingeniería": celdas independientes / canal central / núcleo ventilado
13. Historias de riders (3) → con NUESTRAS reseñas
14. Comparativa: aire / espuma / gel plano + tabla (RODATA Ruta / Otras / Asiento a medida)
15. Compatible con tu moto + CTA
16. Instalación 4 pasos (<60 s, sin herramientas)
17. Bloque devolución (sello) + CTA
18. Opiniones (grid fotos + lista)
19. Altura del asiento: 0.6 cm · postura igual · encajado + reseña
20. Para ti si… / No es para ti si…
21. (Regalo Guía del Motero — solo si existe versión MX)
22. FAQ 8 preguntas + CTA
23. Barra fija CTA móvil

**NO copiar (falso para nosotros)**: "Solo se vende aquí / copias en Amazon", "+5,500 moteros", "4.9 · 1,696 opiniones", reseñas de ellos, "Garantía 100 días" (nuestra política = 30 días salvo que el cliente decida otra), email support@zenrider, Guía rutas España.
**Specs reutilizables (mismo proveedor, confirmar)**: 186 celdas, piloto 40×36.5×2.5 cm, pasajero 31×21×2.5 cm, carga 160 kg, +0.6 cm con 80 kg, 2 correas, base antideslizante.

**Preguntas abiertas al cliente (2026-12-05)**: precio/compare_at MXN · ¿cojín pasajero existe? (precio) · ¿funda protectora existe? (¿gratis?) · ¿guía de rutas? · ¿100 días o 30 días? · ¿extiende a repartidores? · confirmar specs del proveedor · slug.

### 📦 Confirmación datos de entrega (CONSTRUIDO 2026-12-03)
- Pendiente: QA real con pedido pagado de prueba. Falta que el email de Lovivo enlace a `/pedido/confirmar?token=<checkout_token>`.

### 🎁 URL regalo "hasta agotar" (CONSTRUIDO 2026-11-19)
- **Cuando el cliente avise que se acabaron → `GIFT_OFFER_ENABLED = false`**.

### 📰 Advertorial v2 (CONSTRUIDO 2026-11-11) — Pendiente cliente: ¿Historia real del fundador?
### 📱 Mejora PDP móvil — **Paso 3** galería. **Paso 4** encuesta. **Paso 5** /pagar regreso.
### 🏠 Formulario dirección MX (PLANEADO). PDP Muñequeras / Merchant Center — pendiente cliente.

## Recent Changes
- **🪑 Análisis completo PDP SelleZen + plan Rodata Ruta (2026-12-05)** — sin código todavía.
- **📦 Confirmación de datos de entrega en /gracias + nueva página /pedido/confirmar (2026-12-03)**.
- **📏 Columna "Tipo" de guía de tallas (2026-12-01)**.
- **📏 Tallas corregidas según variantes del Dashboard: S 60–75 … XXL 115–135 (2026-12-01)**.
- **📏 Talla XXL + guía central `size-guide.ts`, `SizeButtons` en 1 renglón (2026-12-01)**.
- **🎁 URL regalo reactivada sin fecha: `GIFT_OFFER_ENABLED`, "últimas piezas" (2026-11-19)**.
- **🛍️ Logo Buen Fin: archivo oficial sin fondo (2026-11-11)**.
- **🛍️ URL Buen Fin: duplicado a $799 (2026-11-11)**.
- **🛍️ URL regalo → oferta Buen Fin hasta 17 nov (2026-11-11)**.
- **📰 Advertorial: bloque 5 foto coche-vs-moto (2026-11-11)**.
- **📰 Advertorial: variantes `?v=125…138` (2026-11-11)**.
- **📰 Advertorial v2: sin países, reseñas + rating + UGC, FAQ, Pixel trackCustom (2026-11-11)**.
- **📰 Advertorial `/lectura/espalda-baja-moto` (2026-11-11)**.
- **🔁 URL regalo unificada con PDP normal; GiftPDPUI borrado (2026-10-26)**.
- **💰 URL regalo vende duplicado Rodata One + regalo (2026-10-26)**.

## Image Inventory
- `SB_PROD` = `https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/render/image/public/product-images/cdddcb57-6bb6-4cd1-8062-d3fa8617d1cf`
- `SB_MSG` = `.../render/image/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1`
- **Referencia SelleZen (capturas del cliente, 2026-12-05)**: desktop `https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1/1796485999804-ed2n5r74pf4.webp`, móvil `https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1/1796485999804-2p54ipy2ey6.webp`. Rodata Ruta: fotos PENDIENTES del cliente.
- **Buen Fin 2026 (YA NO SE USA)**: logo `object/public/product-images/cdddcb57-.../buen-fin-2026-logo.webp`.
- **Anuncios advertorial CR-MX (1:1)** `SB_MSG/`: 125 `1794420461297-6t16v1adhd6` · 126 `1794420461298-pa4gy6tk98` · 127 `…-gozxkcg96dj` · 128 `…-qk0u2y7eswn` (default) · 129 `…-45v9h42v3jd` · 130 `…-b5u75g7jkme` · 131 `…-9xzxueaao8t` · 132 `…-lwezis2obqk` · 133 `…-21cj3hu2vgf` · 134 `…-q3xeo7zz6t`.
- **UGC REALES** `SB_MSG/1791657732114-`: `ghaahb3lsec.webp` = Alan M., `u068d1b4pr.webp` = Pablo B., `c3mx3z3w5kt.webp` = Esteban V.
- **UGC REALES** `SB_MSG/1791663680441-`: `cr0tattp1ss.webp` = Leonel B., `8818z991fgk.webp` = Emilio Z.
- **UGC REAL (feature 02)** `SB_MSG/1791664562254-pgzyfsa1vdo.webp` → `FEAT_IMG_2`. `FEAT_IMG_1` `SB_MSG/1775777133671-80hvv9dmxa.webp`.
- Catálogo lumbar: `product-images/products/` `zcop2dp0bh` (hero), `j8kw94s83hn`, `pjleekrch4l`, `b5mg4lv2qbf`, `0evbcgfgplnh`.
- **Kit regalo**: `SB_PROD/kit-rodata-one-munequeras.webp`. Muñequeras `SB_MSG/1790638502334-*`.
- PDP carretera: `/pdp-lifestyle-1.jpg` · `SB_MSG/1775768374485-uca4dkx21g.webp`. Home HERO `SB_MSG/1775772513540-16g7elmcuii.webp`.
- Repartidor real: `SB_MSG/1787249204164-*`, `1787251752010-*`. DEPRECADAS `SB_PROD/dlv-*.webp`.

## Known Issues
- **Confirmación de entrega (2026-12-03)**: sin QA con pedido pagado real.
- **imagegen sin créditos (2026-11-11)**: Gemini 402.
- **`GiftPDPUI.tsx` y `GiftCountdown.tsx` siguen en el repo sin uso**. `DeliveryLandingUI.tsx` tampoco.
- Checkout links de pago (2026-10-12): sin QA con link real.
- "4.9 · +800 riders" hardcodeado en `StripePayment.tsx` y barra superior → alinear con `REVIEW_STATS`.
- Checkout: etiquetas Stripe confusas + sin Colonia. `clients-upsert` 400. "Garantía 30 días" en `StripePayment.tsx`. Código `DEDE` 98%. `useURLCartLoader` roto.

## Pending / Future Sessions
- **[ALTA]** Rodata Ruta: esperar respuestas → crear producto(s) en BD → construir PDP `/productos/rodata-ruta` → cliente sube fotos y reseñas.
- **[ALTA]** QA confirmación de entrega con pedido pagado de prueba.
- **[ALTA]** Apagar URL regalo cuando se acaben las muñequeras.
- **[ALTA]** QA compra de prueba URL regalo y talla XXL.
- **[ALTA]** Advertorial: QA móvil de las 14 variantes + embudo PostHog.
- **[MEDIA]** Advertorial variante repartidores. ¿Historia real del fundador?
- **[ALTA]** QA links de pago. Medir PDP móvil + encuesta PostHog.
- **[ALTA]** Formulario dirección MX. Muñequeras precio final. Merchant Center. **[CRÍTICA]** decisión `DEDE`.
- **[BAJA]** Borrar `PackOfferSelector.tsx`, `GiftPDPUI.tsx`, `GiftCountdown.tsx`, `DeliveryLandingUI.tsx` si sin uso.