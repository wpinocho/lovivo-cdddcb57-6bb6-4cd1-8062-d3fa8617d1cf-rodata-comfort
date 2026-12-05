// Secciones bajo el buy box de Rodata Ruta (mismo orden que la PDP de referencia + problema y cierre).
import { Check, X, Wrench, Truck, RotateCcw } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import { getDeliveryRangeLong } from "@/lib/delivery-estimate"
import RodataReviews from "@/components/RodataReviews"
import {
  RUTA_IMAGES, RUTA_ENGINEERING, RUTA_STORIES, RUTA_COMPARISON, RUTA_COMPAT, RUTA_INSTALL, RUTA_RETURN,
  RUTA_PHOTO_REVIEWS, RUTA_TEXT_REVIEWS, RUTA_HEIGHT, RUTA_HEIGHT_REVIEW, RUTA_FAQ, RUTA_PROBLEM,
} from "@/data/rodataRuta"
import { Eyebrow, SectionTitle, RutaCTA, SlotImage, RutaStars } from "./RutaUI"

/** Datos para la tarjeta de cierre (precio ya formateado; vacío mientras se resuelve el precio). */
export interface RutaClosingInfo { image?: string; price?: string; compare?: string }

interface Props { onBuy: () => void; disabled?: boolean; closing?: RutaClosingInfo }

const DARK = "bg-brand-carbon"
const ALT = "bg-brand-graphite border-y border-white/[0.06]"
const Wrap = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", className)}>{children}</div>
)

export const RutaSections = ({ onBuy, disabled, closing }: Props) => {
  return (
    <>
      {/* 0. Problema (nuevo 2026-12-05) */}
      <section id="problema" className={cn(DARK, "py-16 lg:py-20 border-t border-white/[0.06]")}>
        <Wrap className="max-w-3xl">
          <Eyebrow center>{RUTA_PROBLEM.eyebrow}</Eyebrow>
          <SectionTitle center className="mb-8">{RUTA_PROBLEM.title}</SectionTitle>
          <div className="rounded-2xl bg-brand-graphite border border-white/[0.07] p-5 sm:p-6">
            <p className="font-sora font-bold text-brand-offwhite text-lg mb-4">{RUTA_PROBLEM.listTitle}</p>
            <ul className="space-y-3">
              {RUTA_PROBLEM.items.map(it => (
                <li key={it} className="flex gap-3 text-brand-smoke text-sm sm:text-base font-inter">
                  <span className="mt-2 h-2 w-2 rounded-full bg-brand-amber flex-shrink-0" />
                  {it}
                </li>
              ))}
            </ul>
            <p className="mt-5 pt-4 border-t border-white/[0.08] text-brand-amber-light font-sora font-semibold text-sm sm:text-base leading-relaxed">{RUTA_PROBLEM.close}</p>
          </div>
        </Wrap>
      </section>

      {/* 1. Ingeniería */}
      <section id="ingenieria" className={cn(ALT, "py-16 lg:py-20")}>
        <Wrap>
          <Eyebrow>{RUTA_ENGINEERING.eyebrow}</Eyebrow>
          <SectionTitle className="mb-10">{RUTA_ENGINEERING.title}</SectionTitle>
          <div className="grid md:grid-cols-3 gap-5">
            {RUTA_ENGINEERING.items.map(it => (
              <article key={it.title} className="rounded-2xl overflow-hidden bg-brand-carbon border border-white/[0.07]">
                <div className="aspect-square"><SlotImage src={RUTA_IMAGES[it.img]} alt={it.title} label={it.title} className="object-cover" /></div>
                <div className="p-5">
                  <h3 className="font-sora font-bold text-brand-offwhite text-lg mb-2">{it.title}</h3>
                  <p className="text-brand-steel text-sm font-inter leading-relaxed mb-3">{it.body}</p>
                  <ul className="space-y-1.5">
                    {it.points.map(p => <li key={p} className="flex gap-2 text-brand-smoke text-sm font-inter"><Check size={15} className="text-brand-amber flex-shrink-0 mt-0.5" />{p}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 2. Historias de riders (solo reseñas reales) */}
      {RUTA_STORIES.length > 0 && (
        <section className={cn(DARK, "py-16 lg:py-20")}>
          <Wrap>
            <Eyebrow>Probado por riders con muchos kilómetros</Eyebrow>
            <SectionTitle className="mb-10">Hacen kilómetros de verdad. Y le ganaron al dolor.</SectionTitle>
            <div className="grid md:grid-cols-3 gap-5">
              {RUTA_STORIES.map(s => (
                <article key={s.name} className="rounded-2xl overflow-hidden bg-brand-graphite border border-white/[0.07]">
                  <div className="aspect-[4/3]"><SlotImage src={s.photo} alt={`${s.name} en su moto`} /></div>
                  <div className="p-5">
                    <p className="font-sora font-bold text-brand-offwhite mb-2">«{s.quote}»</p>
                    <p className="text-brand-steel text-sm font-inter leading-relaxed mb-3">{s.text}</p>
                    <p className="text-brand-amber text-xs font-sora font-semibold">{s.name}{s.age ? `, ${s.age} años` : ''}</p>
                  </div>
                </article>
              ))}
            </div>
          </Wrap>
        </section>
      )}

      {/* 2b. Opiniones (mismo componente que Rodata One) — justo antes de la comparativa */}
      {RUTA_PHOTO_REVIEWS.length + RUTA_TEXT_REVIEWS.length > 0 && (
        <RodataReviews photoReviews={RUTA_PHOTO_REVIEWS} textReviews={RUTA_TEXT_REVIEWS} productName="Rodata Ruta" className="lg:py-20" />
      )}

      {/* 3. Comparativa */}
      <section className={cn(DARK, "py-16 lg:py-20 border-t border-white/[0.06]")}>
        <Wrap className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Eyebrow>{RUTA_COMPARISON.eyebrow}</Eyebrow>
            <SectionTitle className="mb-4">{RUTA_COMPARISON.title}</SectionTitle>
            <p className="text-brand-smoke font-inter leading-relaxed mb-6">{RUTA_COMPARISON.body}</p>
            <div className="aspect-square rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.comparison} alt="Sin cojín y con el Rodata Ruta" label="sin / con" /></div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/[0.08]">
            <table className="w-full text-sm font-inter">
              <thead>
                <tr className="bg-brand-graphite">
                  <th className="p-3" />
                  {RUTA_COMPARISON.cols.map((c, i) => (
                    <th key={c} className={cn("p-3 text-xs font-sora font-bold", i === 0 ? "bg-brand-amber text-brand-carbon" : "text-brand-smoke")}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RUTA_COMPARISON.rows.map(r => (
                  <tr key={r.label} className="border-t border-white/[0.06]">
                    <td className="p-3 text-brand-smoke">{r.label}</td>
                    {r.v.map((ok, i) => (
                      <td key={i} className={cn("p-3 text-center", i === 0 && "bg-brand-amber/10")}>
                        {ok ? <Check size={18} className="inline text-brand-amber" /> : <X size={18} className="inline text-brand-steel/60" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Wrap>
      </section>

      {/* 4. Compatible */}
      <section className={cn(ALT, "py-16 lg:py-20")}>
        <Wrap className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="aspect-square rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.compat} alt="Rider con el Rodata Ruta sobre el asiento de fábrica de su moto" label="compatibilidad" /></div>
          <div>
            <SectionTitle className="mb-4">{RUTA_COMPAT.title}</SectionTitle>
            <p className="text-brand-smoke font-inter leading-relaxed mb-6">{RUTA_COMPAT.body}</p>
            <RutaCTA onClick={onBuy} disabled={disabled} />
          </div>
        </Wrap>
      </section>

      {/* 5. Instalación */}
      <section className={cn(DARK, "py-16 lg:py-20")}>
        <Wrap>
          <SectionTitle center className="mb-10">{RUTA_INSTALL.title}</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {RUTA_INSTALL.steps.map((s, i) => (
              <div key={s} className="rounded-2xl bg-brand-graphite border border-white/[0.07] p-5 text-center">
                <div className="h-10 w-10 mx-auto rounded-full bg-brand-amber text-brand-carbon font-sora font-bold flex items-center justify-center mb-3">{i + 1}</div>
                <p className="text-brand-smoke text-sm font-inter">{s}</p>
              </div>
            ))}
          </div>
          <p className="flex items-center justify-center gap-2 text-brand-amber text-sm font-sora font-semibold mt-6"><Wrench size={15} />{RUTA_INSTALL.note}</p>
        </Wrap>
      </section>

      {/* 6. 30 días */}
      <section className={cn(ALT, "py-16 lg:py-20")}>
        <Wrap className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="aspect-square rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.returns} alt="Rider con el Rodata Ruta: 30 días para probarlo" label="30 días" /></div>
          <div>
            <Eyebrow>{RUTA_RETURN.eyebrow}</Eyebrow>
            <SectionTitle className="mb-4">{RUTA_RETURN.title}</SectionTitle>
            <p className="text-brand-smoke font-inter leading-relaxed mb-6">{RUTA_RETURN.body}</p>
            <RutaCTA onClick={onBuy} disabled={disabled} />
          </div>
        </Wrap>
      </section>

      {/* 8. Altura del asiento */}
      <section className={cn(DARK, "py-16 lg:py-20")}>
        <Wrap>
          <Eyebrow>{RUTA_HEIGHT.eyebrow}</Eyebrow>
          <SectionTitle className="mb-4">{RUTA_HEIGHT.title}</SectionTitle>
          <p className="text-brand-smoke font-inter leading-relaxed mb-10 max-w-2xl">{RUTA_HEIGHT.body}</p>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="aspect-square rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.height} alt="El cojín mide 2.5 cm en reposo y solo 0.6 cm una vez sentado" label="altura" /></div>
            <div className="space-y-6">
              {RUTA_HEIGHT.points.map(p => (
                <div key={p.title} className="flex gap-4">
                  <div className="h-9 w-9 rounded-full bg-brand-amber/15 border border-brand-amber/30 flex items-center justify-center flex-shrink-0"><Check size={16} className="text-brand-amber" /></div>
                  <div>
                    <h3 className="font-sora font-bold text-brand-offwhite text-lg">{p.title}</h3>
                    <p className="text-brand-steel text-sm font-inter leading-relaxed mt-1">{p.body}</p>
                  </div>
                </div>
              ))}
              {RUTA_HEIGHT_REVIEW && (
                <div className="rounded-2xl bg-brand-graphite border border-white/[0.07] p-5">
                  <RutaStars count={RUTA_HEIGHT_REVIEW.stars} />
                  <p className="text-brand-smoke text-sm font-inter leading-relaxed mt-2">«{RUTA_HEIGHT_REVIEW.text}»</p>
                  <p className="text-brand-offwhite text-xs font-sora font-semibold mt-2">{RUTA_HEIGHT_REVIEW.name}</p>
                </div>
              )}
            </div>
          </div>
        </Wrap>
      </section>

      {/* 9. FAQ (sección "Para quién está pensado" quitada por el cliente 2026-12-05; copy sigue en RUTA_FOR_WHO) */}
      <section id="faq" className={cn(DARK, "py-16 lg:py-20")}>
        <Wrap className="max-w-3xl">
          <SectionTitle center className="mb-8">Respondemos todo antes de que preguntes.</SectionTitle>
          <Accordion type="single" collapsible className="space-y-2">
            {RUTA_FAQ.map(({ q, a }) => (
              <AccordionItem key={q} value={q} className="border border-white/[0.08] rounded-xl bg-brand-graphite px-4 data-[state=open]:border-brand-amber/25">
                <AccordionTrigger className="font-sora font-semibold text-brand-offwhite text-sm py-4 hover:no-underline [&>svg]:text-brand-amber text-left">{q}</AccordionTrigger>
                <AccordionContent className="text-brand-steel text-sm font-inter leading-relaxed pb-4">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Wrap>
      </section>

      {/* 10. Cierre con resumen de la oferta (nuevo 2026-12-05) */}
      <section className={cn(ALT, "py-16 lg:py-20")}>
        <Wrap className="max-w-3xl">
          <Eyebrow center>La próxima rodada, completa</Eyebrow>
          <div className="rounded-2xl border-2 border-brand-amber/60 bg-brand-carbon p-5 sm:p-6 grid sm:grid-cols-[200px_1fr] gap-5 items-center">
            <div className="aspect-square rounded-xl overflow-hidden bg-brand-graphite max-w-[240px] w-full mx-auto">
              <SlotImage src={closing?.image ?? ''} alt="Rodata Ruta sobre el asiento de una moto" className="object-cover" />
            </div>
            <div className="space-y-4">
              <div>
                <p className="font-sora font-bold text-brand-offwhite text-2xl">Rodata Ruta</p>
                {closing?.price && (
                  <p className="flex items-baseline gap-2 mt-1">
                    <span className="font-sora font-bold text-brand-offwhite text-2xl">{closing.price}</span>
                    {closing.compare && <span className="text-brand-steel/70 text-lg line-through font-inter">{closing.compare}</span>}
                  </p>
                )}
              </div>
              <ul className="space-y-2">
                {[
                  { icon: Truck, text: `Envío gratis · llega entre el ${getDeliveryRangeLong()}` },
                  { icon: RotateCcw, text: '30 días para probarlo: si no te convence, te regresamos tu dinero' },
                  { icon: Wrench, text: 'Se instala en menos de 60 segundos, sin herramientas' },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex gap-2.5 text-brand-smoke text-sm font-inter"><Icon size={15} className="text-brand-amber flex-shrink-0 mt-0.5" />{text}</li>
                ))}
              </ul>
              <RutaCTA onClick={onBuy} disabled={disabled} className="w-full sm:w-full" />
            </div>
          </div>
        </Wrap>
      </section>
    </>
  )
}