import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const WRIST_THUMB = 'https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/render/image/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1/1790638502334-pkwpdneq4dd.webp?width=160&height=160&resize=cover&quality=75'

interface WristAddonCardProps {
  selected: boolean
  price: number
  /** What the pair costs alone in the store today; null → nothing crossed out. */
  standalonePrice: number | null
  formatMoney: (n: number) => string
  onToggle: () => void
  disabled?: boolean
}

/** Optional extra under the size selector. Always starts unticked. */
export const WristAddonCard = ({ selected, price, standalonePrice, formatMoney, onToggle, disabled }: WristAddonCardProps) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={selected}
    disabled={disabled}
    onClick={onToggle}
    className={cn(
      'w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-all disabled:opacity-60',
      selected ? 'border-brand-amber bg-brand-amber/[0.07]' : 'border-white/[0.12] bg-brand-graphite hover:border-brand-amber/50'
    )}
  >
    <span className={cn('h-5 w-5 rounded-md border-2 flex items-center justify-center flex-shrink-0', selected ? 'border-brand-amber bg-brand-amber' : 'border-brand-steel')}>
      {selected && <Check size={13} className="text-brand-carbon" />}
    </span>
    <img src={WRIST_THUMB} alt="Muñequeras Rodata, par" className="h-14 w-14 rounded-lg object-cover bg-brand-graphite flex-shrink-0" loading="lazy" />
    <span className="flex-1 min-w-0">
      <span className="block text-brand-offwhite text-sm font-sora font-semibold leading-tight">Agrega el par de muñequeras</span>
      <span className="block text-brand-steel text-[11px] font-inter mt-1 leading-snug">Para que la vibración del manubrio te canse menos. Unitalla, van en la misma caja.</span>
    </span>
    <span className="flex-shrink-0 text-right">
      <span className="block font-sora font-bold text-brand-offwhite text-sm">+{formatMoney(price)}</span>
      {standalonePrice && (
        <span className="block font-inter text-[11px] text-brand-steel mt-0.5">Solas <span className="line-through">{formatMoney(standalonePrice)}</span></span>
      )}
    </span>
  </button>
)
