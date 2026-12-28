import type { Product } from '@/lib/supabase'
import type { CartItem, CartProductItem } from '@/contexts/CartContext'
import { isGiftProductId } from '@/lib/gift-offer'
import { getExperimentPreview } from '@/lib/experimentPreview'
import { trackPH } from '@/lib/tracking-utils'

/**
 * WRIST ADD-ON — muñequeras (par) at a special price, only together with the Rodata One.
 *
 * Two placements, one DB product:
 *  - CART: offer inside the cart drawer, for EVERY visitor (no test).
 *  - PDP:  optional extra under the size, only for the `test` half of the UI
 *          experiment `exp-cdddcb57-one-wrist-addon` (50/50).
 *
 * No price is written here: it comes from the hidden DB product below (tag
 * `no-listar`) and the backend recomputes the charge. If that product is missing
 * or not active, everybody sees the store exactly as before.
 */
export const WRIST_ADDON_EXPERIMENT_KEY = 'exp-cdddcb57-one-wrist-addon'
export const WRIST_ADDON_PRODUCT_ID = '7fba862f-2372-4a04-91e2-78b569927575'
/** The pair sold on its own at full price: the ONLY source of the crossed-out amount. */
export const WRIST_STANDALONE_PRODUCT_ID = '97b069e9-3ee5-45ff-872a-50ff91762189'
/** Original $799 belt. The gift page sells a duplicate, which never gets this offer. */
export const WRIST_ADDON_MAIN_PRODUCT_ID = '400026a2-c277-407c-abbb-d1683f415120'

export interface WristAddon {
  product: Product
  price: number
  /** Price of the same pair bought alone today, or null when it is not really on sale for more. */
  standalonePrice: number | null
}

export const isWristAddonId = (id?: string | null) => !!id && id === WRIST_ADDON_PRODUCT_ID
export const isWristAddonProduct = (p?: { id?: string | null } | null) => isWristAddonId(p?.id)

const hasProduct = (items: CartItem[], test: (id?: string) => boolean) =>
  items.some((i) => i.type === 'product' && test((i as CartProductItem).product?.id))

export const cartHasMainBelt = (items: CartItem[]) => hasProduct(items, (id) => id === WRIST_ADDON_MAIN_PRODUCT_ID)

/** Main belt in the cart and no pair of any kind yet (extra, full price or gift). */
export const canOfferWristAddon = (items: CartItem[]) =>
  cartHasMainBelt(items) &&
  !hasProduct(items, (id) => isWristAddonId(id) || id === WRIST_STANDALONE_PRODUCT_ID || isGiftProductId(id))

/**
 * Checkout summary: the last belt can't go down to 0 while the order carries the
 * special-price pair (the pair is not sold alone). Removing the pair first is fine.
 */
export const isLastBeltWithWristAddon = (item: any, orderItems: any[] = []): boolean => {
  const id = (i: any) => i?.product?.id ?? i?.product_id
  if (id(item) !== WRIST_ADDON_MAIN_PRODUCT_ID || !orderItems.some((i) => isWristAddonId(id(i)))) return false
  return orderItems.filter((i) => id(i) === WRIST_ADDON_MAIN_PRODUCT_ID).reduce((n, i) => n + (Number(i.quantity) || 0), 0) <= 1
}

/** Same key the cart reducer uses for a no-variant product line. One pair per order. */
export const buildWristAddonItem = (product: Product): CartProductItem => ({
  type: 'product',
  key: product.id,
  product,
  quantity: 1,
})

/** PostHog only (never Meta). `placement` keeps cart and page apart; previews are marked. */
export const trackWristOffer = (
  action: 'shown' | 'added' | 'removed',
  placement: 'cart' | 'page',
  price: number,
) => trackPH(`wrist_offer_${action}`, { placement, price, preview: getExperimentPreview() ? true : undefined })
