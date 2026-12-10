# RODATA (rodata.store) — Plan

## Brand & Context
- Marca premium de equipo para motociclistas mexicanos. **Nombre público: "RODATA"** (NUNCA "rodata.mx"). Dominio oficial: **https://rodata.store**
- Producto principal: Rodata One — soporte lumbar (MX$799). **compare_at $1,339 (40% OFF) CONFIRMADO intencional por cliente 2026-10-10.**
- Slug: `soporte-lumbar-rodata-one` (id `400026a2-c277-407c-abbb-d1683f415120`)
- **5 tallas (opción `Talla`, corregidas 2026-12-01)**: "S (60-75cm)", "M (75-90 cm)", "L (90-100 cm)", "XL (100-115 cm)", "XXL (115-135 cm)". Todas $799, compare_at $1,339. `track_inventory: false`. `cost: 209`.
- **DUPLICADO (lo vende la URL regalo)**: id `00155506-c9ce-4e2c-b299-296b948f3254`, slug `soporte-lumbar-rodata-one-899`, tags `lumbar,rodata,no-listar,buen-fin`. $799 / $1,339.
- **Tallas más vendidas: L y XL** → PDP preselecciona L. **Reseñas publicadas: 168** (reales). Rating ≈ **4.6**. **Pedidos: "más de 1,000"**.
- **Muñequeras RODATA (par)** slug `munequeras-rodata`, $449 / $599 PROVISIONAL. **Producto REGALO** id `f29e9557-…`, slug `regalo-munequeras-rodata`, $0.
- **Rodata Ruta (creado 2026-12-05)** = cojín de gel de celdas para asiento de moto, MISMO producto/proveedor que SelleZen. id `b5fa81c1-9b39-4fab-80d0-c9c67668b16b`, slug `rodata-ruta`, **$899 / compare $1,499 (real)**. Sin variantes. Tags `ruta,cojin,rodata,no-listar`.
- **Cojín de Pasajero Rodata Ruta**: id `6e758841-b4a2-4a96-8833-bac3a52a97c0`, slug `rodata-ruta-pasajero`, **$599**, sin compare_at. Solo upsell (checkbox) en PDP Ruta.
- Ruta: specs proveedor (186 celdas, piloto 40×36.5×2.5, pasajero 31×21×2.5, 160 kg, +0.6 cm con 80 kg). **Funda QUITADA de la PDP 2026-12-05 (aún no hay stock; volver a ponerla cuando llegue, idea: gratis solo con copiloto)**. Copy sin "trasero" (nalgas solo en síntomas), pasajero → **copiloto**, CTA **"LO QUIERO"**. **30 días** para devolver. Caja "¿Por qué comprarlo aquí?" (en MX lo venden KASU y Mercado Libre). "Para quién" sigue FUERA (decisión del cliente). **Video de instalación del cliente puesto 2026-12-08.** **Reseñas Ruta: 22 reales, rating 4.5.**
- Tono: directo, técnico-emocional, sin fluff. Habla como rider, no como médico.
- **Avatar 1**: rider carretera → PDP · **Avatar 2**: repartidor → `/repartidores`. Tráfico 94% mobile, ~80% Meta Ads.
- **Política oficial**: 30 días · devolución normal = cliente paga regreso · defectuoso = RODATA cubre · 1er cambio de talla SIN COSTO · reembolso máx 10 días hábiles · envío estándar gratis en MX · preparación 24–48 h.
- WhatsApp: +52 55 3121 5386 (`whatsappUrl()` en `src/lib/brand.ts`). **No existe razón social/RFC/dirección/email públicos — NO inventarlos.**
- **Cliente (2026-11-11)**: hablar de QUIÉN se estudió, no de DÓNDE. Anuncios Meta CR-MX-125…138. URL regalo viva hasta agotar muñequeras.
- **Sin promociones automáticas activas (2026-12-10)**. La única regla (`7653e73d-…` "Rodata One — 2.ª unidad al 50%", bogo) está `active: false`.

## Design System
- Dark theme: `brand-carbon` #111315, `brand-graphite` #1D2125, `brand-steel` #5E6670, `brand-smoke` #C7CDD3, `brand-offwhite` #F5F7F8
- Amber: `brand-amber` #C98B2E / `brand-amber-light` #E5A842 — único acento. Sora (headings), Inter (body).
- **Token `whatsapp` #25D366 (2026-12-10)** en tailwind → `text-whatsapp`. (Rodata One aún usa `text-[#25D366]` hardcodeado; no tocar.)
- **Identidad pública — `src/lib/brand.ts`**. Páginas legales: `PolicyLayout.tsx`.
- **Guía de tallas = FUENTE ÚNICA `src/lib/size-guide.ts`**.
- Imágenes Supabase: `render/image/public` + `?width=xxx&quality=75`. **⚠️ El render de Supabase RECORTA fotos**. Para fotos que deben verse COMPLETAS usar `storage/v1/object/public/...` (original).
- **Cliente prefiere espacios de imagen 1:1 y fotos COMPLETAS** — 2026-12-05. **Rodata One se queda como está.**
- **Videos (2026-12-08)**: comprimir con `videoedit--edit_video` resize 540×960 (vertical) → ~5 MB; servir desde Supabase `store-videos`, NUNCA dejar el mp4 en `public/` (borrar copias staged). Componente `src/components/ruta/RutaInstallVideo.tsx`: `preload="none"`, muted/loop/playsInline, play/pausa por IntersectionObserver, tap = pausa/play, póster webp de un fotograma.
- **Landings/PDP dedicadas**: ruta estática antes de `/productos/:slug` + `HeadlessProduct`.
- **PDP Rodata Ruta**: `src/pages/RodataRuta.tsx` → `src/pages/ui/RodataRutaPDPUI.tsx` · `src/components/ruta/RutaBuyBox.tsx` · `RutaSections.tsx` (ingeniería → opiniones → problema → comparativa → le queda/no sube → **instalación con video** → 30 días → FAQ → cierre) · `RutaUI.tsx`. **Copy + fotos + reseñas + video en `src/data/rodataRuta.ts`**.
- **Buy box Ruta (orden)**: precio → selector moto → caja oferta → bullets → CTA → fotos clientes → trust → mini reseñas → acordeones → **link WhatsApp "¿Tienes dudas?"** → "¿Por qué comprarlo aquí?".
- **`src/components/RodataReviews.tsx` es REUTILIZABLE**: props `photoReviews`, `textReviews`, `productName`, `className`.
- **PDP regalo = MISMA `ProductPageUI` con prop `giftOffer`**. Interruptor `GIFT_OFFER_ENABLED` en `src/lib/gift-offer.ts`.
- **Advertorial** `/lectura/espalda-baja-moto`: standalone, `?v=125…138`. Contenido `src/data/advertorialEspalda.ts`.
- **Pixel**: eventos NO estándar con `trackCustom`. event_id ÚNICO POR OCURRENCIA.
- **Regla del cliente**: en `/repartidores` SOLO fotos reales. Errores de pago: nunca culpar al cliente. Precios: NUNCA hardcodear.
- **Precio distinto por URL = PRODUCTO DUPLICADO en la BD** con tag `no-listar` + redirect.
- **⚠️ `ecommerce--update-product` con `variants_config` REGENERA IDs de variantes.**
- `isListableProduct()` filtra `no-listar`. `HeadlessIndex` es FORBIDDEN.
- **Promociones automáticas**: única fuente `src/hooks/usePriceRules.ts` (carrito lateral, /carrito, PDP, badges). Filtra en código `active = true` + `starts_at/ends_at` (la base de datos NO las filtra sola). Para apagar una promo: `ecommerce--update-price-rule active=false`.
- Copy devolución: "30 días para devolver", NO "garantía". Sin claims médicos. **NO "Oferta de Lanzamiento"**. Urgencia SOLO real. Vibración: "te cansa menos", PROHIBIDO "elimina".
- Reseñas: NUNCA inventar. Quejas de logística al final de la lista.
- **CHECKOUT**: con pedido, totales = valores del pedido (`src/lib/order-totals.ts`). Confirmación de entrega: `ConfirmDeliveryCard` + `/pedido/confirmar?token=`.

## Active Plan

### 🪑 Rodata Ruta — PDP CONSTRUIDA 2026-12-05; video de instalación 2026-12-08; WhatsApp 2026-12-10
- URL: `/productos/rodata-ruta`.
- **Siguiente**: miniaturas de la caja de oferta (`offerMain`, `offerCover`, `offerPassenger`); opcional `RUTA_STORIES` / `RUTA_HEIGHT_REVIEW` (p. ej. Arturo A. "sigo llegando bien al piso").
- Luego: QA móvil (incluye video en iPhone modo ahorro), compra de prueba con y sin pasajero, decidir si quitar `no-listar`.

### 📦 Confirmación datos de entrega (CONSTRUIDO 2026-12-03) — Pendiente QA real + enlace en email Lovivo.
### 🎁 URL regalo "hasta agotar" — **Cuando se acaben → `GIFT_OFFER_ENABLED = false`**.
### 📰 Advertorial v2 (2026-11-11) — ¿Historia real del fundador?
### 📱 Mejora PDP móvil — Pasos 3–5 pendientes. 🏠 Formulario dirección MX (PLANEADO).

## Recent Changes
- **💬 Ruta: link "¿Tienes dudas? Escríbenos por WhatsApp" en la buy box (2026-12-10)**: debajo de los acordeones (medidas/compatibilidad/envío/devolución), antes de "¿Por qué comprarlo aquí?". Mensaje: "Hola, tengo una duda sobre el cojín Rodata Ruta". Texto 14 px (Rodata One usa 12 px). Nuevo token tailwind `whatsapp`.
- **🛒 Carrito: quitada la promo fantasma "Segunda unidad al 50%" (2026-12-10)**: la regla estaba apagada en la BD pero el carrito la seguía restando (−$400 con 2 piezas) y el checkout no → precio distinto. Causa: `usePriceRules` no filtraba `active`. Ahora filtra activas + vigentes. Afecta carrito lateral, /carrito, cotización PDP y badges.
- **🔎 Ruta: revisión final antes de pauta (2026-12-08, Claude)**: sin scroll lateral de 320 a 1024 px (reseñas: `min-w-0` + estrellas debajo del nombre, también en Rodata One); H1 celular 26 px (3 líneas); hero 15 px; textos de FAQ/acordeones/Ingeniería/Compatibilidad en `text-brand-smoke/80` (no volver a `text-brand-steel` en párrafos: contraste 2.8:1, público mayor).
- **🎬 Ruta: video de instalación del cliente en "Se instala en menos de 60 segundos" (2026-12-08)**: original 1080×1920 21 MB → 540×960 5.2 MB; póster = fotograma con cojín puesto. Celular: título → video (máx 300 px) → pasos 2×2. Desktop: video izq (340 px) + pasos en lista der. Carga diferida, sin sonido, en bucle, se pausa fuera de pantalla.
- **🪑 Ruta: auditoría 2 aplicada (2026-12-08, Claude)**: orden Ingeniería → Reseñas → Problema → Comparativa; Ingeniería en carrusel en celular; "Compatible" + "Tu asiento no sube" unidas (`RUTA_FIT`); sin barra naranja, "-40%" sobre la galería; selector marca + modelo (`RutaFitSelector`, `src/data/rutaFitment.ts`; evento PostHog `ruta_moto_seleccionada`). `EcommerceTemplate` acepta `buyHref`, `logoHref`, `footerBlurb`, `whatsappMessage`.
- **🪑 Ruta: "Solo se vende aquí" → "¿Por qué comprarlo aquí?" (2026-12-05)**. Flujo: cambios directo a `main`; el cliente publica desde Lovivo.
- **🪑 Ruta: auditoría vs ZenRider/Motocush/BikerZonez/KASU aplicada (2026-12-05)**. Detalle en cro-log.
- **⭐ Ruta: 22 reseñas reales (5 con foto) + tira "Fotos reales de clientes · Ver todas" (2026-12-05)**.
- **🪑 Ruta: fotos de secciones ORIGINALES (`object/public`) + `SlotImage` `object-contain` (2026-12-05)**.
- **🪑 Ruta: 7 fotos reales en secciones, quitada "Para quién" (2026-12-05)**.
- **🪑 Rodata Ruta: productos creados y PDP completa (2026-12-05)**.
- **🪑 Análisis completo PDP SelleZen + plan Rodata Ruta (2026-12-05)**.
- **📦 Confirmación de datos de entrega en /gracias + /pedido/confirmar (2026-12-03)**.
- **📏 Columna "Tipo" de guía de tallas (2026-12-01)**.
- **📏 Tallas corregidas S 60–75 … XXL 115–135 (2026-12-01)**.

## Image Inventory
- `SB_PROD` = `https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/render/image/public/product-images/cdddcb57-6bb6-4cd1-8062-d3fa8617d1cf`
- `SB_MSG` = `.../render/image/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1` (Ruta usa `.../object/public/message-images/...`)
- **Video instalación Ruta (2026-12-08)**: `.../object/public/store-videos/cdddcb57-6bb6-4cd1-8062-d3fa8617d1cf/ruta-instalacion-540.mp4` (en uso) · póster `.../object/public/product-images/cdddcb57-…/ruta-instalacion-poster-5.webp` · original `store-videos/messages/0f3c776b-…/1796755924117-dbhpucycgk.mp4`.
- **Rodata Ruta secciones** `SB_MSG/1796498482117-`: `7csh3tziwrl` engCells · `wxth08wkuo` engChannel · `1syc6b11u6w` engVent · `xyjqsg0yjw` comparison · `za0rw8em33` compat · `bgevb64ovbl` returns · `mafshs8re7` height. Pendientes: offerMain/offerCover/offerPassenger.
- **Rodata Ruta reseñas con foto (1:1)** `SB_MSG/1796502061755-`: `iezs7u5yvfn` Fernando M. · `bo73jt3mrpn` Mariana V. · `2ef1hflu42e` José Manuel L. · `pmn5tmgr7ia` Carlos M. · `1796502061756-n5shv5azdu` Óscar T.
- **Anuncios advertorial CR-MX (1:1)** `SB_MSG/`: 125 `1794420461297-6t16v1adhd6` · 126 `1794420461298-pa4gy6tk98` · 127 `…-gozxkcg96dj` · 128 `…-qk0u2y7eswn` (default) · 129 `…-45v9h42v3jd` · 130 `…-b5u75g7jkme` · 131 `…-9xzxueaao8t` · 132 `…-lwezis2obqk` · 133 `…-21cj3hu2vgf` · 134 `…-q3xeo7zz6t`.
- **UGC REALES Rodata One** `SB_MSG/1791657732114-`: `ghaahb3lsec.webp` Alan M., `u068d1b4pr.webp` Pablo B., `c3mx3z3w5kt.webp` Esteban V. · `SB_MSG/1791663680441-`: `cr0tattp1ss.webp` Leonel B., `8818z991fgk.webp` Emilio Z.
- `FEAT_IMG_2` `SB_MSG/1791664562254-pgzyfsa1vdo.webp`. `FEAT_IMG_1` `SB_MSG/1775777133671-80hvv9dmxa.webp`.
- Catálogo lumbar: `product-images/products/` `zcop2dp0bh` (hero), `j8kw94s83hn`, `pjleekrch4l`, `b5mg4lv2qbf`, `0evbcgfgplnh`.
- Kit regalo `SB_PROD/kit-rodata-one-munequeras.webp`. Muñequeras `SB_MSG/1790638502334-*`. Home HERO `SB_MSG/1775772513540-16g7elmcuii.webp`. Repartidor real `SB_MSG/1787249204164-*`, `1787251752010-*`.

## Known Issues
- **Rodata One y demás páginas**: NO tocar sus imágenes (2026-12-05).
- **Carritos guardados (2026-12-10)**: tras publicar, el carrito ya no resta la promo apagada. Verificar en vivo con 2 piezas de Rodata One que carrito = checkout ($1,598).
- **Rodata Ruta (2026-12-05)**: sin QA de compra. Con pasajero marcado no hay pago exprés. Foto de 30 días y galería dicen "garantía" (imagen del cliente, avisado). Acordeón de la buy box se titula "Garantía de 30 días" (revisar contra regla de copy). Fotos de secciones/reseñas en tamaño original (más peso).
- **Video instalación (2026-12-08)**: se reproduce sin sonido (no se revisó si trae audio). En iPhone con modo ahorro de batería puede no arrancar solo → aparece botón play.
- **Confirmación de entrega (2026-12-03)**: sin QA con pedido pagado real.
- **imagegen sin créditos (2026-11-11)**.
- `GiftPDPUI.tsx`, `GiftCountdown.tsx`, `DeliveryLandingUI.tsx` sin uso.
- "4.9 · +800 riders" hardcodeado en `StripePayment.tsx` y barra superior. Checkout: etiquetas Stripe confusas, sin Colonia, `clients-upsert` 400, "Garantía 30 días" en `StripePayment.tsx`, código `DEDE` 98%, `useURLCartLoader` roto.

## Pending / Future Sessions
- **[ALTA]** Rodata Ruta: miniaturas de oferta, QA móvil (video incluido) y compra de prueba (con/sin pasajero), quitar `no-listar` si se quiere en home.
- **[ALTA]** QA confirmación de entrega. Apagar URL regalo al agotar. QA URL regalo y XXL.
- **[ALTA]** Advertorial QA 14 variantes + embudo PostHog. QA links de pago. Formulario dirección MX.
- **[MEDIA]** Advertorial repartidores. Muñequeras precio final. Merchant Center. **[CRÍTICA]** decisión `DEDE`.
- **[BAJA]** Borrar `PackOfferSelector.tsx`, `GiftPDPUI.tsx`, `GiftCountdown.tsx`, `DeliveryLandingUI.tsx`, experimento `rodata-one-pack-presentation.json` (concluido).