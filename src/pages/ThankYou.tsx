import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CheckCircle, Package, Mail, ArrowLeft, ShoppingBag, Truck } from 'lucide-react'
import { formatMoney } from '@/lib/money'
import { useToast } from '@/hooks/use-toast'
import { EcommerceTemplate } from '@/templates/EcommerceTemplate'
import { ConfirmDeliveryCard } from '@/components/ConfirmDeliveryCard'
import { isFakeOrMissingPhone } from '@/lib/phoneQuality'
import type { ContactOrderPatch } from '@/lib/order-contact'

interface OrderDetails {
  id: string
  order_number: string
  checkout_token?: string
  total_amount: number
  currency_code: string
  status: string
  shipping_address?: any
  billing_address?: any
  delivery_method?: string
  pickup_location?: any
  order_items: any[]
  created_at: string
  contact_phone?: string
  contact_confirmed_at?: string | null
}

/** Guarda el pedido para que un refresh de /gracias siga mostrando los datos actualizados. */
const persist = (next: OrderDetails) => {
  try {
    localStorage.setItem('completed_order', JSON.stringify(next))
  } catch (error) {
    console.error('Error saving order:', error)
  }
}

const ThankYou = () => {
  const { orderId } = useParams()
  const [order, setOrder] = useState<OrderDetails | null>(null)
  const [loading, setLoading] = useState(true)
  // La posición de la tarjeta se decide una sola vez, para que no brinque al guardar el celular.
  const cardOnTopRef = useRef<boolean | null>(null)

  const handleContactSaved = (patch: ContactOrderPatch) => {
    setOrder((prev) => {
      if (!prev) return prev
      const next: OrderDetails = {
        ...prev,
        ...(patch.contact_phone ? { contact_phone: patch.contact_phone } : {}),
        ...(patch.shipping_address ? { shipping_address: patch.shipping_address } : {}),
        ...(patch.contact_confirmed_at ? { contact_confirmed_at: patch.contact_confirmed_at } : {}),
      }
      persist(next)
      return next
    })
  }

  useEffect(() => {
    if (!orderId) {
      setLoading(false)
      return
    }

    const loadOrder = () => {
      try {
        // Try to get order from localStorage (saved from successful payment)
        const completedOrderJson = localStorage.getItem('completed_order')
        if (completedOrderJson) {
          const completedOrder = JSON.parse(completedOrderJson)
          // No borramos la orden inmediatamente: si el cliente recarga /gracias/:id
          // debe seguir viendo su resumen. La descartamos cuando pasan 2 horas.
          const createdAt = completedOrder?.created_at ? new Date(completedOrder.created_at).getTime() : 0
          const isStale = createdAt > 0 && Date.now() - createdAt > 2 * 60 * 60 * 1000
          if (isStale) {
            localStorage.removeItem('completed_order')
            setOrder(null)
          } else {
            setOrder(completedOrder)
          }
        } else {
          setOrder(null)
        }
      } catch (error) {
        console.error('Error loading order:', error)
        setOrder(null)
      } finally {
        setLoading(false)
      }
    }

    loadOrder()
  }, [orderId])

  if (loading) {
    return (
      <EcommerceTemplate showCart={true}>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </EcommerceTemplate>
    )
  }

  if (!order) {
    return (
      <EcommerceTemplate showCart={true}>
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Card className="border-dashed">
            <CardContent className="pt-12 pb-12">
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="rounded-full bg-muted p-6">
                    <Package className="h-12 w-12 text-muted-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-xl">Pedido no encontrado</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    Parece que aún no has completado una compra, o este enlace de pedido ha expirado.
                  </p>
                </div>
                <Button 
                  size="lg"
                  asChild
                  className="mt-4"
                >
                  <Link to="/">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Comenzar a Comprar
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </EcommerceTemplate>
    )
  }

  const contactPhone = order.contact_phone || order.shipping_address?.phone
  if (cardOnTopRef.current === null) cardOnTopRef.current = isFakeOrMissingPhone(contactPhone)
  const phoneProblem = cardOnTopRef.current
  const confirmCard = order.checkout_token && order.delivery_method !== 'pickup' ? (
    <ConfirmDeliveryCard
      checkoutToken={order.checkout_token}
      shippingAddress={order.shipping_address}
      phone={contactPhone}
      confirmedAt={order.contact_confirmed_at}
      source="thank_you"
      onSaved={handleContactSaved}
    />
  ) : null

  return (
    <EcommerceTemplate pageTitle="Confirmación de Pedido" showCart={true}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Confirmation Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <CheckCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            ¡Pago Confirmado!
          </h1>
          <p className="text-lg text-muted-foreground mb-4">
            Gracias por tu compra. Tu pedido ha sido procesado exitosamente.
          </p>
          <Badge variant="secondary" className="text-sm">
            Pedido #{order.order_number}
          </Badge>
        </div>

        {phoneProblem && confirmCard && <div className="mb-6">{confirmCard}</div>}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Order Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Detalles del Pedido
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {order.order_items.filter(item => item.quantity > 0).map((item, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    {/* Product Image */}
                    {item.product_images && item.product_images.length > 0 && (
                      <div className="w-16 h-16 bg-muted rounded-lg flex-shrink-0 overflow-hidden">
                        <img 
                          src={item.product_images[0]} 
                          alt={item.product_name || 'Producto'}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none'
                          }}
                        />
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <p className="font-medium">{item.product_name || 'Producto'}</p>
                      {item.variant_name && (
                        <p className="text-sm text-muted-foreground">
                          {item.variant_name}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        Cantidad: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium">
                      {formatMoney(item.price * item.quantity, order.currency_code)}
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatMoney(order.total_amount, order.currency_code)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Información de Entrega
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {confirmCard && (phoneProblem ? (
                <p className="text-sm text-muted-foreground">Revisa y confirma tus datos de entrega arriba.</p>
              ) : confirmCard)}
              {!confirmCard && order.shipping_address && (order.shipping_address.line1 || order.shipping_address.address1) ? (
                <div>
                  <h4 className="font-medium mb-2">Dirección de Envío:</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{order.shipping_address.name || `${order.shipping_address.first_name || ''} ${order.shipping_address.last_name || ''}`.trim()}</p>
                    <p>{order.shipping_address.line1 || order.shipping_address.address1}</p>
                    {(order.shipping_address.line2 || order.shipping_address.address2) && (
                      <p>{order.shipping_address.line2 || order.shipping_address.address2}</p>
                    )}
                    <p>{order.shipping_address.city}, {order.shipping_address.state || order.shipping_address.province}</p>
                    <p>{order.shipping_address.postal_code || order.shipping_address.zip} {order.shipping_address.country}</p>
                    {order.shipping_address.phone && <p>Tel: {order.shipping_address.phone}</p>}
                  </div>
                </div>
              ) : confirmCard ? null : (order.delivery_method === 'pickup' || order.pickup_location) ? (
                <div>
                  <h4 className="font-medium mb-2">Método de Entrega:</h4>
                  <p className="text-sm text-muted-foreground">Recoger en Tienda</p>
                </div>
              ) : (
                <div>
                  <h4 className="font-medium mb-2">Método de Entrega:</h4>
                  <p className="text-sm text-muted-foreground">
                    Envío a domicilio. Te enviamos los detalles de entrega por correo.
                  </p>
                </div>
              )}

              <Separator />

              <div>
                <h4 className="font-medium mb-2">Próximos Pasos:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Recibirás un correo de confirmación</li>
                  <li>• Te notificaremos cuando tu pedido esté listo</li>
                  <li>• Puedes rastrear tu pedido con el número #{order.order_number}</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          {order.checkout_token && (
            <Button asChild>
              <Link to={`/orders/track/${order.checkout_token}`} className="flex items-center gap-2">
                <Truck className="w-4 h-4" />
                Rastrear mi pedido
              </Link>
            </Button>
          )}
          <Button asChild variant="outline">
            <Link to="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Seguir Comprando
            </Link>
          </Button>
        </div>
      </div>
    </EcommerceTemplate>
  )
}

export default ThankYou