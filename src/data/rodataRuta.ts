// ─────────────────────────────────────────────────────────────
// RODATA RUTA — TODO el copy de la PDP /productos/rodata-ruta
// Basado en la PDP de SelleZen (mismo producto / proveedor), adaptado a MX.
// Precios: SIEMPRE desde BD. Reseñas: SOLO reales de RODATA (arrays vacíos = sección oculta).
// Imágenes: '' = hueco pendiente (se muestra un recuadro "Foto pendiente").
// ─────────────────────────────────────────────────────────────

// Auditoría 2026-12-05 (Claude): sin funda (aún no hay stock), "trasero" → nalgas solo en síntomas,
// pasajero → copiloto, "dolor" solo en el título. Detalle en .lovivo/cro-log.md.

import { computeReviewStats, type RodataReview } from './rodataReviews'
import { DELIVERY_RANGE_LABEL } from '@/lib/delivery-estimate'

export const RUTA_SLUG = 'rodata-ruta'
export const RUTA_PASSENGER_SLUG = 'rodata-ruta-pasajero'
export const RUTA_CTA = 'LO QUIERO'

/** Fotos de secciones (las sube el cliente). La galería superior sale del producto en Dashboard. */
// Archivo ORIGINAL (object/public), sin pasar por el transformador de Supabase: el render recortaba las fotos.
const SB_MSG_IMG = 'https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const img = (file: string, _width = 900) => `${SB_MSG_IMG}/${file}`

/** Foto del cojín solo (fondo gris, sin texto), de la galería del producto. Para miniaturas y la tarjeta de cierre. */
const PRODUCT_CLEAN = 'https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/render/image/public/product-images/products/70kc37b9ff.webp?width=600&resize=contain&quality=75'

export const RUTA_IMAGES = {
  offerMain: PRODUCT_CLEAN, // miniatura caja de oferta: cojín piloto (sin texto; la portada con letras no se lee en 60 px)
  productClean: PRODUCT_CLEAN, // tarjeta de cierre
  offerPassenger: '',   // miniatura cojín copiloto
  engCells: img('1796498482117-7csh3tziwrl.webp', 700),   // celdas independientes (mano presionando)
  engChannel: img('1796498482117-wxth08wkuo.webp', 700),  // canal central (pelvis + mapa de presión)
  engVent: img('1796498482117-1syc6b11u6w.webp', 700),    // núcleo ventilado (flujo de aire)
  comparison: img('1796498482117-xyjqsg0yjw.webp'),       // "La diferencia" sin / con
  compat: img('1796498482117-za0rw8em33.webp'),           // rider en carretera con el cojín
  returns: img('1796498482117-bgevb64ovbl.webp'),         // sello 30 días
  height: img('1796498482117-mafshs8re7.webp'),           // "Tu asiento no sube" 2.5 → 0.6 cm
}

export const RUTA_HERO = {
  eyebrow: 'Para rodadas largas · Touring, custom, doble propósito',
  title: 'Se acabó el dolor sobre la moto en las rodadas largas',
  subtitle: 'Rueda 8 horas sin acordarte ni una sola vez de tus nalgas',
  body: 'A los 80 km ya vas buscando cómo sentarte. No es la edad: el asiento de fábrica carga casi todo tu peso en dos puntos y en el coxis. El Rodata Ruta va encima de tu asiento y lo reparte en 186 celdas de gel.',
  passengerHint: '¿Llevas copiloto? Agrégale el suyo aquí abajo.',
}

/** Selector de compatibilidad (2026-12-08): las más comunes en México arriba y luego todas A–Z.
 *  Italika >60% del mercado; Bajaj es la 3a más vendida. Modelos en src/data/rutaFitment.ts (carga aparte). */
export const RUTA_BRANDS_TOP = ['Italika', 'Bajaj', 'Honda', 'Yamaha', 'Suzuki', 'Vento']
export const RUTA_BRANDS_ALL = [
  'Aprilia', 'Bajaj', 'BDS', 'Benda', 'Benelli', 'BMW', 'Bolton', 'Can-Am',
  'Carabela', 'CFLITE', 'CFMOTO', 'Daytona', 'Dinamo', 'Ducati', 'GASGAS', 'Haojue',
  'Harley-Davidson', 'Hercules', 'Hero', 'Honda', 'Husqvarna', 'Hyosung', 'Indian', 'Islo',
  'Italika', 'Jiajue', 'Kawasaki', 'Kayo', 'Keeway', 'KTM', 'Kurazai', 'Kymco',
  'LetBe', 'Lifan', 'MB Motos', 'Montier', 'Morbidelli', 'Moto Avanzada', 'Moto Guzzi', 'Moto Morini',
  'MV Agusta', 'Piaggio', 'Piston', 'QJ Motor', 'Royal Enfield', 'Ryder', 'Sharmax', 'Suzuki',
  'Treck', 'Tribu', 'Triumph', 'TVS', 'UM', 'Veloci', 'Vento', 'Vespa',
  'Victory', 'Voge', 'Yamaha', 'Zmoto', 'Zontes',
]
export const RUTA_BRAND_OTHER = 'Otra / no encuentro mi moto'

// Funda quitada 2026-12-05: no hay stock. Cuando llegue, volver a ponerla (idea: gratis solo con copiloto).
export const RUTA_OFFER = {
  returns: { title: '30 días para probarlo en carretera', sub: 'Si no te convence, te regresamos tu dinero' },
  passenger: {
    title: 'Cojín de copiloto',
    pitch: 'Para que tu copiloto aguante la rodada completa (y deje de pedirte parar).',
  },
}

export const RUTA_BULLETS = [
  'Más kilómetros entre paradas: 186 celdas de gel reparten tu peso en todo el asiento',
  'Adiós nalgas dormidas: el canal del centro le quita la carga al coxis',
  'Se instala en menos de 60 segundos, sin herramientas',
]

export const RUTA_PAYMENTS = ['Visa', 'Mastercard', 'Amex', 'PayPal', 'OXXO', 'SPEI', 'Apple Pay', 'Google Pay']

// Antes "Solo se vende aquí" (cambiado 2026-12-05 con OK del cliente): en México lo venden KASU y Mercado Libre,
// así que se dan razones verificables en vez de exclusividad.
export const RUTA_ONLY_HERE = {
  title: '¿Por qué comprarlo aquí?',
  points: [
    `Sale de México y te llega en ${DELIVERY_RANGE_LABEL}, con número de guía.`,
    '30 días para probarlo: si no te convence, te regresamos tu dinero.',
    'Te atiende por WhatsApp la marca de Rodata One, la faja que usan más de 1,000 riders.',
  ],
}

export const RUTA_SPECS = {
  rider: ['Largo: 40 cm', 'Ancho: 36.5 cm', 'Grosor: 2.5 cm', 'Carga máxima: 160 kg', 'Altura añadida: unos 0.6 cm, tu asiento se queda a la misma altura'],
  passenger: ['Largo: 31 cm', 'Ancho: 21 cm', 'Grosor: 2.5 cm', 'Carga máxima: 160 kg', 'Altura añadida: unos 0.6 cm, tu asiento se queda a la misma altura'],
  note: 'Incluye el cojín y sus 2 correas ajustables.',
}

/** Sección "problema" (nueva 2026-12-05): va antes de Ingeniería. */
export const RUTA_PROBLEM = {
  eyebrow: 'No es la edad. Es el asiento.',
  title: 'El asiento de fábrica está hecho para ir y venir, no para 300 km de carretera.',
  listTitle: '¿Cuántas te pasan?',
  items: [
    'En el kilómetro 80 ya vas buscando cómo sentarte.',
    'En la rodada, tú eres el que pide parar.',
    'Se te duermen las nalgas o te hormiguea la pierna.',
    'Te bajas de la moto con la rabadilla entumida y tardas en enderezarte.',
    'Ya compraste un cojín de espuma y a las semanas quedó plano.',
  ],
  close: 'Si te pasan dos o más, no es que ya no aguantes: es cómo cae tu peso en el asiento. Y no, no se arregla con cualquier cojín.',
}

/** Respuesta compartida: acordeón del buy box y FAQ. */
const FIT_ANSWER = 'Le queda al asiento de piloto de touring, custom, doble propósito, naked y scooter. Mide 40 cm de largo y 36.5 cm de ancho atrás; si tu asiento es más angosto, puede sobresalir un poco de los lados. Sus 2 correas ajustables pasan por debajo del asiento, sin herramientas. ¿Dudas? Mándanos foto de tu asiento por WhatsApp.'

/** Acordeones del buy box (de 7 a 4). Envío y garantía se arman en el componente (usan la fecha estimada). */
export const RUTA_INFO = [
  { q: '¿Le queda a mi moto?', a: FIT_ANSWER },
]

export const RUTA_ENGINEERING = {
  eyebrow: 'La ingeniería detrás de cada kilómetro',
  title: 'Tres piezas que reparten tu peso.',
  items: [
    { img: 'engCells' as const, title: 'Celdas independientes', body: 'Cada celda se comprime por separado bajo tu peso. La presión de tus puntos de apoyo se reparte por todo el asiento en vez de concentrarse en el mismo lugar.',
      points: ['Le quita la carga a los huesos de las nalgas.', 'Firme y flexible a la vez, se adapta a ti sin aguadarse.', 'Mantiene su forma, nunca toca fondo.'] },
    { img: 'engChannel' as const, title: 'Canal central', body: 'Un canal abierto en el centro del cojín quita la presión directa sobre el coxis.',
      points: ['Deja respirar tu coxis.', 'Justo donde la rabadilla se queja primero.', 'Menos presión en los nervios y menos hormigueo.'] },
    { img: 'engVent' as const, title: 'Núcleo ventilado', body: 'Una estructura abierta deja que el aire circule sin parar debajo de ti.',
      points: ['Vas fresco en las rodadas con calor.', 'Menos irritación por el sudor.', 'Se acabaron las rozaduras del asiento.'] },
  ],
}

export const RUTA_COMPARISON = {
  eyebrow: 'No todas las soluciones valen lo mismo',
  title: 'Cojines de aire, de espuma, almohadillas de gel: por qué te dejan tirado.',
  body: 'El cojín de aire resbala y te desestabiliza al frenar. La espuma viscoelástica se aplasta y queda plana en un verano. La almohadilla de gel plana se calienta en cuanto pega el sol. El Rodata Ruta resuelve los tres problemas de golpe con sus 186 celdas independientes, y además la vibración te cansa menos.',
  cols: ['Rodata Ruta', 'Otras soluciones', 'Asiento a medida'],
  rows: [
    { label: 'Nunca toca fondo', v: [true, false, true] },
    { label: 'Estable, no resbala', v: [true, false, true] },
    { label: 'Ventilación integrada', v: [true, false, false] },
    { label: 'Alivia el coxis', v: [true, false, false] },
    { label: 'Te lo llevas a otra moto', v: [true, true, false] },
    { label: 'Precio accesible', v: [true, true, false] },
  ],
}

/** Sección unida 2026-12-08: antes "Compatible con tu moto" + "Tu asiento no sube" (repetían que no se mueve). */
export const RUTA_FIT = {
  eyebrow: 'Compatibilidad y altura',
  title: 'Le queda a tu moto y no te sube',
  body: 'Mide 40 cm de largo y 36.5 cm de ancho atrás, y encaja sobre el asiento de fábrica de touring, custom, doble propósito, naked y scooter. Si tu asiento es más angosto, puede sobresalir un poco de los lados.',
  points: [
    { title: '0.6 cm: imperceptible.', body: 'Si pesas 80 kg, las celdas se aplastan al sentarte: ganas apenas 0.6 cm. Apoyas los pies en el mismo lugar que antes.' },
    { title: 'Tu postura no cambia.', body: 'Ni tu inclinación, ni la distancia al manubrio, ni el ángulo de las rodillas. Sientes la moto exactamente como siempre.' },
    { title: 'No se mueve.', body: 'La base antideslizante y las 2 correas lo pegan a tu asiento: no resbala al frenar ni se mueve en curva, en autopista o con copiloto.' },
  ],
}

export const RUTA_INSTALL = {
  title: 'Se instala en menos de 60 segundos, sin herramientas.',
  steps: ['Quita tu asiento de fábrica.', 'Pasa las correas por debajo.', 'Vuelve a montar el asiento.', 'Coloca el cojín y abrocha las hebillas.'],
  note: 'Sin herramientas, sin cortar nada. Listo, a rodar.',
  /** Video vertical del cliente (2026-12-08), comprimido a 540×960 (~5 MB). Original 1080p en store-videos/messages/…/1796755924117-dbhpucycgk.mp4 */
  video: 'https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/store-videos/cdddcb57-6bb6-4cd1-8062-d3fa8617d1cf/ruta-instalacion-540.mp4',
  poster: 'https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/product-images/cdddcb57-6bb6-4cd1-8062-d3fa8617d1cf/ruta-instalacion-poster-5.webp',
}

export const RUTA_RETURN = {
  eyebrow: 'El riesgo lo corremos nosotros',
  title: 'Rueda 30 días. Si no te convence, te regresamos tu dinero.',
  body: 'Pruébalo donde más se nota: en carretera, a mediodía y con copiloto. Si en 30 días desde que lo recibes no sientes la diferencia, mándanos un WhatsApp y te regresamos tu dinero.',
}


export const RUTA_FOR_WHO = {
  title: 'Para quién está pensado',
  yes: ['Ruedas 1 h o más, o encadenas rutas largas.', 'El dolor te está acabando el coxis, los glúteos o la zona lumbar.', 'Ya probaste cojines de espuma o de aire y no te funcionaron.', 'Llevas una custom, una touring o una trail.', 'No quieres gastar una fortuna en un asiento a medida.'],
  no: ['Solo usas la moto para vueltas de 15 minutos en la ciudad.', 'Quieres tratar por tu cuenta una lesión seria. Ve al médico.', 'Quieres cambiar la altura de tu asiento.'],
}

export const RUTA_FAQ = [
  { q: '¿Le queda a mi moto?', a: FIT_ANSWER },
  { q: '¿Voy a ir sentado más alto?', a: 'No. Te hundes en él, no te subes encima: unos 0.6 cm más si pesas 80 kg. Tus pies tocan el suelo en el mismo lugar y tu inclinación no cambia.' },
  { q: '¿Se resbala en marcha?', a: 'No. La base antideslizante y las correas lo fijan. Aguanta en curva, en autopista y con copiloto.' },
  { q: '¿Se calienta al sol?', a: 'Mientras ruedas, la malla y las celdas dejan pasar el aire. Si dejas la moto estacionada al sol del mediodía, se calienta como cualquier asiento: quítalo o tápalo.' },
  { q: '¿Sirve para mi copiloto?', a: 'Sí. El cojín de copiloto mide 31 × 21 cm. Lo agregas arriba, junto al tuyo.' },
  { q: '¿Cuánto tarda en llegar?', a: `Sale en 24 a 48 horas con número de guía y llega en ${DELIVERY_RANGE_LABEL}. El envío es gratis a todo México.` },
  { q: '¿Cómo se limpia?', a: 'Con un trapo húmedo y jabón suave. Nada de solventes ni agua a presión.' },
  { q: '¿Puedo pagar en OXXO?', a: 'Sí. Puedes pagar con tarjeta, PayPal, en OXXO o por transferencia SPEI.' },
  { q: 'Tengo una lesión (ciática, hernia…), ¿me sirve?', a: 'No es un producto médico ni sustituye un tratamiento. Si tienes una lesión, consulta primero a tu médico. Si lo pruebas, tienes 30 días para devolverlo.' },
  { q: '¿Y si no me convence?', a: 'Tienes 30 días desde que lo recibes. Escríbenos por WhatsApp y te regresamos tu dinero.' },
]

// ── RESEÑAS (SOLO REALES de RODATA — las envía el cliente). Vacío = sección oculta. ──
// Se muestran con el MISMO componente que Rodata One (components/RodataReviews).
export interface RutaMiniReview { name: string; bike: string; city: string; text: string; photo: string }
export interface RutaStory { name: string; age?: number; quote: string; text: string; photo: string }
export type RutaReview = RodataReview

export const RUTA_MINI_REVIEWS: RutaMiniReview[] = []
export const RUTA_STORIES: RutaStory[] = []

/** Reseñas con foto real (lote 2026-12-05). Orden = orden del carrusel y de la tira del buy box. */
export const RUTA_PHOTO_REVIEWS: RutaReview[] = [
  { name: 'Fernando M.', date: '2026-12-04', stars: 5, photo: img('1796502061755-iezs7u5yvfn.webp'), text: 'Me aventé una rodada de 450 km en un día. Normalmente paro cada hora para descansar, pero esta vez aguanté muchísimo más. Muy contento con la compra.' },
  { name: 'Mariana V.', date: '2026-11-24', stars: 4, photo: img('1796502061755-bo73jt3mrpn.webp'), text: 'Las primeras dos rodadas lo sentí un poco firme. Después entendí que justamente eso evita que te hundas demasiado. Ahora siempre lo uso.' },
  { name: 'Óscar T.', date: '2026-11-12', stars: 5, photo: img('1796502061756-n5shv5azdu.webp'), text: 'Súper fácil de instalar. Ajustas las dos correas y listo. No necesitas herramientas ni nada.' },
  { name: 'José Manuel L.', date: '2026-10-18', stars: 5, photo: img('1796502061755-2ef1hflu42e.webp'), text: 'Mucho mejor de lo que esperaba. Me aventé 600 km y terminé bastante cómodo. Totalmente recomendable.' },
  { name: 'Carlos M.', date: '2026-11-09', stars: 2, photo: img('1796502061755-pmn5tmgr7ia.webp'), text: 'Esperaba que fuera más suave.' },
]

// [nombre, fecha ISO, estrellas, texto] — se muestran de la más reciente a la más antigua.
const RUTA_DATED: [string, string, number, string][] = [
  ['Ricardo H.', '2026-12-02', 5, 'Mi mayor problema eran las molestias en el coxis después de una hora de camino. Con el canal que tiene en medio se siente muchísimo menos presión.'],
  ['Alejandro G.', '2026-11-29', 5, 'De las mejores compras que he hecho para mi moto.'],
  ['Eduardo R.', '2026-11-26', 5, 'Me preocupaba que se moviera mientras manejaba, pero con las correas queda muy bien sujeto. Ni en curvas ni al frenar se mueve.'],
  ['Enrique M.', '2026-11-21', 5, 'Con el calor que hace, antes terminaba con el pantalón todo sudado. Con este cojín se nota bastante la diferencia en ventilación.'],
  ['Gabriela C.', '2026-11-17', 5, 'Tengo una moto doble propósito y los recorridos de más de dos horas se me hacían pesados. Ahora disfruto mucho más las salidas de fin de semana.'],
  ['Francisco B.', '2026-11-14', 5, 'Lo que más me gustó es que se sienten menos las vibraciones. Después de 300 km terminé mucho menos cansado de la espalda.'],
  ['Diego P.', '2026-11-08', 4, 'El envío tardó un poquito más de lo esperado, pero el producto valió la pena. Bastante cómodo para viajes largos.'],
  ['Claudia F.', '2026-11-05', 5, 'Ya había probado uno de aire, pero se resbalaba y terminaba desinflándose. Este se mantiene firme y en su lugar.'],
  ['Miguel A.', '2026-11-01', 5, 'Dos días de rodada y casi 15 horas arriba de la moto. La diferencia en comodidad fue enorme. Muy buena compra.'],
  ['Arturo A.', '2026-10-29', 5, 'Pensé que iba a quedar demasiado alto, pero sigo llegando bien al piso. No tuve que cambiar mi postura al manejar.'],
  ['Héctor S.', '2026-10-25', 5, 'Antes se me dormían las piernas después de un rato y tenía que parar seguido. Ahora aguanto mucho más tiempo manejando.'],
  ['David F.', '2026-10-22', 5, 'Valió cada peso. Excelente accesorio para la moto.'],
  ['Rodrigo N.', '2026-10-15', 4, 'Muy buen producto. Lo único que le agregaría sería una bolsita para guardarlo cuando no lo estás usando.'],
  ['Mauricio D.', '2026-10-11', 4, 'Hasta ahorita muy cómodo. Todavía no hago un viaje largo, pero en mis trayectos diarios sí noto la diferencia.'],
  ['José Luis R.', '2026-10-07', 5, 'Llevo tres meses usándolo casi todos los días y sigue igual de firme. Hasta le pedí uno a mi hermano.'],
  ['Roberto T.', '2026-10-03', 5, 'Ocho meses de uso y sigue prácticamente como nuevo. No ha perdido su firmeza. Muy buena calidad.'],
]

// Queja de logística al final (misma convención que Rodata One).
const RUTA_LOGISTICS_COMPLAINTS: RutaReview[] = [
  { name: 'Jorge L.', date: '2026-11-19', stars: 1, text: 'La verdad tienen un desmadre con sus tiempos de entrega. Me dijeron una fecha y terminé esperando mucho más.' },
]

export const RUTA_TEXT_REVIEWS: RutaReview[] = [
  ...RUTA_DATED.map(([name, date, stars, text]) => ({ name, date, stars, text })).sort((a, b) => b.date.localeCompare(a.date)),
  ...RUTA_LOGISTICS_COMPLAINTS,
]

export const RUTA_REVIEWS: RutaReview[] = [...RUTA_PHOTO_REVIEWS, ...RUTA_TEXT_REVIEWS]

/** Reseña destacada en la sección "Tu asiento no sube" (opcional) */
export const RUTA_HEIGHT_REVIEW: RutaReview | null = null

export const RUTA_REVIEW_STATS = (() => {
  const { total, average } = computeReviewStats(RUTA_REVIEWS)
  return { count: total, rating: average }
})()