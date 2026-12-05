import { useEffect, useState } from 'react'
import { supabase, type Product } from '@/lib/supabase'
import { STORE_ID } from '@/lib/config'

const cache = new Map<string, Product>()

/** Loads an active product by slug (e.g. an upsell shown inside another PDP). */
export function useProductBySlug(slug: string): Product | null {
  const [product, setProduct] = useState<Product | null>(cache.get(slug) ?? null)

  useEffect(() => {
    if (cache.has(slug)) return
    let alive = true
    supabase
      .from('products')
      .select('*')
      .eq('store_id', STORE_ID)
      .eq('slug', slug)
      .eq('status', 'active')
      .maybeSingle()
      .then(({ data }) => {
        if (!alive || !data) return
        cache.set(slug, data as Product)
        setProduct(data as Product)
      })
    return () => { alive = false }
  }, [slug])

  return product
}