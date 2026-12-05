# RODATA (rodata.store) — Plan

## Brand & Context
- Marca premium de equipo para motociclistas mexicanos. **Nombre público: "RODATA"** (NUNCA "rodata.mx"). Dominio oficial: **https://rodata.store**
- Producto principal: Rodata One — soporte lumbar (MX$799). **compare_at $1,339 (40% OFF) CONFIRMADO intencional por cliente 2026-10-10.**
- Slug: `soporte-lumbar-rodata-one` (id `400026a2-c277-407c-abbb-d1683f415120`)
- **5 tallas (opción `Talla`, corregidas 2026-12-01)**: "S (60-75cm)", "M (75-90 cm)", "L (90-100 cm)", "XL (100-115 cm)", "XXL (115-135 cm)". Todas $799, compare_at $1,339. `track_inventory: false`. `cost: 209`.
- **DUPLICADO (lo vende la URL regalo)**: id `00155506-c9ce-4e2c-b299-296b948f3254`, slug `soporte-lumbar-rodata-one-899`, tags `lumbar,rodata,no-listar,buen-fin`. $799 / $1,339.
- **Tallas más vendidas: L y XL** → PDP preselecciona L. **Reseñas publicadas: 168** (reales). Rating ≈ **4.6**. **Pedidos: "más de 1,000"**.
- **Muñequeras RODATA (par)** slug `munequeras-rodata`, $449 / $599 PROVISIONAL. **Producto REGALO** id `f29e9557-…`, slug `regalo-munequeras-rodata`, $0.
- **Rodata Ruta (creado 2026-12-05)** = cojín de gel de celdas para asiento de moto, MISMO producto/proveedor que SelleZen (https://es-sellezen.zenrider.co/). id `b5fa81c1-9b39-4fab-80d0-c9c67668b16b`, slug `rodata-ruta`, **$899 / compare $1,499 (real, cliente ya vendió a ese precio)**. Sin variantes. Tags `ruta,cojin,rodata,no-listar` (quitar `no-listar` cuando tenga fotos si se quiere listar).
- **Cojín de Pasajero Rodata Ruta**: id `6e758841-b4a2-4a96-8833-bac3a52a97c0`, slug `rodata-ruta-pasajero`, **$599**, sin compare_at. Solo se vende como upsell (checkbox) dentro de la PDP Ruta; su slug redirige.
- Ruta: mismas specs del proveedor (186 celdas, piloto 40×36.5×2.5, pasajero 31×21×2.5, 160 kg, +0.6 cm con 80 kg). Funda protectora viene incluida → se comunica como "regalo" (sin precio tachado inventado). **30 días** para devolver. Sin regalo extra. Sin versión repartidores. **Cliente PIDIÓ incluir "Solo se vende aquí / copias de Amazon no son nuestras"** (nadie lo vende en MX).
- Tono: directo, técnico-emocional, sin fluff. Habla como rider, no como médico.
- **Avatar 1**: rider carretera → PDP · **Avatar 2**: repartidor → `/repartidores`. Tráfico 94% mobile, ~80% Meta Ads.
- **Política oficial**: 30 días · devolución normal = cliente paga regreso · defectuoso = RODATA cubre · 1er cambio de talla SIN COSTO · reembolso máx 10 días hábiles · envío estándar gratis en MX · preparación 24–48 h.
- WhatsApp: +52 55 3121 5386. **No existe razón social/RFC/dirección/email públicos — NO inventarlos.**
- **Cliente (2026-11-11)**: hablar de QUIÉN se estudió, no de DÓNDE. Anuncios Meta CR-MX-125…138. URL regalo viva hasta agotar muñequeras.

## Design System
- Dark theme: `brand-carbon` #111315, `brand-graphite` #1D2125, `brand-steel` #5E6670, `brand-smoke` #C7CDD3, `brand-offwhite` #F5F7F8
- Amber: `brand-amber` #C98B2E / `brand-amber-light` #E5A842 — único acento. Sora (headings), Inter (body).
- **Identidad pública — `src/lib/brand.ts`**. Páginas legales: `PolicyLayout.tsx`.
- **Guía de tallas = FUENTE ÚNICA `src/lib/size-guide.ts`**. Columna "Tipo": S "Cintura muy delgada" · M "Cintura delgada" · L "Talla promedio" · XL "Complexión robusta" · XXL "Espalda ancha".
- Imágenes Supabase: `render/image/public` + `?width=xxx&quality=75`
- **Landings/PDP dedicadas**: ruta estática antes de `/productos/:slug` + `HeadlessProduct`.
- **PDP Rodata Ruta**: `src/pages/RodataRuta.tsx` → `src/pages/ui/RodataRutaPDPUI.tsx` (hero + galería desde Dashboard + barra oferta + sticky móvil) · `src/components/ruta/RutaBuyBox.tsx` (precio, tipos de moto, selector marca, caja oferta + checkbox pasajero, CTA "MI TRASERO DICE GRACIAS", express checkout, acordeones, "Solo se vende aquí") · `RutaSections.tsx` (ingeniería, historias, comparativa, compatible, instalación, 30 días, opiniones, altura, para quién, FAQ) · `RutaUI.tsx` (SlotImage, CTA, Stars). **TODO el copy + huecos de fotos + reseñas en `src/data/rodataRuta.ts`**. Arrays de reseñas vacíos = secciones ocultas; `SlotImage` con '' = recuadro "Foto pendiente".
  Compra: sin pasajero → `handleBuyNow` (directo a /pagar); con pasajero → ambos al carrito (drawer). Pasajero cargado con `src/hooks/useProductBySlug.ts`.
- **PDP regalo = MISMA `ProductPageUI` con prop `giftOffer`**. Interruptor `GIFT_OFFER_ENABLED` en `src/lib/gift-offer.ts`.
- **Advertorial** `/lectura/espalda-baja-moto`: standalone, `?v=125…138`. Contenido `src/data/advertorialEspalda.ts`.
- **Pixel**: eventos NO estándar con `trackCustom`. Tracking: event_id ÚNICO POR OCURRENCIA.
- **Regla del cliente**: en `/repartidores` SOLO fotos reales. Errores de pago: nunca culpar al cliente. Precios: NUNCA hardcodear.
- **Precio distinto por URL = PRODUCTO DUPLICADO en la BD** con tag `no-listar` + redirect.
- **⚠️ `ecommerce--update-product` con `variants_config` REGENERA IDs de variantes.**
- `isListableProduct()` filtra `no-listar`. `HeadlessIndex` es FORBIDDEN.
- Copy devolución: "30 días para devolver", NO "garantía". Sin claims médicos. **NO "Oferta de Lanzamiento"**. Urgencia SOLO real. Vibración: "te cansa menos", PROHIBIDO "elimina".
- **Reseñas Rodata One: `src/data/rodataReviews.ts`** (`REVIEW_STATS`). **Reseñas Ruta: `RUTA_*` en `src/data/rodataRuta.ts`** (`RUTA_REVIEW_STATS`).
- **CHECKOUT**: con pedido, totales = valores del pedido (`src/lib/order-totals.ts`). Confirmación de entrega: `ConfirmDeliveryCard` + `/pedido/confirmar?token=`.

## Active Plan

### 🪑 Rodata Ruta — PDP CONSTRUIDA 2026-12-05 (esperando fotos y reseñas del cliente)
- URL: `/productos/rodata-ruta`. Productos creados en BD (ver Brand).
- **Siguiente**: cliente sube fotos al producto (galería) + fotos de secciones → poner URLs en `RUTA_IMAGES`; reseñas reales → `RUTA_MINI_REVIEWS`, `RUTA_STORIES`, `RUTA_REVIEWS`, `RUTA_HEIGHT_REVIEW`.
- Luego: QA móvil, compra de prueba con y sin pasajero, decidir si quitar `no-listar`.

### 📦 Confirmación datos de entrega (CONSTRUIDO 2026-12-03) — Pendiente QA real + enlace en email Lovivo.
### 🎁 URL regalo "hasta agotar" — **Cuando se acaben → `GIFT_OFFER_ENABLED = false`**.
### 📰 Advertorial v2 (2026-11-11) — ¿Historia real del fundador?
### 📱 Mejora PDP móvil — Pasos 3–5 pendientes. 🏠 Formulario dirección MX (PLANEADO).

## Recent Changes
- **🪑 Rodata Ruta: productos creados ($899/$1,499 + pasajero $599) y PDP completa `/productos/rodata-ruta` clon de SelleZen (2026-12-05)**.
- **🪑 Análisis completo PDP SelleZen + plan Rodata Ruta (2026-12-05)**.
- **📦 Confirmación de datos de entrega en /gracias + /pedido/confirmar (2026-12-03)**.
- **📏 Columna "Tipo" de guía de tallas (2026-12-01)**.
- **📏 Tallas corregidas S 60–75 … XXL 115–135 (2026-12-01)**.
- **📏 Talla XXL + guía central `size-guide.ts` (2026-12-01)**.
- **🎁 URL regalo reactivada sin fecha (2026-11-19)**.
- **🛍️ Logo Buen Fin oficial (2026-11-11)**.
- **🛍️ URL Buen Fin: duplicado a $799 (2026-11-11)**.
- **🛍️ URL regalo → oferta Buen Fin (2026-11-11)**.
- **📰 Advertorial: bloque 5 foto coche-vs-moto (2026-11-11)**.
- **📰 Advertorial: variantes `?v=125…138` (2026-11-11)**.
- **📰 Advertorial v2 (2026-11-11)**.
- **📰 Advertorial `/lectura/espalda-baja-moto` (2026-11-11)**.
- **🔁 URL regalo unificada con PDP normal (2026-10-26)**.

## Image Inventory
- `SB_PROD` = `https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/render/image/public/product-images/cdddcb57-6bb6-4cd1-8062-d3fa8617d1cf`
- `SB_MSG` = `.../render/image/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1`
- **Rodata Ruta**: fotos PENDIENTES del cliente. Huecos en `RUTA_IMAGES` (offerMain, offerCover, offerPassenger, engCells, engChannel, engVent, comparison, compat, heightFeet, heightCut, forYou, notForYou). Galería = imágenes del producto en Dashboard. Referencia SelleZen (capturas): `message-images/…/1796485999804-ed2n5r74pf4.webp` (desktop), `…-2p54ipy2ey6.webp` (móvil).
- **Anuncios advertorial CR-MX (1:1)** `SB_MSG/`: 125 `1794420461297-6t16v1adhd6` · 126 `1794420461298-pa4gy6tk98` · 127 `…-gozxkcg96dj` · 128 `…-qk0u2y7eswn` (default) · 129 `…-45v9h42v3jd` · 130 `…-b5u75g7jkme` · 131 `…-9xzxueaao8t` · 132 `…-lwezis2obqk` · 133 `…-21cj3hu2vgf` · 134 `…-q3xeo7zz6t`.
- **UGC REALES** `SB_MSG/1791657732114-`: `ghaahb3lsec.webp` Alan M., `u068d1b4pr.webp` Pablo B., `c3mx3z3w5kt.webp` Esteban V. · `SB_MSG/1791663680441-`: `cr0tattp1ss.webp` Leonel B., `8818z991fgk.webp` Emilio Z.
- `FEAT_IMG_2` `SB_MSG/1791664562254-pgzyfsa1vdo.webp`. `FEAT_IMG_1` `SB_MSG/1775777133671-80hvv9dmxa.webp`.
- Catálogo lumbar: `product-images/products/` `zcop2dp0bh` (hero), `j8kw94s83hn`, `pjleekrch4l`, `b5mg4lv2qbf`, `0evbcgfgplnh`.
- Kit regalo `SB_PROD/kit-rodata-one-munequeras.webp`. Muñequeras `SB_MSG/1790638502334-*`. Home HERO `SB_MSG/1775772513540-16g7elmcuii.webp`. Repartidor real `SB_MSG/1787249204164-*`, `1787251752010-*`.

## Known Issues
- **Rodata Ruta (2026-12-05)**: sin fotos (se ven recuadros "Foto pendiente") y sin reseñas (secciones ocultas). Sin QA de compra. Con pasajero marcado no hay pago exprés (va al carrito).
- **Confirmación de entrega (2026-12-03)**: sin QA con pedido pagado real.
- **imagegen sin créditos (2026-11-11)**.
- `GiftPDPUI.tsx`, `GiftCountdown.tsx`, `DeliveryLandingUI.tsx` sin uso.
- "4.9 · +800 riders" hardcodeado en `StripePayment.tsx` y barra superior. Checkout: etiquetas Stripe confusas, sin Colonia, `clients-upsert` 400, "Garantía 30 días" en `StripePayment.tsx`, código `DEDE` 98%, `useURLCartLoader` roto.

## Pending / Future Sessions
- **[ALTA]** Rodata Ruta: cargar fotos + reseñas del cliente, QA móvil y compra de prueba (con/sin pasajero), quitar `no-listar` si se quiere en home.
- **[ALTA]** QA confirmación de entrega. Apagar URL regalo al agotar. QA URL regalo y XXL.
- **[ALTA]** Advertorial QA 14 variantes + embudo PostHog. QA links de pago. Formulario dirección MX.
- **[MEDIA]** Advertorial repartidores. Muñequeras precio final. Merchant Center. **[CRÍTICA]** decisión `DEDE`.
- **[BAJA]** Borrar `PackOfferSelector.tsx`, `GiftPDPUI.tsx`, `GiftCountdown.tsx`, `DeliveryLandingUI.tsx`.