// RodataRutaPDPUI — PDP del cojín de gel "Rodata Ruta".
// Estructura y copy basados en la PDP de SelleZen (mismo producto/proveedor), con el sistema visual RODATA.
// Copy: src/data/rodataRuta.ts · Buy box: components/ruta/RutaBuyBox · Secciones: components/ruta/RutaSections
// Precio SIEMPRE desde BD. Galería = imágenes del producto en Dashboard.
import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { EcommerceTemplate } from "@/templates/EcommerceTemplate"
import { Skeleton } from "@/components/ui/skeleton"
import { useCart } from "@/contexts/CartContext"
import { useProductBySlug } from "@/hooks/useProductBySlug"
import { cn } from "@/lib/utils"
import { SITE_URL, BRAND_NAME } from "@/lib/brand"
import { RUTA_SLUG, RUTA_PASSENGER_SLUG, RUTA_HERO, RUTA_REVIEW_STATS, RUTA_CTA, RUTA_IMAGES } from "@/data/rodataRuta"
import { RutaBuyBox } from "@/components/ruta/RutaBuyBox"
import { RutaSections } from "@/components/ruta/RutaSections"
import { RutaStars, SlotImage } from "@/components/ruta/RutaUI"

const PAGE_URL = `${SITE_URL}/productos/${RUTA_SLUG}`

/** Supabase public URL → transformed (resized) URL */
const sized = (url: string, w = 1200) =>
  url.includes('/storage/v1/object/public/')
    ? `${url.replace('/storage/v1/object/public/', '/storage/v1/render/image/public/')}?width=${w}&resize=contain&quality=75`
    : url

const useRutaMeta = (price: number | null, inStock: boolean, images: string[]) => {
  useEffect(() => {
    const prevTitle = document.title
    document.title = `Rodata Ruta · Cojín de gel para asiento de moto | ${BRAND_NAME}`
    const nodes: HTMLElement[] = []
    const add = (el: HTMLElement) => { document.head.appendChild(el); nodes.push(el) }
    const desc = document.createElement('meta')
    desc.name = 'description'
    desc.content = 'Cojín de celdas de gel para tu moto: reparte la presión, libera el coxis y ventila. Se instala en 60 s, sube solo 0.6 cm. Envío gratis en México.'
    add(desc)
    const canonical = document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = PAGE_URL
    add(canonical)
    if (price) {
      const ld = document.createElement('script')
      ld.type = 'application/ld+json'
      ld.text = JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Product',
        name: 'Rodata Ruta', brand: { '@type': 'Brand', name: BRAND_NAME }, image: images, url: PAGE_URL,
        offers: { '@type': 'Offer', priceCurrency: 'MXN', price, url: PAGE_URL,
          availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' },
      })
      add(ld)
    }
    return () => { document.title = prevTitle; nodes.forEach(n => n.remove()) }
  }, [price, inStock, images])
}

export const RodataRutaPDPUI = ({ logic }: { logic: any }) => {
  const { addItem } = useCart()
  const passenger = useProductBySlug(RUTA_PASSENGER_SLUG)
  const [withPassenger, setWithPassenger] = useState(false)
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [mobileIdx, setMobileIdx] = useState(0)
  const [showSticky, setShowSticky] = useState(false)
  const ctaRef = useRef<HTMLDivElement>(null)
  const seenCta = useRef(false)

  const rawImages: string[] = logic.product?.images ?? []
  const images = useMemo(() => rawImages.map(u => sized(u)), [rawImages.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) seenCta.current = true
      if (seenCta.current) setShowSticky(!e.isIntersecting)
    }, { threshold: 0 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [logic.product])

  useRutaMeta(logic.isPriceResolving ? null : logic.currentPrice || null, logic.inStock, images)

  if (logic.loading) return (
    <EcommerceTemplate>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-8">
        <Skeleton className="aspect-square rounded-2xl" />
        <div className="space-y-4"><Skeleton className="h-8 w-3/4" /><Skeleton className="h-20 w-full" /><Skeleton className="h-12 w-full" /></div>
      </div>
    </EcommerceTemplate>
  )

  if (logic.notFound || !logic.product) return (
    <EcommerceTemplate>
      <div className="text-center py-20">
        <h1 className="font-sora font-bold text-brand-offwhite text-4xl mb-4">Producto no encontrado</h1>
        <Link to="/"><button className="btn-amber font-sora"><ArrowLeft size={16} />Volver</button></Link>
      </div>
    </EcommerceTemplate>
  )

  /** Con pasajero: ambos al carrito (el drawer se abre). Sin pasajero: compra directa. */
  const onBuy = () => {
    if (logic.isPriceResolving) return
    if (withPassenger && passenger) {
      logic.handleAddToCart()
      addItem(passenger)
    } else {
      logic.handleBuyNow()
    }
  }

  const compare = logic.currentCompareAt as number | null
  const pct = compare && compare > logic.currentPrice ? Math.round((1 - logic.currentPrice / compare) * 100) : null

  return (
    <EcommerceTemplate
      layout="full-width"
      noPadding
      hideFloatingCartOnMobile
      navLinks={[
        { label: 'Cómo funciona', href: '#ingenieria' },
        { label: 'Opiniones', href: '#opiniones' },
        { label: 'FAQ', href: '#faq' },
      ]}
      buyHref="#buybox"
      logoHref={`/productos/${RUTA_SLUG}`}
      footerBlurb="Cojín de gel para el asiento de tu moto, de los que hacen Rodata One. Para rodar más kilómetros entre paradas."
      whatsappMessage="Hola, tengo una duda sobre el cojín Rodata Ruta"
    >
      {/* Barra naranja de oferta quitada 2026-12-08: repetía el -40% y los 30 días. El -40% va sobre la galería, como Rodata One. */}

      {/* HERO: galería + buy box */}
      <section className="bg-brand-carbon">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
            {/* Galería */}
            <div className="space-y-3 lg:sticky lg:top-[80px]">
              {images.length === 0 ? (
                <div className="aspect-square rounded-2xl overflow-hidden"><SlotImage src="" alt="Rodata Ruta" label="sube las fotos al producto en el Dashboard" /></div>
              ) : (
                <>
                  <div className="hidden md:block relative">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-brand-graphite">
                      <img src={images[selectedIdx] ?? images[0]} alt="Rodata Ruta, cojín de gel para moto" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
                    </div>
                    {pct && (
                      <div className="absolute top-0 left-5 -translate-y-1/2 z-10 bg-brand-amber text-brand-carbon text-sm font-bold px-3.5 py-1.5 rounded-lg font-sora shadow-lg pointer-events-none">-{pct}%</div>
                    )}
                  </div>
                  <div className="md:hidden relative">
                    <div
                      className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 px-4"
                      style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
                      onScroll={(e) => {
                        const el = e.currentTarget
                        const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth
                        setMobileIdx(Math.round(el.scrollLeft / (w + 12)))
                      }}
                    >
                      {images.map((img, i) => (
                        <div key={i} className="flex-shrink-0 w-[calc(100%-32px)] snap-center aspect-square rounded-2xl overflow-hidden bg-brand-graphite">
                          <img src={img} alt={`Rodata Ruta ${i + 1}`} className="w-full h-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
                        </div>
                      ))}
                    </div>
                    {images.length > 1 && (
                      <div className="flex justify-center gap-1.5 pt-2" aria-hidden="true">
                        {images.map((_, i) => (
                          <span key={i} className={cn("h-1.5 rounded-full transition-all duration-300", i === mobileIdx ? "w-4 bg-brand-amber" : "w-1.5 bg-brand-steel/50")} />
                        ))}
                      </div>
                    )}
                    {pct && (
                      <div className="absolute top-0 left-5 -translate-y-1/2 z-10 bg-brand-amber text-brand-carbon text-sm font-bold px-3.5 py-1.5 rounded-lg font-sora shadow-lg pointer-events-none">-{pct}%</div>
                    )}
                  </div>
                  <div className="hidden md:grid grid-cols-6 lg:grid-cols-7 gap-2">
                    {images.map((img, i) => (
                      <button key={i} onClick={() => setSelectedIdx(i)} aria-label={`Ver imagen ${i + 1}`}
                        className={cn("aspect-square w-full rounded-xl overflow-hidden border-2 transition-all", selectedIdx === i ? "border-brand-amber" : "border-white/10 hover:border-white/30")}>
                        <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Info */}
            <div className="space-y-4">
              {RUTA_REVIEW_STATS.count > 0 ? (
                <a href="#opiniones" className="flex items-center gap-2 w-fit">
                  <RutaStars size={15} />
                  <span className="text-brand-smoke text-sm font-inter">{RUTA_REVIEW_STATS.rating}/5 · {RUTA_REVIEW_STATS.count} opiniones</span>
                </a>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="h-px w-6 bg-brand-amber block" />
                  <span className="text-brand-amber text-xs font-sora font-semibold uppercase tracking-[0.18em]">{RUTA_HERO.eyebrow}</span>
                </div>
              )}
              <h1 className="font-sora font-bold text-brand-offwhite text-[26px] leading-[1.15] sm:text-4xl sm:leading-tight uppercase">{RUTA_HERO.title}</h1>
              <p className="text-brand-amber-light font-sora font-semibold text-base">{RUTA_HERO.subtitle}</p>
              <p className="text-brand-smoke text-[15px] sm:text-base font-inter leading-relaxed">{RUTA_HERO.body}</p>
              <RutaBuyBox
                logic={logic} passenger={passenger} withPassenger={withPassenger}
                setWithPassenger={setWithPassenger} onBuy={onBuy} ctaRef={ctaRef}
              />
            </div>
          </div>
        </div>
      </section>

      <RutaSections
        onBuy={onBuy}
        disabled={logic.isPriceResolving}
        closing={{
          image: RUTA_IMAGES.productClean || images[0],
          price: logic.isPriceResolving ? undefined : logic.formatMoney(logic.currentPrice),
          compare: !logic.isPriceResolving && pct ? logic.formatMoney(compare as number) : undefined,
        }}
      />

      {/* Barra fija móvil */}
      <div className={cn("fixed bottom-0 inset-x-0 z-40 md:hidden bg-brand-carbon/95 backdrop-blur border-t border-white/[0.08] px-4 py-3 transition-transform duration-300", showSticky ? "translate-y-0" : "translate-y-full")}>
        <button onClick={onBuy} disabled={logic.isPriceResolving} className="btn-amber-lg amber-glow font-sora w-full text-sm disabled:opacity-60">
          {RUTA_CTA}{logic.isPriceResolving ? '' : ` · ${logic.formatMoney(logic.currentPrice + (withPassenger && passenger ? passenger.price : 0))}`}
        </button>
      </div>
    </EcommerceTemplate>
  )
}