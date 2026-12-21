import { PolicyLayout, PolicySection, PolicyLink } from '@/components/PolicyLayout'
import { BRAND_NAME, WHATSAPP_DISPLAY, whatsappUrl } from '@/lib/brand'

const WHATSAPP_URL = whatsappUrl('Hola, quiero hacer un cambio o devolución')

const ReturnPolicy = () => (
  <PolicyLayout
    title="Política de Devoluciones y Cambios"
    metaTitle="Política de devoluciones y cambios"
    description={`Tienes 30 días desde que recibes tu pedido para devolverlo o cambiar de talla. El envío de la nueva talla corre por nuestra cuenta. Reembolso al método de pago original.`}
    updated="Última actualización: diciembre 2026 · Aplica para pedidos en México"
  >
    <PolicySection title="1. Plazo">
      <p>
        Tienes <strong>30 días naturales a partir de la fecha en que recibes tu pedido</strong> para solicitar una devolución o un cambio de talla.
      </p>
    </PolicySection>

    <PolicySection title="2. Condiciones">
      <ul className="list-disc pl-6 space-y-2">
        <li>Puedes probar el producto normalmente: ponértelo, ajustarlo y rodar con él para saber si te queda.</li>
        <li>No aceptamos devoluciones ni cambios si el producto está roto, alterado, muy manchado o dañado por mal uso.</li>
        <li>Se aceptan devoluciones por cualquier motivo dentro del plazo, aunque el producto no tenga defecto.</li>
      </ul>
    </PolicySection>

    <PolicySection title="3. Cómo solicitarlo">
      <ol className="list-decimal pl-6 space-y-2">
        <li>
          Escríbenos por <PolicyLink href={WHATSAPP_URL}>WhatsApp</PolicyLink> con tu número de pedido y dinos si quieres cambio de talla o devolución.
        </li>
        <li>Te compartimos la dirección de nuestro almacén y te indicamos cómo enviar el producto.</li>
        <li>Nos compartes el número de guía para darle seguimiento.</li>
      </ol>
    </PolicySection>

    <PolicySection title="4. Cambios de talla">
      <p>
        Para cambiar de talla, nos mandas el producto a nuestro almacén por la paquetería que prefieras; <strong>el envío de regreso corre por tu cuenta</strong>. La nueva talla y su envío corren por cuenta de {BRAND_NAME}.
      </p>
      <p>
        En cuanto nos mandas por WhatsApp la prueba de envío (tu número de guía o comprobante), te enviamos la nueva talla. No tienes que esperar a que llegue el producto original.
      </p>
    </PolicySection>

    <PolicySection title="5. Reembolsos">
      <p>
        El reembolso se hace al <strong>mismo método de pago que usaste</strong>, después de recibir y revisar el producto. Lo procesamos en un máximo de <strong>10 días hábiles</strong>. El tiempo en que se ve reflejado en tu cuenta depende de tu banco.
      </p>
    </PolicySection>

    <PolicySection title="6. Costos de envío">
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Devolución normal:</strong> el envío de regreso a nuestro almacén corre por tu cuenta.</li>
        <li><strong>Producto defectuoso o equivocado:</strong> {BRAND_NAME} cubre todos los costos de envío.</li>
        <li><strong>Cambio de talla dentro de 30 días:</strong> el envío de regreso corre por tu cuenta; el envío de la nueva talla corre por cuenta de {BRAND_NAME}.</li>
      </ul>
    </PolicySection>

    <PolicySection title="7. Si tu producto llega dañado">
      <p>
        Mándanos por <PolicyLink href={WHATSAPP_URL}>WhatsApp</PolicyLink> una foto del producto y otra de la caja dentro de las <strong>72 horas</strong> siguientes a recibirlo, y te enviamos un reemplazo <strong>sin costo</strong>.
      </p>
    </PolicySection>

    <PolicySection title="8. Cancelaciones">
      <p>
        Si cancelas tu pedido antes de que generemos la guía de envío, te reembolsamos el <strong>100%</strong>. Si ya se generó la guía, lo tratamos como una devolución.
      </p>
    </PolicySection>

    <PolicySection title="9. Contacto">
      <p>
        ¿Dudas? Escríbenos por <PolicyLink href={WHATSAPP_URL}>WhatsApp al {WHATSAPP_DISPLAY}</PolicyLink>. Te respondemos lo antes posible.
      </p>
    </PolicySection>
  </PolicyLayout>
)

export default ReturnPolicy