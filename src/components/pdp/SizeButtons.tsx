import { cn } from '@/lib/utils'
import { findSizeRow, getSizeKey } from '@/lib/size-guide'

interface SizeButtonsProps {
  values: string[]
  selectedValue?: string
  isAvailable: (value: string) => boolean
  onSelect: (value: string) => void
  disabled?: boolean
}

/** Botones de talla en UN renglón (se adapta a 4, 5 o más tallas). */
export const SizeButtons = ({ values, selectedValue, isAvailable, onSelect, disabled }: SizeButtonsProps) => (
  <div
    className="grid gap-1.5 sm:gap-2"
    style={{ gridTemplateColumns: `repeat(${Math.max(values.length, 1)}, minmax(0, 1fr))` }}
  >
    {values.map((value) => {
      const sizeKey = getSizeKey(value)
      const isSelected = selectedValue === value
      const available = isAvailable(value)
      const row = findSizeRow(value)
      return (
        <button
          key={value}
          type="button"
          disabled={!available || disabled}
          onClick={() => onSelect(value)}
          aria-pressed={isSelected}
          aria-label={row ? `Talla ${sizeKey}, cintura ${row.waist}` : `Talla ${sizeKey}`}
          className={cn(
            'flex min-w-0 flex-col items-center rounded-xl border px-1 py-2.5 font-sora text-sm transition-all',
            isSelected
              ? 'bg-brand-amber text-brand-carbon border-brand-amber font-bold shadow-[0_0_16px_rgba(201,139,46,0.3)]'
              : available
                ? 'bg-brand-graphite border-white/[0.12] text-brand-smoke hover:border-brand-amber/50'
                : 'opacity-40 cursor-not-allowed bg-brand-graphite border-white/[0.08] text-brand-steel'
          )}
        >
          <span className="font-bold leading-tight">{sizeKey}</span>
          {row && (
            <span
              className={cn(
                'mt-0.5 whitespace-nowrap font-inter text-[10px] tabular-nums tracking-tight',
                isSelected ? 'text-brand-carbon/70' : 'text-brand-steel'
              )}
            >
              {row.range}
            </span>
          )}
        </button>
      )
    })}
  </div>
)