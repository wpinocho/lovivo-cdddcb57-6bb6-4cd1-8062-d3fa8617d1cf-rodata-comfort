import { useEffect, useState } from 'react'
import { supabase, type Product } from '@/lib/supabase'
import { STORE_ID } from '@/lib/config'
import { WRIST_ADDON_PRODUCT_ID, WRIST_STANDALONE_PRODUCT_ID, type WristAddon } from '@/lib/wrist-addon'

let cached: WristAddon | null = null
let pending: Promise<WristAddon | null> | null = null

const load = () => {
  pending ??= (async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('store_id', STORE_ID)
      .in('id', [WRIST_ADDON_PRODUCT_ID, WRIST_STANDALONE_PRODUCT_ID])
      .eq('status', 'active')
    const rows = (data ?? []) as Product[]
    const product = rows.find((p) => p.id === WRIST_ADDON_PRODUCT_ID)
    const price = Number(product?.price)
    // A $0 or missing price would give the pair away: treat it as "no offer"
    if (!product || !(price > 0)) return null
    const alone = Number(rows.find((p) => p.id === WRIST_STANDALONE_PRODUCT_ID)?.price)
    cached = { product, price, standalonePrice: alone > price ? alone : null }
    return cached
  })().catch(() => null).finally(() => { pending = null })
  return pending
}

/** Loads the add-on from the DB (only when `enabled`). Null → no offer anywhere. */
export function useWristAddonProduct(enabled: boolean): WristAddon | null {
  const [addon, setAddon] = useState<WristAddon | null>(cached)

  useEffect(() => {
    if (!enabled) return
    if (cached) { setAddon(cached); return }
    let alive = true
    load().then((a) => { if (alive && a) setAddon(a) })
    return () => { alive = false }
  }, [enabled])

  return enabled ? addon : null
}
