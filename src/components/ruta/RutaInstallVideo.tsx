// Video vertical de instalación (Rodata Ruta).
// Buenas prácticas: no descarga nada hasta que la sección está cerca (preload="none" + IntersectionObserver),
// se reproduce sin sonido y en bucle solo mientras se ve, y se pausa al salir para no gastar datos/batería.
import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"
import { cn } from "@/lib/utils"

interface Props { src: string; poster: string; label: string; className?: string }

export const RutaInstallVideo = ({ src, poster, label, className }: Props) => {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) {
          video.play().catch(() => setPaused(true))
        } else if (!entry.isIntersecting) {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [userPaused])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    if (video.paused) {
      setUserPaused(false)
      video.play().catch(() => undefined)
    } else {
      setUserPaused(true)
      video.pause()
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={paused ? `Reproducir video: ${label}` : `Pausar video: ${label}`}
      className={cn(
        "relative block w-full aspect-[9/16] rounded-2xl overflow-hidden bg-brand-graphite border border-white/[0.08] shadow-2xl",
        className,
      )}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {paused && (
        <span className="absolute inset-0 flex items-center justify-center bg-brand-carbon/20">
          <span className="h-16 w-16 rounded-full bg-brand-amber text-brand-carbon flex items-center justify-center shadow-lg">
            <Play size={26} className="ml-1" fill="currentColor" />
          </span>
        </span>
      )}
    </button>
  )
}