// ─────────────────────────────────────────────────────────────
// RODATA RUTA — TODO el copy de la PDP /productos/rodata-ruta
// Basado en la PDP de SelleZen (mismo producto / proveedor), adaptado a MX.
// Precios: SIEMPRE desde BD. Reseñas: SOLO reales de RODATA (arrays vacíos = sección oculta).
// Imágenes: '' = hueco pendiente (se muestra un recuadro "Foto pendiente").
// ─────────────────────────────────────────────────────────────

import { computeReviewStats, type RodataReview } from './rodataReviews'

export const RUTA_SLUG = 'rodata-ruta'
export const RUTA_PASSENGER_SLUG = 'rodata-ruta-pasajero'
export const RUTA_CTA = 'MI TRASERO DICE GRACIAS'

/** Fotos de secciones (las sube el cliente). La galería superior sale del producto en Dashboard. */
// Archivo ORIGINAL (object/public), sin pasar por el transformador de Supabase: el render recortaba las fotos.
const SB_MSG_IMG = 'https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const img = (file: string, _width = 900) => `${SB_MSG_IMG}/${file}`

export const RUTA_IMAGES = {
  offerMain: '',        // miniatura caja de oferta: cojín piloto
  offerCover: '',       // miniatura funda protectora
  offerPassenger: '',   // miniatura cojín pasajero
  engCells: img('1796498482117-7csh3tziwrl.webp', 700),   // celdas independientes (mano presionando)
  engChannel: img('1796498482117-wxth08wkuo.webp', 700),  // canal central (pelvis + mapa de presión)
  engVent: img('1796498482117-1syc6b11u6w.webp', 700),    // núcleo ventilado (flujo de aire)
  comparison: img('1796498482117-xyjqsg0yjw.webp'),       // "La diferencia" sin / con
  compat: img('1796498482117-za0rw8em33.webp'),           // rider en carretera con el cojín
  returns: img('1796498482117-bgevb64ovbl.webp'),         // sello 30 días
  height: img('1796498482117-mafshs8re7.webp'),           // "Tu asiento no sube" 2.5 → 0.6 cm
}

export const RUTA_HERO = {
  eyebrow: 'Para rutas largas · Touring, custom, trail',
  title: 'Se acabó el dolor sobre la moto en las rutas largas',
  subtitle: 'Rueda 8 horas sin acordarte ni una sola vez de tu trasero',
  body: 'Tu asiento de fábrica te castiga el coxis y la zona lumbar en cuanto llevas una hora de ruta. Este cojín de celdas convierte el asiento duro en un apoyo firme. Por fin puedes rodar todo el día sin dolor.',
  priceNote: 'Tu asiento duro pasa a ser firme y cómodo.',
  passengerHint: '¿Sueles llevar a alguien atrás? Échale un ojo al Cojín de Pasajero (opción más abajo).',
}

export const RUTA_BIKE_TYPES = ['Touring', 'Custom', 'Trail', 'Deportiva', 'Scooter', 'Y más']

export const RUTA_BRANDS = [
  'Italika', 'Honda', 'Yamaha', 'Suzuki', 'Bajaj', 'Vento', 'Kawasaki', 'KTM', 'BMW',
  'Harley-Davidson', 'Royal Enfield', 'Triumph', 'Ducati', 'Benelli', 'CFMOTO', 'Kymco',
  'Hero', 'TVS', 'Dinamo', 'Carabela', 'Indian', 'Voge', 'Otra / no encuentro mi moto',
]

export const RUTA_OFFER = {
  cover: { title: 'La Funda protectora', perks: ['Anti-UV', 'Impermeable', 'Antipolvo'] },
  returns: { title: '30 días para devolver' },
  passenger: {
    title: 'Cojín de Pasajero',
    pitch: 'Piensa también en el trasero de quien va atrás 😏 Que tu pasajera favorita también vaya cómoda.',
    extra: '+ su propia funda de regalo',
  },
}

export const RUTA_BULLETS = [
  'Mantiene el coxis y la zona lumbar en su posición natural',
  'Menos hormigueo, y la vibración te cansa menos',
  'Resistente y diseñado para viajes largos en moto',
]

export const RUTA_PAYMENTS = ['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay', 'Google Pay']

export const RUTA_ONLY_HERE = {
  title: 'Solo se vende aquí.',
  body: 'Si tu coxis y tu zona lumbar no notan la diferencia, tienes 30 días para devolverlo. Las copias que se venden en Amazon y en otros sitios no son nuestras. Solo aquí encontrarás el Rodata Ruta auténtico.',
}

export const RUTA_SPECS = {
  rider: ['Largo: 40 cm', 'Ancho: 36.5 cm', 'Grosor: 2.5 cm', 'Carga máxima: 160 kg', 'Altura añadida: unos 0.6 cm, tu asiento se queda a la misma altura'],
  passenger: ['Largo: 31 cm', 'Ancho: 21 cm', 'Grosor: 2.5 cm', 'Carga máxima: 160 kg', 'Altura añadida: unos 0.6 cm, tu asiento se queda a la misma altura'],
  note: 'Los dos cojines vienen con correas ajustables: se adaptan a cualquier asiento de moto.',
}

/** Acordeones del buy box. Envío/devolución se arman en el componente (usan la fecha estimada). */
export const RUTA_INFO = [
  { q: 'Cómo funciona', a: 'Un cojín de celdas que se coloca sobre tu asiento de fábrica. Las celdas reparten la presión en vez de cargarla toda sobre tus isquiones (los huesos del trasero). El canal central libera el coxis. El aire circula por debajo. La pelvis se queda recta y las lumbares dejan de compensar. Te sientas, ruedas y te olvidas del dolor.' },
  { q: '¿Es compatible con mi moto?', a: 'Sí. El Rodata Ruta se adapta a todos los asientos: touring, custom, trail, deportiva y scooter. Sus 2 correas ajustables pasan por debajo del asiento, sin herramientas ni modificaciones.' },
  { q: '¿Me sube la altura del asiento?', a: 'Apenas: unos 0.6 cm una vez sentado, si pesas 80 kg. Te hundes en él, no te subes encima. Tus pies tocan el suelo en el mismo lugar que antes.' },
  { q: '¿Hasta qué peso aguanta?', a: 'Hasta 160 kg. Las celdas reparten tu peso en vez de cargarlo sobre tus isquiones (los huesos del trasero).' },
]

export const RUTA_ENGINEERING = {
  eyebrow: 'La ingeniería detrás de cada kilómetro',
  title: 'Tres piezas de ingeniería que acaban con tu dolor.',
  items: [
    { img: 'engCells' as const, title: 'Celdas independientes', body: 'Cada celda se comprime por separado bajo tu peso. La presión de tus puntos de apoyo se reparte por todo el asiento en vez de concentrarse en el mismo lugar.',
      points: ['Quita la presión que te castiga los huesos del trasero.', 'Firme y flexible a la vez, se adapta a ti sin aguadarse.', 'Mantiene su forma, nunca toca fondo.'] },
    { img: 'engChannel' as const, title: 'Canal central', body: 'Un canal abierto en el centro del cojín quita la presión directa sobre el coxis.',
      points: ['Deja respirar tu coxis.', 'Actúa justo donde empieza el dolor.', 'Menos presión en los nervios y menos hormigueo.'] },
    { img: 'engVent' as const, title: 'Núcleo ventilado', body: 'Una estructura abierta deja que el aire circule sin parar bajo tu trasero.',
      points: ['Vas fresco en las rutas de calor.', 'Menos irritación por el sudor.', 'Se acabaron las rozaduras del asiento.'] },
  ],
}

export const RUTA_COMPARISON = {
  eyebrow: 'No todas las soluciones valen lo mismo',
  title: 'Cojines de aire, de espuma, almohadillas de gel: por qué te dejan tirado.',
  body: 'El cojín de aire resbala y te desestabiliza al frenar. La espuma viscoelástica se aplasta y queda plana en un verano. La almohadilla de gel plana te calienta el trasero en cuanto pega el sol. El Rodata Ruta resuelve los tres problemas de golpe con sus 186 celdas independientes, y además la vibración te cansa menos.',
  cols: ['Rodata Ruta', 'Otras soluciones', 'Asiento a medida'],
  rows: [
    { label: 'Nunca toca fondo', v: [true, false, true] },
    { label: 'Estable, no resbala', v: [true, false, true] },
    { label: 'Ventilación integrada', v: [true, false, false] },
    { label: 'Alivia el coxis', v: [true, false, false] },
    { label: 'Precio accesible', v: [true, true, false] },
  ],
}

export const RUTA_COMPAT = {
  title: 'Compatible con tu moto, sea cual sea',
  body: 'El ancho está estudiado para que se adapte a cualquier asiento. Custom, touring, trail: el cojín encaja sobre tu asiento de fábrica. Su base de malla antideslizante mantiene las celdas pegadas al asiento. Las correas pasan por debajo y lo fijan. No se mueve en curva, ni en autopista, ni con pasajero. Lo pones y a rodar.',
}

export const RUTA_INSTALL = {
  title: 'Se instala en menos de 60 segundos, sin herramientas.',
  steps: ['Quita tu asiento de fábrica.', 'Pasa las correas por debajo.', 'Vuelve a montar el asiento.', 'Coloca el cojín y abrocha las hebillas.'],
  note: 'Sin herramientas, sin cortar nada. Listo, a rodar.',
}

export const RUTA_RETURN = {
  eyebrow: '30 días para devolver',
  title: 'Rueda 30 días. Si no te convence, lo devuelves.',
  body: 'Pon tu Rodata Ruta y sal a rodar. Haz tus rutas largas, pruébalo con sol de mediodía, con pasajero, en autopista. Si tu trasero no nota la diferencia, tienes 30 días desde que lo recibes para devolverlo y te reembolsamos.',
}

export const RUTA_HEIGHT = {
  eyebrow: 'Altura del asiento y equilibrio',
  title: 'Tu asiento no sube',
  body: 'El problema número 1 de los cojines para asiento es que cambian la altura y el equilibrio de la moto. Con el Rodata Ruta, eso no pasa.',
  points: [
    { title: '0.6 cm: imperceptible.', body: 'Si pesas 80 kg, las celdas se aplastan al sentarte: ganas apenas 0.6 cm. Apoyas los pies en el mismo lugar que antes.' },
    { title: 'Tu postura no cambia.', body: 'Ni tu inclinación, ni la distancia al manubrio, ni el ángulo de las rodillas. Sientes la moto exactamente como siempre.' },
    { title: 'Encajado, no encaramado.', body: 'La base antideslizante y las correas pegan el cojín contra tu asiento. No resbala al frenar ni se mueve en curva: tu moto mantiene su equilibrio.' },
  ],
}

export const RUTA_FOR_WHO = {
  title: 'Para quién está pensado',
  yes: ['Ruedas 1 h o más, o encadenas rutas largas.', 'El dolor te está acabando el coxis, los glúteos o la zona lumbar.', 'Ya probaste cojines de espuma o de aire y no te funcionaron.', 'Llevas una custom, una touring o una trail.', 'No quieres gastar una fortuna en un asiento a medida.'],
  no: ['Solo usas la moto para vueltas de 15 minutos en la ciudad.', 'Quieres tratar por tu cuenta una lesión seria. Ve al médico.', 'Quieres cambiar la altura de tu asiento.'],
}

export const RUTA_FAQ = [
  { q: '¿Qué es el Rodata Ruta, exactamente?', a: 'Un cojín de celdas que se coloca sobre tu asiento de fábrica. Reparte la presión, saca el calor y te mantiene en tu lugar. Lo notas desde el primer kilómetro.' },
  { q: '¿Le queda a MI moto?', a: 'Sí. El ancho está pensado para custom, touring, trail, deportiva y scooter. Se coloca sobre tu asiento de fábrica y las correas son universales.' },
  { q: '¿Se resbala en marcha?', a: 'No. La base antideslizante y las correas lo fijan. Aguanta en curva, en autopista y con pasajero.' },
  { q: '¿Voy a ir sentado más alto?', a: 'No. Te hundes en él, no te subes encima: unos 0.6 cm más si pesas 80 kg. Tus pies tocan el suelo en el mismo lugar y tu inclinación no cambia.' },
  { q: '¿Da calor?', a: 'Al contrario. La estructura abierta deja circular el aire y mantiene tu trasero seco.' },
  { q: '¿Cómo se limpia?', a: 'Con un trapo húmedo y jabón suave. Nada de solventes ni agua a presión.' },
  { q: 'Tengo una lesión (ciática, hernia…), ¿me sirve?', a: 'No es un producto médico ni sustituye un tratamiento. Si tienes una lesión, consulta primero a tu médico. Si lo pruebas, tienes 30 días para devolverlo.' },
  { q: '¿Y si no me convence?', a: 'Tienes 30 días desde que lo recibes para devolverlo. Escríbenos por WhatsApp y te ayudamos.' },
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