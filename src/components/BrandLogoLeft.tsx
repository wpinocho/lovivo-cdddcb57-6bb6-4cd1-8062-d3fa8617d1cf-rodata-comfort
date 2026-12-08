import { Link } from 'react-router-dom'

interface BrandLogoLeftProps {
  /** Destino del logo (default: inicio). */
  to?: string
  onClick?: () => void
}

export const BrandLogoLeft = ({ to = '/', onClick }: BrandLogoLeftProps) => {
  return (
    <Link to={to} onClick={onClick} aria-label={to === '/' ? 'RODATA — Inicio' : 'RODATA'} className="flex items-center group">
      <span className="font-sora font-extrabold text-xl tracking-[0.08em] uppercase select-none">
        <span className="text-brand-offwhite">RODA</span>
        <span className="text-brand-amber">TA</span>
      </span>
    </Link>
  )
}
