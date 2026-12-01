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
  { size: 'S',   range: '60–75',   waist: '60–75 cm',   recom: 'Cintura muy delgada' },
  { size: 'M',   range: '75–90',   waist: '75–90 cm',   recom: 'Cintura delgada'     },
  { size: 'L',   range: '90–100',  waist: '90–100 cm',  recom: 'Talla promedio'      },
  { size: 'XL',  range: '100–115', waist: '100–115 cm', recom: 'Complexión robusta'  },
  { size: 'XXL', range: '115–135', waist: '115–135 cm', recom: 'Espalda ancha'       },
]

/** "S (60-75cm)" / "XXL (115-135 cm)" → "S" / "XXL" */
export const getSizeKey = (value: string) =>
  value.includes('(') ? value.split('(')[0].trim() : value.trim()

export const findSizeRow = (value?: string) =>
  value ? SIZE_GUIDE.find((s) => s.size === getSizeKey(value)) : undefined

/** Texto corto para FAQs: "S: 60–75 cm · M: 75–90 cm · …" */
export const SIZE_GUIDE_INLINE = SIZE_GUIDE.map((s) => `${s.size}: ${s.waist}`).join(' · ')