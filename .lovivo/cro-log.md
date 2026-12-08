# CRO Log
<!-- This file is maintained by Lovivo AI to track conversion optimization work.
     READ this file before starting any CRO analysis to avoid repeating past work.
     UPDATE this file after every change with hypothesis, implementation, and results. -->

## Baseline
<!-- Record your funnel metrics here BEFORE making changes. Update with new baselines after significant changes. -->
<!-- Example:
- **Date**: 2026-03-25
- **Period**: 7 days
- **Funnel**: pageview(225) → viewcontent(203, 90%) → photo_uploaded(8, 3.9%) → addtocart(1) → purchase(0)
- **Bottleneck**: viewcontent → photo_uploaded (96% drop-off)
- **Device split**: Mobile 67%, Desktop 33%
- **Top sources**: direct 45%, meta ads 30%, organic 25%
-->

### 2026-11-11 — Advertorial v2 `/lectura/espalda-baja-moto` (cambios de copy/confianza, NO experimento)
- Hipótesis: menos fugas (links a estudios fuera del cuerpo), más cercanía (sin países), más confianza junto al CTA (rating real, fotos UGC, FAQ calor/talla/envío, microcopy de política) → más clic a PDP y más compra por visita.
- Cambios: estudios sin países + estudio de estudiantes de 22 años · fuentes plegadas al pie (nofollow) · sin etiqueta "Contenido de Rodata" · reseñas Ricardo L./Roberto G./Fernando L. + "★ rating · N reseñas" · tira de fotos reales · FAQ (`advertorial_faq_open`) · cierre "Kilómetro 150" · CTAs "Ver Rodata One y elegir mi talla"/"Elegir mi talla" + microcopy · sticky con estrellas · Pixel custom → `trackCustom`.
- **Leer ~2026-11-25**: % scroll 50/75, `AdvertorialCTAClick`/visita por variante, compras con `utm_term adv_*`. Sin baseline previo limpio (v1 vivió <1 día).

### 2026-10-10 — Baseline PDP móvil antes de "Paso 1" (claridad/confianza, NO experimento)
- 30d: Mobile 3,187 PDP → 229 ATC → 71 compras (**2.2%**) · Desktop 176 → 15 (8.5%)
- Semana 28-sep: PDP 644 → ATC 60 (9.3%) → compra 24 (3.7%). 5–10 oct: 2.8%. Tráfico PDP ~300–650/sem (−75% vs agosto).
- 59 regresos /pagar → PDP en 30d. 46% sale con <10% scroll.
- **Paso 1 aplicado 2026-10-10** (`ProductPageUI.tsx`): sticky bar tras 250px scroll · talla L por default + línea "cómo medir / 1er cambio gratis" ·
  badge "Oferta de Lanzamiento" → "Envío gratis a todo México" · eyebrow oculto en móvil · descripción/bullets movidos debajo del CTA ·
  foto real (casco) como 2ª en galería + dots · tira "Fotos reales de clientes" bajo el CTA · 167 reseñas · claim médico quitado · "30 días de prueba" → "30 días para devolver".
- **Leer**: comparar 14 días (24-oct) CVR móvil PDP→compra, ATC rate y % sticky clicks vs este baseline. Con cautela: mezcla de anuncios cambia.

### 2026-09-04 — Baseline previo al test de precio
- **Periodo**: 30 días
- **Tráfico**: 6,362 visitantes únicos / 9,915 pageviews. **94% mobile.**
- **PDP `/productos/soporte-lumbar-rodata-one`**: 5,793 únicos (91% del tráfico) ≈ 1,350/semana
- Otras páginas: home 344 · `/repartidores` 395 · `/pagar` 336
- **Ventas**: ~130 purchases ≈ 4.3/día ≈ 30/semana
- **CVR PDP ≈ 2.2%** → **RPV ≈ $17.6** por visitante de PDP a $799
- **Fuente dominante**: Facebook + Instagram (~8,200 visitas) = tráfico pagado

## Changes
<!-- Log every CRO change. Format:
### YYYY-MM-DD — Short description
- **Hypothesis**: What you think is wrong and why this change should fix it
- **Change**: What was actually modified
- **Files**: Which files were edited
- **Metric to watch**: Which conversion step should improve
- **Result**: (fill in after 5-7 days) before% → after%, verdict: ✅ kept / ❌ reverted / ➡️ inconclusive
-->

### 2026-12-05 — Rodata Ruta: auditoría de PDP aplicada (copy/estructura, NO experimento)
- **Hypothesis**: la PDP era una copia casi literal de SelleZen (España): "trasero" 13 veces, "dolor" 5, funda prometida sin stock, sin fecha de entrega junto al CTA y sin sección de problema. Hablar como rider mexicano, mostrar la fecha de entrega y quitar lo que no se puede cumplir sube la conversión PDP→compra.
- **Change**: funda fuera (barra, etiqueta de precio, oferta, copiloto) · título "rodadas largas", subtítulo "tus nalgas", descripción nueva · fuera fila de tipos de moto y línea "Tu asiento duro…" · "Otra" en selector → link a WhatsApp · CTA "LO QUIERO" + "Pídelo hoy y te llega entre el …" · trust "30 días para probarlo / Te atendemos por WhatsApp" · acordeones 7→4 (Medidas y qué incluye, ¿Le queda?, Envío, Garantía) · sección nueva "No es la edad. Es el asiento." antes de Ingeniería · Ingeniería/comparativa/compatible/garantía/FAQ sin "trasero"; FAQ +calor al sol, copiloto, tiempo de envío, OXXO · fila "Te lo llevas a otra moto" · cierre con resumen de oferta · OXXO y SPEI en pagos · barra global +1,000 riders. Después (mismo día, con OK del cliente): "Solo se vende aquí" → "¿Por qué comprarlo aquí?" (envío desde México, 30 días, WhatsApp de la marca de Rodata One). Sin tocar: instalación (falta verificar forma rápida), galería (Dashboard), precios (BD).
- **Files**: src/data/rodataRuta.ts, src/components/ruta/RutaBuyBox.tsx, src/components/ruta/RutaSections.tsx, src/pages/ui/RodataRutaPDPUI.tsx, src/templates/EcommerceTemplate.tsx
- **Metric to watch**: CVR PDP Ruta → compra y clics al CTA (móvil). Ojo: producto nuevo, sin baseline limpio; cambia también la mezcla de anuncios.
- **Result**: (leer ~2026-12-12)

### 2026-12-08 — Rodata Ruta: auditoría 2 (orden, encabezado, selector marca + modelo; NO experimento)
- **Hypothesis**: el botón "Comprar ahora" del encabezado mandaba a Rodata One y el logo a la home de la faja (fuga en escritorio y menú de celular); las reseñas estaban hasta la pantalla 6.3 en celular. Arreglar la fuga, subir la prueba social y personalizar la compatibilidad sube la conversión.
- **Change**: "Comprar ahora" → `#buybox`; logo se queda en la PDP; footer con anclas de la PDP; menú + "Opiniones"; sin barra naranja y "-40%" en la galería; orden Ingeniería → Reseñas → Problema → Comparativa; carrusel de Ingeniería en celular; secciones de compatibilidad y altura unidas; selector marca + modelo (61 marcas, ~4,100 modelos: Galgo México + lista pública de SelleZen); miniatura limpia; textos (cierre del problema, rabadilla, nota de medidas). Celular: reseñas de la pantalla 6.3 a la 4.1; página de 17.7 a 15.3 pantallas.
- **Files**: src/templates/EcommerceTemplate.tsx, src/components/BrandLogoLeft.tsx, src/components/ScrollLink.tsx, src/pages/ui/RodataRutaPDPUI.tsx, src/components/ruta/RutaSections.tsx, src/components/ruta/RutaBuyBox.tsx, src/components/ruta/RutaFitSelector.tsx (nuevo), src/data/rodataRuta.ts, src/data/rutaFitment.ts (nuevo)
- **Metric to watch**: CVR PDP Ruta → compra; clics a `#buybox` desde el encabezado; evento `ruta_moto_seleccionada` (qué motos traen los visitantes).
- **Result**: (leer ~2026-12-15)

### 2026-12-08 — Rodata Ruta: revisión final antes de pauta (legibilidad + scroll lateral; NO experimento)
- **Hypothesis**: el público es mayor; un scroll lateral en celulares angostos y textos grises de bajo contraste (2.8:1) estorban la lectura y la confianza.
- **Change**: sin scroll lateral en ningún ancho de 320 a 1024 px (tarjetas de reseña con `min-w-0`, estrellas debajo del nombre como en las tarjetas con foto, rejillas `grid-cols-1`); H1 en celular de 30 px/4 líneas a 26 px/3 líneas; texto del hero 14 → 15 px; respuestas de FAQ, acordeones de la caja de compra, textos de Ingeniería y de Compatibilidad de `steel` a `smoke/80` (~6.8:1); "Si no te convence…" y subtítulos de confianza más grandes y claros. Las reseñas también cambian en Rodata One (componente compartido).
- **Files**: src/components/RodataReviews.tsx, src/components/ruta/RutaSections.tsx, src/components/ruta/RutaBuyBox.tsx, src/pages/ui/RodataRutaPDPUI.tsx
- **Metric to watch**: mismo que la auditoría 2 (se lee junto, ~2026-12-15).
- **Result**: (leer ~2026-12-15)

## Active Experiments
<!-- A/B tests currently running. Include flag_key, start date, variants, and target metric. -->
_(Ninguno activo desde 2026-10-07.)_

### ❌ CERRADO 2026-10-07 — config histórica: Presentación 2.ª unidad al 50% (ver `## Ruled Out`)
- **Estado**: manifiesto `status: "completed"` desde 2026-10-07. Código del selector eliminado de PDP y PDP regalo.
  BOGO `7653e73d` **`active: true`** desde 2026-09-22 20:23 UTC (global: aplica a control y test).
- **Gates al activar**: (1) experiment-results ✅ responde (analysis_version 2). (2) Cotización multi-unidad
  en `/pagar` ❌ NO verificada por el agente (loader `?items=`/`?variant=` roto, browser-test = 1 clic) →
  QA manual pedido al cliente. (3) `DEDE` 98% sigue activo (sin autorización para tocarlo). vitest no ejecutado.
- **Antes**: `status: "paused"`, sin tráfico.
- **flag_key**: `exp-cdddcb57-pdp-second-belt-offer` · manifiesto `src/experiments/rodata-one-pack-presentation.json`
- **Tipo**: `ui` + `purpose: "offer_presentation"` · control/test 50/50 en la MISMA PDP
  `/productos/soporte-lumbar-rodata-one` (`ProductPageUI`) · product_id `400026a2-c277-407c-abbb-d1683f415120`
- **Regla compartida**: BOGO `7653e73d-ce1b-446f-a37d-3eb5cffb9602` — `same_products`, buy 1 get 1 al 50%,
  `max_uses_per_order: 1`. **`active: false`.**
- **Métrica que decide**: `margin_per_exposed_visitor` (cálculo central de Lovivo). NO decidir por clicks
  en el pack, add to cart, CVR sola ni AOV sola. Microeventos diagnósticos: `offer_option_selected`,
  `second_size_selected`.
- **Pregunta**: ¿Presentar claramente la segunda unidad al 50% aumenta el margen por visitante?
- **Limitación aceptada**: la promoción comercial es compartida; el control puede obtenerla si
  manualmente compra dos. Por lo tanto el experimento mide PRESENTACIÓN de la oferta, no descuento vs
  ausencia de descuento.
- **Sanidad esperada a $799** (no hardcodeado, se deriva de catálogo + regla): 1 = $799 · 2 sin promo =
  $1,598 · segunda = $399.50 · pack = $1,198.50. Margen bruto pack ≈ $1,198.50 − 2×$209 = $780.50
  vs $590 de una unidad.
- **Gates antes de activar** (en orden): (1) confirmar que `experiment-results` responde (falló con
  Unauthorized el 2026-09-22); (2) activar BOGO y cotizar en `/pagar` sin pagar: M+L, M+M, 3 y 4 unidades
  — el total del backend debe coincidir con PDP/carrito; (3) revisar que ningún código de descuento
  activo se acumule (hay `VUELVE10` 10% y `DEDE` **98% activo**); (4) recién entonces `status: "active"`.

## Changes
<!-- (see format above) -->
### 2026-09-22 — Infraestructura de oferta de 2 unidades (inactiva, sin efecto visible)
- **Change**: pricing central `src/lib/cart-pricing.ts` (BOGO `same_products` agrupado por producto
  entre tallas, respeta `max_uses_per_order`); carrito y PDP usan la misma función. Fix: el storefront
  solo reconocía `bogo_mode: 'same_product'` y el backend escribe `same_products`.
- **Efecto hoy**: ninguno (0 reglas activas; experimento pausado → todos ven control).

## Ruled Out
<!-- Changes that were tried and didn't work, or hypotheses that were disproven.
     This prevents repeating failed approaches. -->

### 2026-10-07 — Selector pack "2.ª unidad al 50%" en PDP Rodata One NO adoptado (direccional a favor del control)
- **flag_key**: `exp-cdddcb57-pdp-second-belt-offer` · manifiesto `rodata-one-pack-presentation.json` → `status: "completed"`
- **Corrió**: 2026-09-22 → 2026-10-07 (~14.8 días). UI `offer_presentation`, 50/50, métrica `margin_per_exposed_visitor`.
- **Resultados (experiment-results, as_of 2026-10-07)**: Control 826 visitantes · 22 compras · CVR 2.66% · AOV $799 ·
  margen/visitante $11.27 — Test 791 · 17 compras · CVR 2.15% · AOV $869.5 · margen/visitante $9.76 (**−13.4%**).
  Prob. control mejor 67%; backend decía "keep_collecting" (<30 compradores/variante) → NO concluyente estadísticamente.
  Solo ~3 de 17 compradores test llevaron 2 unidades.
- **Veredicto**: ❌ decisión de negocio del cliente: cerrar. Gana control (PDP sin selector, cantidad normal).
- **Cleanup**: quitado `useExperiment`/`OfferExperimentGate`/`PackOfferSelector` de `ProductPageUI.tsx` y `GiftPDPUI.tsx`.
  `HeadlessProduct` conserva lógica `packOffer` inerte (`packUiActive` siempre false). `PackOfferSelector.tsx` sin uso.
- **Regla BOGO `7653e73d` sigue ACTIVA** (no se tocó por instrucción del cliente): quien agregue 2 unidades sigue recibiendo 50% en la 2.ª.
- **Aprendizaje**: la oferta de 2 unidades no tiene suficiente demanda en tráfico frío de Meta (producto de 1 por persona).

### 2026-09-22 — Rodata One $849 NO adoptado · resultado INCONCLUSO (direccional a favor del control)
- **flag_key**: `exp-cdddcb57-rodata-one-price-849` · manifiesto `src/experiments/rodata-one-price-849.json`
  (conservado como historia, `status: "completed"`)
- **PostHog**: Feature Flag 866817 · Experiment 461160
- **Corrió**: 2026-09-04 → 2026-09-22 (~18 días). `product_price` a nivel producto, 50/50,
  control $799 · test $849. `sync_status: synced` durante toda su vida.
- **Hipótesis**: subir a $849 aumenta el ingreso por visitante porque la caída de conversión
  sería menor al 5.9% necesario para compensar los $50 extra de margen.
- **Veredicto**: ➡️ **INCONCLUSO / direccional a favor del control.** Se mantiene $799.
  **$799 NO está probado estadísticamente como ganador.** El test no demostró que $849 fuera peor;
  simplemente no produjo evidencia suficiente para justificar mover el precio.
- **⚠️ NO HAY CIFRAS FINALES. Esto es lo más importante de esta entrada.**
  Al cerrar, `experiment-results` devolvió **`Unauthorized`** — el cálculo central de Lovivo no
  respondió. **No se leyó ni una sola métrica**: ni exposiciones por variante, ni revenue por
  visitante, ni `decision`, ni `data_quality`. El cierre fue una **decisión de negocio tomada a
  ciegas**, no una lectura de datos. Reportado al equipo de Lovivo (feedback
  `68861868-3d39-49cb-a020-125fe9dd73db`).
  **Si alguien en el futuro cita este test como "prueba de que $799 convierte mejor", está
  inventando. No existe tal dato.**
- **Por qué era esperable un inconcluso de todos modos**: el colchón de 5.9% estaba por debajo
  del umbral detectable con este volumen (~15 órdenes/variante/semana). Incluso con la
  herramienta funcionando, lo más probable era no distinguir las variantes.
- **Confound conocido y aceptado**: `compare_at_price` se quedó en $999 en ambas variantes, así
  que el grupo test vio "15% OFF" en vez de "20% OFF". Se probó "la oferta a $849", no el precio
  en abstracto. Un test futuro debería alinear el ancla.
- **Estado del catálogo al cerrar**: verificado con `ecommerce--list-data` — producto y las 4
  tallas en $799 / compare_at $999. **No se tocó ningún precio.** Al pasar a `completed` el
  runtime deja de resolver variantes y todos pagan el precio de catálogo, que ya era el control.
- **Historial**: una primera versión a $899 (2026-09-04) nunca sincronizó y su manifiesto se
  eliminó. El 2026-09-04 se hizo un re-sync de formato neutro para migrar el targeting de la
  flag de `group.store_id` a `person.store_id`.
- **Aprendizajes para el próximo price test**:
  1. Confirmar que `experiment-results` responde **antes** de dejar correr semanas de tráfico
     pagado. Hacer una lectura de control en la primera semana.
  2. Con ~30 órdenes/semana totales, un delta de precio de $50 (6%) es indetectable. Si se
     vuelve a probar precio, usar un salto más grande ($899-$949, colchón >11%) o aceptar de
     entrada que la decisión será comercial.
  3. Mover `compare_at_price` junto con el precio de test para no mezclar precio y % de descuento.

## Micro-Events Status
<!-- Track which micro-events have been instrumented for the main drop-off step.
     Check items as they're added to the codebase. -->
<!-- Example:
- [ ] element_visible (tracks if the key UI element enters viewport)
- [ ] cta_clicked
- [ ] action_started
- [ ] action_completed
- [ ] action_failed (with error_type property)
-->