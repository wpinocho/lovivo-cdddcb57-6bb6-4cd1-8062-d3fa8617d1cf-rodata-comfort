import { useEffect, useRef } from 'react'
import { Plus } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useWristAddonProduct } from '@/hooks/useWristAddonProduct'
import { canOfferWristAddon, trackWristOffer } from '@/lib/wrist-addon'

const WRIST_IMG = 'https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/render/image/public/message-images/0f3c776b-9309-4486-bd63-fd732b7d8db1/1790638502334-pkwpdneq4dd.webp?width=240&height=240&resize=cover&quality=75'

/**
 * Muñequeras offer inside the cart drawer (all visitors, both halves of the PDP test).
 * Only with the $799 Rodata One and without any pair already in the cart.
 * The crossed-out price is what the same pair costs alone in the store today.
 */
export const WristCartOffer = ({ formatMoney }: { formatMoney: (n: number) => string }) => {
  const { state, addItem } = useCart()
  const eligible = canOfferWristAddon(state.items)
  const addon = useWristAddonProduct(eligible)
  const visible = !!addon
  const shown = useRef(false)

  // The drawer unmounts its content when it closes: one event per opening
  useEffect(() => {
    if (!visible || shown.current || !addon) return
    shown.current = true
    trackWristOffer('shown', 'cart', addon.price)
  }, [visible, addon])

  if (!addon) return null

  const { price, standalonePrice, product } = addon
  const add = () => {
    if (!canOfferWristAddon(state.items)) return
    addItem(product)
    trackWristOffer('added', 'cart', price)
  }

  return (
    <section
      aria-label="Oferta de muñequeras"
      className="overflow-hidden rounded-xl border-2 border-brand-amber shadow-[0_0_24px_rgba(201,139,46,0.25)]"
      style={{ backgroundColor: '#1D2125' }}
    >
      <div className="flex items-center justify-between gap-2 bg-brand-amber px-3 py-1.5 font-sora text-xs font-bold text-brand-carbon">
        <span>Precio especial con tu faja</span>
        {standalonePrice && <span className="whitespace-nowrap">Ahorras {formatMoney(standalonePrice - price)}</span>}
      </div>
      <div className="p-3">
        <div className="flex items-center gap-3">
          <img src={WRIST_IMG} alt="Par de muñequeras Rodata" className="h-20 w-20 flex-shrink-0 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <h4 className="font-sora text-sm font-semibold leading-tight text-brand-offwhite">Par de muñequeras</h4>
            <p className="mt-1 font-inter text-xs leading-snug text-brand-smoke">
              Para que la vibración del manubrio te canse menos. Van en la misma caja.
            </p>
            <p className="mt-1.5 flex items-baseline gap-2">
              <span className="font-sora text-xl font-bold leading-none text-brand-offwhite">{formatMoney(price)}</span>
              {standalonePrice && (
                <span className="font-inter text-xs text-brand-steel">
                  Solas <span className="line-through">{formatMoney(standalonePrice)}</span>
                </span>
              )}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={add}
          className="mt-3 flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-brand-amber font-sora text-sm font-bold text-brand-carbon transition-transform active:scale-[0.98]"
        >
          <Plus size={16} />Agregar por {formatMoney(price)}
        </button>
      </div>
    </section>
  )
}
