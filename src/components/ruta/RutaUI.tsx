// Piezas visuales compartidas de la PDP Rodata Ruta.
import { ImageIcon, Star, ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"
import { RUTA_CTA } from "@/data/rodataRuta"

/** Imagen de sección. Si aún no hay foto, muestra un hueco "Foto pendiente". */
export const SlotImage = ({ src, alt, className, label }: { src: string; alt: string; className?: string; label?: string }) => {
  if (src) return <img src={src} alt={alt} loading="lazy" className={cn("w-full h-full object-contain bg-brand-carbon", className)} />
  return (
    <div className={cn("w-full h-full flex flex-col items-center justify-center gap-2 border border-dashed border-white/15 bg-brand-graphite text-brand-steel", className)}>
      <ImageIcon size={22} />
      <span className="text-[11px] font-inter text-center px-3">Foto pendiente{label ? ` · ${label}` : ''}</span>
    </div>
  )
}

export const Eyebrow = ({ children, center }: { children: React.ReactNode; center?: boolean }) => (
  <span className={cn("text-brand-amber text-xs font-sora font-semibold uppercase tracking-[0.18em] mb-3 block", center && "text-center")}>{children}</span>
)

export const SectionTitle = ({ children, center, className }: { children: React.ReactNode; center?: boolean; className?: string }) => (
  <h2 className={cn("font-sora font-bold text-brand-offwhite text-3xl sm:text-4xl leading-tight uppercase", center && "text-center", className)}>{children}</h2>
)

export const RutaCTA = ({ onClick, disabled, className, label = RUTA_CTA }: { onClick: () => void; disabled?: boolean; className?: string; label?: string }) => (
  <button onClick={onClick} disabled={disabled} className={cn("btn-amber-lg amber-glow font-sora w-full sm:w-auto text-base tracking-wide disabled:opacity-60 disabled:cursor-not-allowed", className)}>
    <ShoppingCart size={18} />{label}
  </button>
)

export const RutaStars = ({ count = 5, size = 14 }: { count?: number; size?: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(s => (
      <Star key={s} size={size} fill={s <= count ? 'currentColor' : 'transparent'} className={s <= count ? 'text-brand-amber' : 'text-brand-steel/30'} />
    ))}
  </div>
)