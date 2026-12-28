import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import type { useProductLogic } from '@/components/headless/HeadlessProduct'
import { ProductPageUI } from '@/pages/ui/ProductPageUI'
import { useExperiment } from '@/hooks/useExperiment'
import { useWristAddonProduct } from '@/hooks/useWristAddonProduct'
import { useCheckout } from '@/hooks/useCheckout'
import { useCart } from '@/contexts/CartContext'
import { useSettings } from '@/contexts/SettingsContext'
import { trackAddToCart, tracking } from '@/lib/tracking-utils'
import { ORIGINAL_PRODUCT_SLUG } from '@/lib/gift-offer'
import {
  WRIST_ADDON_EXPERIMENT_KEY,
  WRIST_ADDON_MAIN_PRODUCT_ID,
  buildWristAddonItem,
  isWristAddonProduct,
  trackWristOffer,
} from '@/lib/wrist-addon'

/**
 * Main PDP + optional muñequeras extra (only the `test` half, only the $799 Rodata One).
 * Same idea as GiftLanding: the page is untouched and the extra travels as one more
 * line in every purchase path (buy now, sticky, final CTA, cart and wallet).
 */
export const ProductPageWithAddon = ({ logic }: { logic: ReturnType<typeof useProductLogic> }) => {
  const eligible = logic.product?.id === WRIST_ADDON_MAIN_PRODUCT_ID
  // Empty key → no flag read and no exposure on any other product
  const { variant } = useExperiment(eligible ? WRIST_ADDON_EXPERIMENT_KEY : '', {
    product_id: WRIST_ADDON_MAIN_PRODUCT_ID,
  })
  const addon = useWristAddonProduct(eligible && variant === 'test')
  const [selected, setSelected] = useState(false)
  const [buying, setBuying] = useState(false)
  const { checkoutWithItems } = useCheckout()
  const { state: cartState, addItem } = useCart()
  const { currencyCode } = useSettings()
  const navigate = useNavigate()

  useEffect(() => {
    if (addon) trackWristOffer('shown', 'page', addon.price)
  }, [addon])

  // The extra is never sold alone, not even by typing its URL
  if (isWristAddonProduct(logic.product)) return <Navigate to={`/productos/${ORIGINAL_PRODUCT_SLUG}`} replace />
  if (!addon) return <ProductPageUI logic={logic} />

  const { price, standalonePrice, product: addonProduct } = addon
  const toggle = () => {
    if (logic.purchaseLocked || buying) return
    trackWristOffer(selected ? 'removed' : 'added', 'page', price)
    setSelected(!selected)
  }
  const wristAddon = { selected, price, standalonePrice, onToggle: toggle }

  if (!selected || logic.selectedPurchaseItems.length === 0) {
    return <ProductPageUI logic={logic} wristAddon={wristAddon} />
  }

  const purchaseItems = [...logic.selectedPurchaseItems, buildWristAddonItem(addonProduct)]
  const purchaseQuote = logic.purchaseQuote + price

  const trackBuyNow = () => {
    if (!logic.product) return
    trackAddToCart({
      products: [
        tracking.createTrackingProduct({
          id: logic.product.id,
          title: logic.product.title,
          price: logic.currentPrice,
          category: 'product',
          variant: logic.selectedPurchaseItems[0]?.variant,
        }),
        tracking.createTrackingProduct({ id: addonProduct.id, title: addonProduct.title, price, category: 'product' }),
      ],
      value: purchaseQuote,
      currency: tracking.getCurrencyFromSettings(currencyCode),
      num_items: logic.purchaseUnits + 1,
    })
  }

  const handleBuyNow = async () => {
    if (buying || !logic.ensurePurchaseValid() || !logic.product) return
    setBuying(true)
    logic.setPurchaseLocked(true)
    trackBuyNow()
    try {
      await checkoutWithItems(purchaseItems, { currencyCode })
      navigate('/pagar')
    } catch (error) {
      // The toast was already shown inside checkoutWithItems
      console.error('Add-on buy now error:', error)
    } finally {
      setBuying(false)
      logic.setPurchaseLocked(false)
    }
  }

  /** Belt goes through the original path; the pair is added once per cart. */
  const handleAddToCart = () => {
    if (buying || !logic.ensurePurchaseValid()) return
    logic.handleAddToCart()
    if (cartState.items.some(i => i.type === 'product' && isWristAddonProduct(i.product))) return
    // No second AddToCart event: the belt already sent one for this click
    addItem(addonProduct)
  }

  return (
    <ProductPageUI
      wristAddon={wristAddon}
      logic={{
        ...logic,
        handleBuyNow,
        handleAddToCart,
        isBuyingNow: logic.isBuyingNow || buying,
        selectedPurchaseItems: purchaseItems,
        purchaseQuote,
      }}
    />
  )
}
