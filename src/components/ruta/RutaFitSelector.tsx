// Selector "¿Es compatible con tu moto?" de Rodata Ruta: marca + modelo (opcional).
// Marcas: src/data/rodataRuta.ts (RUTA_BRANDS_TOP / RUTA_BRANDS_ALL), se ven al instante.
// Modelos: src/data/rutaFitment.ts (~6k nombres), se cargan aparte la primera vez que el cliente toca el selector
// para no hacer más pesada la página. Fuentes de modelos: catálogo de Galgo México + base pública de SelleZen (2026-12-08).
import { useState } from "react"
import { Check, MessageSquare } from "lucide-react"
import { whatsappUrl } from "@/lib/brand"
import { trackPH } from "@/lib/tracking-utils"
import { RUTA_BRANDS_TOP, RUTA_BRANDS_ALL, RUTA_BRAND_OTHER, RUTA_HERO } from "@/data/rodataRuta"

const MODEL_OTHER = 'No encuentro mi modelo'
const selectCls = "w-full min-w-0 rounded-lg bg-brand-carbon border border-white/[0.12] text-brand-offwhite text-sm font-inter px-3 py-2.5 focus:outline-none focus:border-brand-amber disabled:opacity-50"

type ModelMap = Record<string, string[]>
let cache: ModelMap | null = null
const loadModels = (): Promise<ModelMap> =>
  cache ? Promise.resolve(cache) : import("@/data/rutaFitment").then(m => (cache = m.RUTA_FITMENT_MODELS))

const WhatsAppLine = ({ lead }: { lead: string }) => (
  <p className="flex items-start gap-2 text-sm font-inter text-brand-amber-light">
    <MessageSquare size={15} className="mt-0.5 flex-shrink-0" />
    <span>{lead} <a href={whatsappUrl('Hola, ¿el Rodata Ruta le queda a mi moto? Les mando foto de mi asiento')} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Mándanos foto de tu asiento por WhatsApp</a> y te decimos.</span>
  </p>
)

export const RutaFitSelector = () => {
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [models, setModels] = useState<ModelMap | null>(cache)
  const [loading, setLoading] = useState(false)

  const preload = () => {
    if (models || loading) return
    setLoading(true)
    loadModels().then(setModels).catch(() => setModels({})).finally(() => setLoading(false))
  }

  const isOther = brand === RUTA_BRAND_OTHER
  const brandModels = brand && models ? models[brand] ?? [] : []

  const onBrand = (b: string) => {
    setBrand(b); setModel(''); preload()
    if (b) trackPH('ruta_moto_seleccionada', { marca: b })
  }
  const onModel = (m: string) => {
    setModel(m)
    if (m) trackPH('ruta_moto_seleccionada', { marca: brand, modelo: m })
  }

  return (
    <div className="rounded-xl border border-white/[0.08] bg-brand-graphite p-4 space-y-2.5">
      <p className="font-sora font-semibold text-brand-offwhite text-sm">¿Es compatible con tu moto?</p>
      <div className="grid grid-cols-2 gap-2">
        <select value={brand} onChange={e => onBrand(e.target.value)} onFocus={preload} onPointerDown={preload} aria-label="Marca de tu moto" className={selectCls}>
          <option value="">Marca</option>
          <optgroup label="Más comunes en México">
            {RUTA_BRANDS_TOP.map(b => <option key={`top-${b}`} value={b}>{b}</option>)}
          </optgroup>
          <optgroup label="Todas las marcas (A–Z)">
            {RUTA_BRANDS_ALL.map(b => <option key={b} value={b}>{b}</option>)}
          </optgroup>
          <option value={RUTA_BRAND_OTHER}>{RUTA_BRAND_OTHER}</option>
        </select>
        <select value={model} onChange={e => onModel(e.target.value)} disabled={!brand || isOther} aria-label="Modelo de tu moto (opcional)" className={selectCls}>
          <option value="">{loading && brand && !isOther ? 'Cargando…' : 'Modelo (opcional)'}</option>
          {brandModels.map(m => <option key={m} value={m}>{m}</option>)}
          {brand && !isOther && !loading && <option value={MODEL_OTHER}>{MODEL_OTHER}</option>}
        </select>
      </div>

      {brand && (isOther ? (
        <WhatsAppLine lead="Se amarra con 2 correas ajustables." />
      ) : model === MODEL_OTHER ? (
        <WhatsAppLine lead={`Le queda a casi cualquier asiento de ${brand}: se amarra con 2 correas ajustables.`} />
      ) : (
        <p className="flex items-start gap-2 text-sm font-inter text-brand-amber-light">
          <Check size={15} className="mt-0.5 flex-shrink-0" />
          <span>{`Compatible con tu ${brand}${model ? ` ${model}` : ''}. Se fija con 2 correas, sin herramientas.`}</span>
        </p>
      ))}
      <p className="text-brand-steel text-xs font-inter">{RUTA_HERO.passengerHint}</p>
    </div>
  )
}
