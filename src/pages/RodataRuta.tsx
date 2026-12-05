import { HeadlessProduct } from "@/components/headless/HeadlessProduct"
import { RodataRutaPDPUI } from "@/pages/ui/RodataRutaPDPUI"
import { RUTA_SLUG } from "@/data/rodataRuta"

/**
 * ROUTE COMPONENT — /productos/rodata-ruta
 * PDP dedicada al cojín de gel "Rodata Ruta" (estructura basada en SelleZen).
 * Ruta estática: tiene prioridad sobre /productos/:slug.
 */
const RodataRuta = () => (
  <HeadlessProduct slug={RUTA_SLUG}>
    {(logic) => <RodataRutaPDPUI logic={logic} />}
  </HeadlessProduct>
)

export default RodataRuta