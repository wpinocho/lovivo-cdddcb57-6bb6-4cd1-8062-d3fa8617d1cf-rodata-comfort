import { Link, useLocation } from 'react-router-dom'
import { MouseEvent } from 'react'

interface ScrollLinkProps {
  to: string
  children: React.ReactNode
  className?: string
  /** Se llama en cada clic (p. ej. para cerrar el menú de celular). */
  onClick?: () => void
}

/** Baja a la sección después del siguiente repintado: si el clic cerró el menú de celular,
 *  el contenido ya se acomodó y la sección queda a la vista (si no, quedaba arriba de la pantalla). */
const scrollToHash = (hash: string) => {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const element = document.getElementById(hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      // Update hash in URL without navigation
      window.history.pushState(null, '', `#${hash}`)
    }
  }))
}

export const ScrollLink = ({ to, children, className, onClick }: ScrollLinkProps) => {
  const location = useLocation()
  
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.()
    // Extract base path and hash
    const [path, hash] = to.split('#')
    const targetPath = path || '/'

    // Hash-only link (e.g. "#section") — always scroll within current page
    if (!path && hash) {
      e.preventDefault()
      scrollToHash(hash)
      return
    }
    
    // If we're already on the same page, manually scroll
    if (location.pathname === targetPath && hash) {
      e.preventDefault()
      scrollToHash(hash)
    }
    // If coming from another page, React Router will navigate and
    // the browser will automatically scroll to the hash
  }
  
  return (
    <Link to={to} onClick={handleClick} className={className}>
      {children}
    </Link>
  )
}