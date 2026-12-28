import { useEffect } from 'react'
import { useCart } from '@/contexts/CartContext'
import { cartHasMainBelt, isWristAddonProduct } from '@/lib/wrist-addon'

/** The special price only exists together with the $799 belt: no belt in cart → the pair is removed. */
export const WristAddonCartSync = () => {
  const { state, removeItem } = useCart()

  useEffect(() => {
    const addonLine = state.items.find(i => i.type === 'product' && isWristAddonProduct(i.product))
    if (addonLine && !cartHasMainBelt(state.items)) removeItem(addonLine.key)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.items])

  return null
}
