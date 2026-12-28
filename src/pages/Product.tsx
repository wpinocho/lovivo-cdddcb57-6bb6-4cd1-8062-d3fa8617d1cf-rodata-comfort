import { HeadlessProduct } from "@/components/headless/HeadlessProduct"
import { ProductPageWithAddon } from "@/components/pdp/ProductPageWithAddon"

/**
 * ROUTE COMPONENT - Product
 * 
 * Este componente conecta HeadlessProduct con ProductPageUI (vía ProductPageWithAddon,
 * que agrega el extra opcional de muñequeras en la página principal).
 * Toda la lógica está en HeadlessProduct y la presentación en ProductPageUI.
 */

const Product = () => {
  return (
    <HeadlessProduct>
      {(logic) => <ProductPageWithAddon logic={logic} />}
    </HeadlessProduct>
  )
}

export default Product