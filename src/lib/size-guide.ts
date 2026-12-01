// Guía de tallas Rodata One — FUENTE ÚNICA para PDP normal, URL regalo y /repartidores.
// Si cambian las medidas en el Dashboard, actualizar SOLO aquí.

export interface SizeGuideRow {
  size: string
  /** Rango corto para el botón (sin "cm") */
  range: string
  /** Rango completo para tabla y encabezado */
  waist: string
  recom: string
}

export const SIZE_GUIDE: SizeGuideRow[] = [
  { size: 'S',   range: '68–85',   waist: '68–85 cm',   recom: 'Cintura delgada'    },
  { size: 'M',   range: '85–103',  waist: '85–103 cm',  recom: 'Talla promedio'     },
  { size: 'L',   range: '103–120', waist: '103–120 cm', recom: 'Talla grande'       },
  { size: 'XL',  range: '120–137', waist: '120–137 cm', recom: 'Extra grande'       },
  { size: 'XXL', range: '137–160', waist: '137–160 cm', recom: 'Doble extra grande' },
]

/** "S (68-85cm)" / "XXL(137-160cm)" → "S" / "XXL" */
export const getSizeKey = (value: string) =>
  value.includes('(') ? value.split('(')[0].trim() : value.trim()

export const findSizeRow = (value?: string) =>
  value ? SIZE_GUIDE.find((s) => s.size === getSizeKey(value)) : undefined

/** Texto corto para FAQs: "S: 68–85 cm · M: 85–103 cm · …" */
export const SIZE_GUIDE_INLINE = SIZE_GUIDE.map((s) => `${s.size}: ${s.waist}`).join(' · ')