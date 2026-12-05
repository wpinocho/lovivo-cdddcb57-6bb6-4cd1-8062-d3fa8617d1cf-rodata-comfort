// Buy box de Rodata Ruta: precio, tipos de moto, compatibilidad, caja de oferta + upsell pasajero, CTA, trust, acordeones.
import { useState } from "react"
import { Link } from "react-router-dom"
import { Check, Truck, RotateCcw, MessageSquare, Bike, Gift, ShieldCheck, Package } from "lucide-react"
import ProductExpressCheckout from "@/components/ProductExpressCheckout"
import { Skeleton } from "@/components/ui/skeleton"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import { getDeliveryRangeLong, DELIVERY_RANGE_LABEL } from "@/lib/delivery-estimate"
import { whatsappUrl } from "@/lib/brand"
import type { Product } from "@/lib/supabase"
import {
  RUTA_HERO, RUTA_BIKE_TYPES, RUTA_BRANDS, RUTA_OFFER, RUTA_BULLETS, RUTA_PAYMENTS, RUTA_INFO,
  RUTA_SPECS, RUTA_ONLY_HERE, RUTA_IMAGES, RUTA_MINI_REVIEWS, RUTA_PHOTO_REVIEWS,
} from "@/data/rodataRuta"
import { RutaCTA, SlotImage } from "./RutaUI"

interface Props {
  logic: any
  passenger: Product | null
  withPassenger: boolean
  setWithPassenger: (v: boolean) => void
  onBuy: () => void
  ctaRef: React.RefObject<HTMLDivElement>
}

const accItem = "border border-white/[0.08] rounded-xl bg-brand-graphite px-4 data-[state=open]:border-brand-amber/25 transition-colors"
const accTrigger = "font-sora font-semibold text-brand-smoke text-sm py-3.5 hover:no-underline hover:text-brand-offwhite [&>svg]:text-brand-amber text-left"
const accContent = "text-brand-steel text-sm font-inter leading-relaxed pb-4"

export const RutaBuyBox = ({ logic, passenger, withPassenger, setWithPassenger, onBuy, ctaRef }: Props) => {
  const [brand, setBrand] = useState('')
  const [expressAvailable, setExpressAvailable] = useState(false)
  const fm = logic.formatMoney
  const price = logic.currentPrice as number
  const compare = logic.currentCompareAt as number | null
  const hasDiscount = !!compare && compare > price
  const pct = hasDiscount ? Math.round((1 - price / (compare as number)) * 100) : null
  const resolving = !!logic.isPriceResolving
  const passengerPrice = passenger?.price ?? null
  const total = price + (withPassenger && passengerPrice ? passengerPrice : 0)

  return (
    <div className="space-y-5">
      {/* Precio */}
      <div className="space-y-1.5">
        <div className="flex items-baseline gap-3 flex-wrap">
          {resolving ? <Skeleton className="h-10 w-40" /> : <span className="font-sora font-bold text-brand-offwhite text-4xl">{fm(price)}</span>}
          {!resolving && hasDiscount && (
            <>
              <span className="text-brand-steel/70 text-2xl line-through font-inter">{fm(compare as number)}</span>
              <span className="bg-brand-amber text-brand-carbon text-xs font-bold px-2.5 py-1.5 rounded-md font-sora">-{pct}% · Funda de regalo</span>
            </>
          )}
        </div>
        <p className="text-brand-smoke text-sm font-inter">{RUTA_HERO.priceNote}</p>
      </div>

      {/* Tipos de moto */}
      <div className="grid grid-cols-6 gap-1.5">
        {RUTA_BIKE_TYPES.map(t => (
          <div key={t} className="flex flex-col items-center gap-1 rounded-lg bg-brand-graphite border border-white/[0.06] py-2">
            <Bike size={18} className="text-brand-amber" />
            <span className="text-[10px] sm:text-[11px] text-brand-smoke font-inter leading-tight text-center">{t}</span>
          </div>
        ))}
      </div>

      {/* Compatibilidad */}
      <div className="rounded-xl border border-white/[0.08] bg-brand-graphite p-4 space-y-2.5">
        <p className="font-sora font-semibold text-brand-offwhite text-sm">¿Es compatible con tu moto?</p>
        <select value={brand} onChange={e => setBrand(e.target.value)} aria-label="Marca de tu moto"
          className="w-full rounded-lg bg-brand-carbon border border-white/[0.12] text-brand-offwhite text-sm font-inter px-3 py-2.5 focus:outline-none focus:border-brand-amber">
          <option value="">Elige la marca de tu moto</option>
          {RUTA_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        {brand && (
          <p className="flex items-center gap-2 text-sm font-inter text-brand-amber-light">
            <Check size={15} /> {brand.startsWith('Otra') ? 'Se adapta a cualquier asiento con sus 2 correas universales.' : `Compatible con tu ${brand}. Se fija con 2 correas, sin herramientas.`}
          </p>
        )}
        <p className="text-brand-steel text-xs font-inter">{RUTA_HERO.passengerHint}</p>
      </div>

      {/* Caja de oferta */}
      <div id="buybox" className="rounded-2xl border-2 border-brand-amber/60 bg-brand-graphite overflow-hidden scroll-mt-24">
        <div className="flex items-center gap-3 p-3.5 border-b border-white/[0.06]">
          <div className="h-14 w-14 rounded-lg overflow-hidden flex-shrink-0"><SlotImage src={RUTA_IMAGES.offerMain || logic.product?.images?.[0] || ''} alt="Rodata Ruta" /></div>
          <div className="flex-1 min-w-0">
            <p className="font-sora font-bold text-brand-offwhite text-sm">1 Rodata Ruta</p>
            {!resolving && hasDiscount && <p className="text-brand-steel text-xs font-inter"><span className="line-through">{fm(compare as number)}</span> · <span className="text-brand-amber font-semibold">-{pct}%</span></p>}
          </div>
          <span className="font-sora font-bold text-brand-offwhite">{resolving ? '…' : fm(price)}</span>
        </div>

        {[
          { icon: ShieldCheck, img: RUTA_IMAGES.offerCover, title: `+ ${RUTA_OFFER.cover.title}`, sub: RUTA_OFFER.cover.perks.join(' · '), tag: 'Gratis' },
          { icon: RotateCcw, img: '', title: `+ ${RUTA_OFFER.returns.title}`, sub: 'Desde que lo recibes', tag: 'Incluido' },
        ].map(({ icon: Icon, img, title, sub, tag }) => (
          <div key={title} className="flex items-center gap-3 px-3.5 py-2.5 border-b border-white/[0.06]">
            <div className="h-10 w-10 rounded-lg bg-brand-amber/10 border border-brand-amber/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {img ? <img src={img} alt="" className="w-full h-full object-cover" /> : <Icon size={16} className="text-brand-amber" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-sora font-semibold text-brand-offwhite text-xs">{title}</p>
              <p className="text-brand-steel text-[11px] font-inter">{sub}</p>
            </div>
            <span className="text-brand-amber text-xs font-sora font-bold italic">{tag}</span>
          </div>
        ))}

        {passenger && (
          <label className={cn("flex items-start gap-3 p-3.5 cursor-pointer transition-colors", withPassenger ? "bg-brand-amber/10" : "hover:bg-white/[0.02]")}>
            <input type="checkbox" checked={withPassenger} onChange={e => setWithPassenger(e.target.checked)} className="mt-1 h-4 w-4 accent-brand-amber flex-shrink-0" />
            <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0"><SlotImage src={RUTA_IMAGES.offerPassenger || passenger.images?.[0] || ''} alt="Cojín de Pasajero" /></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="font-sora font-bold text-brand-offwhite text-sm">+ {RUTA_OFFER.passenger.title}</p>
                <span className="font-sora font-bold text-brand-offwhite text-sm">{fm(passengerPrice as number)}</span>
              </div>
              <p className="text-brand-smoke text-xs font-inter mt-0.5">{RUTA_OFFER.passenger.pitch}</p>
              <p className="text-brand-amber text-[11px] font-inter mt-1 flex items-center gap-1"><Gift size={11} />{RUTA_OFFER.passenger.extra}</p>
            </div>
          </label>
        )}
      </div>

      {/* Bullets */}
      <ul className="space-y-2">
        {RUTA_BULLETS.map(b => (
          <li key={b} className="flex items-start gap-2.5">
            <div className="mt-0.5 h-4 w-4 rounded-full bg-brand-amber/15 border border-brand-amber/30 flex items-center justify-center flex-shrink-0"><Check size={9} className="text-brand-amber" /></div>
            <span className="text-brand-smoke text-sm font-inter">{b}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div ref={ctaRef} className="space-y-3">
        {logic.inStock ? (
          <>
            <RutaCTA onClick={onBuy} disabled={resolving} className="w-full sm:w-full" label={`MI TRASERO DICE GRACIAS${resolving ? '' : ` · ${fm(total)}`}`} />
            {!withPassenger && (
              <>
                {expressAvailable && <p className="text-center text-brand-steel text-[10px] uppercase tracking-wider font-inter">o paga rápido</p>}
                <ProductExpressCheckout
                  product={logic.product} variant={logic.matchingVariant} sellingPlan={logic.selectedPlan ?? null}
                  quantity={logic.quantity} unitPrice={price} resolvedUnitPrice={price}
                  priceExperiment={logic.priceExperiment} disabled={resolving} onAvailabilityChange={setExpressAvailable}
                />
              </>
            )}
          </>
        ) : (
          <button disabled className="btn-amber-lg font-sora w-full opacity-50 cursor-not-allowed">Agotado temporalmente</button>
        )}
        <div className="flex flex-wrap justify-center gap-1.5">
          {RUTA_PAYMENTS.map(p => <span key={p} className="text-[10px] font-inter text-brand-smoke border border-white/[0.1] rounded px-2 py-0.5">{p}</span>)}
        </div>
      </div>

      {/* Fotos reales de clientes (igual que Rodata One; "Ver todas" porque aún son pocas) */}
      {RUTA_PHOTO_REVIEWS.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-brand-smoke text-sm font-sora font-semibold">Fotos reales de clientes</p>
            <a href="#opiniones" className="text-brand-amber text-xs font-inter underline underline-offset-2">Ver todas</a>
          </div>
          <div className="flex gap-2 overflow-x-auto snap-x -mx-4 px-4 sm:mx-0 sm:px-0" style={{ scrollbarWidth: 'none' }}>
            {RUTA_PHOTO_REVIEWS.map(r => (
              <a key={r.name} href="#opiniones" className="flex-shrink-0 w-[38%] sm:w-[24%] aspect-square rounded-xl overflow-hidden bg-brand-graphite snap-start">
                <img src={r.photo} alt={`Foto real de ${r.name} con su Rodata Ruta`} className="w-full h-full object-cover" loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Trust */}
      <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/[0.08]">
        {[{ icon: RotateCcw, label: '30 días', sub: 'Para devolver' }, { icon: Truck, label: 'Envío gratis', sub: `Llega en ${DELIVERY_RANGE_LABEL}` }, { icon: MessageSquare, label: 'Devoluciones fáciles', sub: 'Por WhatsApp' }].map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex flex-col items-center text-center gap-1">
            <div className="h-8 w-8 rounded-full bg-brand-amber/10 border border-brand-amber/20 flex items-center justify-center"><Icon size={13} className="text-brand-amber" /></div>
            <p className="text-brand-smoke text-[11px] font-sora font-semibold leading-tight">{label}</p>
            <p className="text-brand-steel text-[10px] font-inter">{sub}</p>
          </div>
        ))}
      </div>

      {/* Mini reseñas (solo reales) */}
      {RUTA_MINI_REVIEWS.length > 0 && (
        <div className="space-y-2.5">
          {RUTA_MINI_REVIEWS.map(r => (
            <div key={r.name} className="flex gap-3 rounded-xl bg-brand-graphite border border-white/[0.06] p-3">
              <img src={r.photo} alt={`Foto de ${r.name} con su moto`} className="h-14 w-14 rounded-lg object-cover flex-shrink-0" loading="lazy" />
              <div>
                <p className="text-brand-smoke text-xs font-inter italic">«{r.text}»</p>
                <p className="text-brand-offwhite text-[11px] font-sora font-semibold mt-1">{r.name} <span className="text-brand-steel font-inter font-normal">{r.bike} · {r.city}</span></p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Acordeones */}
      <Accordion type="single" collapsible className="space-y-2">
        <AccordionItem value="how" className={accItem}>
          <AccordionTrigger className={accTrigger}>{RUTA_INFO[0].q}</AccordionTrigger>
          <AccordionContent className={accContent}>{RUTA_INFO[0].a}</AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns" className={accItem}>
          <AccordionTrigger className={accTrigger}>30 días para devolver</AccordionTrigger>
          <AccordionContent className={accContent}>Rueda con tu Rodata Ruta. Si tu trasero no nota la diferencia, tienes 30 días desde que lo recibes para devolverlo. <Link to="/politica-de-devoluciones" className="text-brand-amber underline underline-offset-2">Ver política</Link></AccordionContent>
        </AccordionItem>
        <AccordionItem value="ship" className={accItem}>
          <AccordionTrigger className={accTrigger}>Envío y devoluciones</AccordionTrigger>
          <AccordionContent className={accContent}>Envío estándar gratis en México. Sale en 24–48 h con número de rastreo y llega entre el {getDeliveryRangeLong()}. Para una devolución, <a href={whatsappUrl('Hola, quiero hacer una devolución del Rodata Ruta')} target="_blank" rel="noopener noreferrer" className="text-brand-amber underline underline-offset-2">escríbenos por WhatsApp</a> y te decimos cómo enviarlo.</AccordionContent>
        </AccordionItem>
        {RUTA_INFO.slice(1).map(({ q, a }) => (
          <AccordionItem key={q} value={q} className={accItem}>
            <AccordionTrigger className={accTrigger}>{q}</AccordionTrigger>
            <AccordionContent className={accContent}>{a}</AccordionContent>
          </AccordionItem>
        ))}
        <AccordionItem value="specs" className={accItem}>
          <AccordionTrigger className={accTrigger}><span className="flex items-center gap-2"><Package size={14} className="text-brand-amber" />Características</span></AccordionTrigger>
          <AccordionContent className={cn(accContent, "space-y-3")}>
            {[['Cojín de piloto', RUTA_SPECS.rider], ['Cojín de pasajero', RUTA_SPECS.passenger]].map(([t, list]) => (
              <div key={t as string}>
                <p className="text-brand-smoke font-sora font-semibold text-xs mb-1">{t as string}</p>
                <ul className="list-disc pl-4 space-y-0.5">{(list as string[]).map(s => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
            <p>{RUTA_SPECS.note}</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Solo se vende aquí */}
      <div className="rounded-xl border border-brand-amber/30 bg-brand-amber/[0.06] p-4">
        <p className="font-sora font-bold text-brand-amber text-sm mb-1">{RUTA_ONLY_HERE.title}</p>
        <p className="text-brand-smoke text-sm font-inter leading-relaxed">{RUTA_ONLY_HERE.body}</p>
      </div>
    </div>
  )
}