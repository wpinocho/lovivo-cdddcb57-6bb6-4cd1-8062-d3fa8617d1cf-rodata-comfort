// Secciones bajo el buy box de Rodata Ruta (mismo orden que la PDP de referencia).
import { Check, X, RotateCcw, Wrench } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import {
  RUTA_IMAGES, RUTA_ENGINEERING, RUTA_STORIES, RUTA_COMPARISON, RUTA_COMPAT, RUTA_INSTALL, RUTA_RETURN,
  RUTA_REVIEWS, RUTA_REVIEW_STATS, RUTA_HEIGHT, RUTA_HEIGHT_REVIEW, RUTA_FOR_WHO, RUTA_FAQ,
} from "@/data/rodataRuta"
import { Eyebrow, SectionTitle, RutaCTA, SlotImage, RutaStars } from "./RutaUI"

interface Props { onBuy: () => void; disabled?: boolean }

const DARK = "bg-brand-carbon"
const ALT = "bg-brand-graphite border-y border-white/[0.06]"
const Wrap = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", className)}>{children}</div>
)

export const RutaSections = ({ onBuy, disabled }: Props) => {
  const cta = (cls?: string) => <div className={cn("flex justify-center", cls)}><RutaCTA onClick={onBuy} disabled={disabled} /></div>

  return (
    <>
      {/* 1. Ingeniería */}
      <section id="ingenieria" className={cn(ALT, "py-16 lg:py-20")}>
        <Wrap>
          <Eyebrow>{RUTA_ENGINEERING.eyebrow}</Eyebrow>
          <SectionTitle className="mb-10">{RUTA_ENGINEERING.title}</SectionTitle>
          <div className="grid md:grid-cols-3 gap-5">
            {RUTA_ENGINEERING.items.map(it => (
              <article key={it.title} className="rounded-2xl overflow-hidden bg-brand-carbon border border-white/[0.07]">
                <div className="aspect-[4/3]"><SlotImage src={RUTA_IMAGES[it.img]} alt={it.title} label={it.title} /></div>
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

      {/* 3. Comparativa */}
      <section className={cn(DARK, "py-16 lg:py-20")}>
        <Wrap className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Eyebrow>{RUTA_COMPARISON.eyebrow}</Eyebrow>
            <SectionTitle className="mb-4">{RUTA_COMPARISON.title}</SectionTitle>
            <p className="text-brand-smoke font-inter leading-relaxed mb-6">{RUTA_COMPARISON.body}</p>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.comparison} alt="Sin cojín y con el Rodata Ruta" label="sin / con" /></div>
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
          <div className="aspect-[4/3] rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.compat} alt="El cojín sobre el asiento de fábrica" label="compatibilidad" /></div>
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
        <Wrap className="grid md:grid-cols-[220px_1fr] gap-8 items-center max-w-4xl">
          <div className="mx-auto h-44 w-44 rounded-full border-4 border-brand-amber flex flex-col items-center justify-center amber-glow bg-brand-carbon">
            <RotateCcw size={22} className="text-brand-amber mb-1" />
            <span className="font-sora font-bold text-brand-offwhite text-5xl leading-none">30</span>
            <span className="font-sora font-semibold text-brand-amber text-xs uppercase tracking-widest mt-1">días para devolver</span>
          </div>
          <div>
            <Eyebrow>{RUTA_RETURN.eyebrow}</Eyebrow>
            <SectionTitle className="mb-4">{RUTA_RETURN.title}</SectionTitle>
            <p className="text-brand-smoke font-inter leading-relaxed mb-6">{RUTA_RETURN.body}</p>
            <RutaCTA onClick={onBuy} disabled={disabled} />
          </div>
        </Wrap>
      </section>

      {/* 7. Opiniones (solo reales) */}
      {RUTA_REVIEWS.length > 0 && (
        <section id="opiniones" className={cn(DARK, "py-16 lg:py-20")}>
          <Wrap>
            <SectionTitle center className="mb-2">Opiniones de clientes</SectionTitle>
            <div className="flex items-center justify-center gap-2 mb-8">
              <RutaStars size={16} />
              <span className="text-brand-smoke text-sm font-inter">{RUTA_REVIEW_STATS.rating}/5 · {RUTA_REVIEW_STATS.count} opiniones</span>
            </div>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {RUTA_REVIEWS.map(r => (
                <div key={r.name + r.date} className="break-inside-avoid rounded-2xl bg-brand-graphite border border-white/[0.07] overflow-hidden">
                  {r.photo && <img src={r.photo} alt={`Foto de ${r.name}`} className="w-full object-cover" loading="lazy" />}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2"><RutaStars count={r.stars} size={13} /><span className="text-brand-steel text-[11px] font-inter">{r.date}</span></div>
                    <p className="text-brand-smoke text-sm font-inter leading-relaxed">{r.text}</p>
                    <p className="text-brand-offwhite text-xs font-sora font-semibold mt-2">{r.name} <span className="text-brand-amber font-inter font-normal">· Verificado</span></p>
                  </div>
                </div>
              ))}
            </div>
          </Wrap>
        </section>
      )}

      {/* 8. Altura del asiento */}
      <section className={cn(DARK, "py-16 lg:py-20")}>
        <Wrap>
          <Eyebrow>{RUTA_HEIGHT.eyebrow}</Eyebrow>
          <SectionTitle className="mb-4">{RUTA_HEIGHT.title}</SectionTitle>
          <p className="text-brand-smoke font-inter leading-relaxed mb-10 max-w-2xl">{RUTA_HEIGHT.body}</p>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.heightFeet} alt="Rider con los pies en el suelo y el cojín en el asiento" label="pies en el suelo" /></div>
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
              <div className="aspect-[16/9] rounded-2xl overflow-hidden"><SlotImage src={RUTA_IMAGES.heightCut} alt="El cojín se aplasta bajo tu peso: solo +0.6 cm" label="corte +0.6 cm" /></div>
              {RUTA_HEIGHT_REVIEW && (
                <div className="rounded-2xl bg-brand-graphite border border-white/[0.07] p-5">
                  <RutaStars count={RUTA_HEIGHT_REVIEW.stars} />
                  <p className="text-brand-smoke text-sm font-inter leading-relaxed mt-2">«{RUTA_HEIGHT_REVIEW.text}»</p>
                  <p className="text-brand-offwhite text-xs font-sora font-semibold mt-2">{RUTA_HEIGHT_REVIEW.name}</p>
                </div>
              )}
            </div>
          </div>
          {cta("mt-10")}
        </Wrap>
      </section>

      {/* 9. Para quién */}
      <section className={cn(ALT, "py-16 lg:py-20")}>
        <Wrap>
          <SectionTitle center className="mb-10">{RUTA_FOR_WHO.title}</SectionTitle>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: 'Para ti si…', list: RUTA_FOR_WHO.yes, img: RUTA_IMAGES.forYou, ok: true },
              { title: 'No es para ti si…', list: RUTA_FOR_WHO.no, img: RUTA_IMAGES.notForYou, ok: false },
            ].map(c => (
              <article key={c.title} className={cn("rounded-2xl overflow-hidden bg-brand-carbon border", c.ok ? "border-brand-amber/30" : "border-white/[0.07]")}>
                <div className="aspect-[16/9]"><SlotImage src={c.img} alt={c.title} label={c.ok ? 'carretera' : 'ciudad'} /></div>
                <div className="p-5">
                  <h3 className="font-sora font-bold text-brand-offwhite text-xl mb-3">{c.title}</h3>
                  <ul className="space-y-2">
                    {c.list.map(i => (
                      <li key={i} className="flex gap-2 text-brand-smoke text-sm font-inter">
                        {c.ok ? <Check size={16} className="text-brand-amber flex-shrink-0 mt-0.5" /> : <X size={16} className="text-brand-steel flex-shrink-0 mt-0.5" />}{i}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 10. FAQ */}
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
          {cta("mt-10")}
        </Wrap>
      </section>
    </>
  )
}