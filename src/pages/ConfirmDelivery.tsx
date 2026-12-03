import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Package, Truck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ConfirmDeliveryCard } from '@/components/ConfirmDeliveryCard'
import { EcommerceTemplate } from '@/templates/EcommerceTemplate'
import { callEdge } from '@/lib/edge'

interface ContactOrder {
  order_number?: string
  checkout_token: string
  shipping_address?: any
  contact_phone?: string | null
  contact_confirmed_at?: string | null
}

const UNAVAILABLE_STATUSES = ['shipped', 'fulfilled', 'delivered', 'cancelled', 'canceled', 'refunded']

const ConfirmDelivery = () => {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [order, setOrder] = useState<ContactOrder | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => {
      document.head.removeChild(meta)
    }
  }, [])

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }
    let cancelled = false
    const load = async () => {
      try {
        const res = await callEdge('order-get', { checkout_token: token })
        const src = res?.order || res
        const status = String(src?.status || res?.status || '').toLowerCase()
        if (!res || res.error || !src || UNAVAILABLE_STATUSES.includes(status)) {
          if (!cancelled) setOrder(null)
          return
        }
        if (!cancelled) {
          setOrder({
            order_number: src.order_number || res.order_number,
            checkout_token: src.checkout_token || res.checkout_token || token,
            shipping_address: src.shipping_address ?? res.shipping_address,
            contact_phone: src.contact_phone ?? res.contact_phone,
            contact_confirmed_at: src.contact_confirmed_at ?? res.contact_confirmed_at,
          })
        }
      } catch (error) {
        console.error('ConfirmDelivery: order-get failed', error)
        if (!cancelled) setOrder(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [token])

  return (
    <EcommerceTemplate pageTitle="Confirma tus datos de entrega" showCart={false}>
      <div className="container mx-auto max-w-lg px-4 py-8">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary" />
          </div>
        ) : !order ? (
          <Card className="border-dashed">
            <CardContent className="space-y-4 py-10 text-center">
              <Package className="mx-auto h-10 w-10 text-muted-foreground" />
              <h1 className="text-xl font-semibold text-foreground">Enlace no válido o pedido ya enviado</h1>
              <p className="text-sm text-muted-foreground">
                Si necesitas cambiar algo de tu pedido, escríbenos por WhatsApp.
              </p>
              <Button asChild variant="outline">
                <Link to="/">Ir a la tienda</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Confirma tus datos de entrega</h1>
              <p className="text-sm text-muted-foreground">
                Así la paquetería te entrega a la primera.
              </p>
              {order.order_number && (
                <Badge variant="secondary" className="text-sm">
                  Pedido #{order.order_number}
                </Badge>
              )}
            </div>
            <ConfirmDeliveryCard
              checkoutToken={order.checkout_token}
              shippingAddress={order.shipping_address}
              phone={order.contact_phone || order.shipping_address?.phone}
              confirmedAt={order.contact_confirmed_at}
              source="email_link"
              onSaved={(patch) =>
                setOrder((prev) =>
                  prev
                    ? {
                        ...prev,
                        ...(patch.contact_phone ? { contact_phone: patch.contact_phone } : {}),
                        ...(patch.shipping_address ? { shipping_address: patch.shipping_address } : {}),
                        ...(patch.contact_confirmed_at ? { contact_confirmed_at: patch.contact_confirmed_at } : {}),
                      }
                    : prev,
                )
              }
            />
          </div>
        )}
      </div>
    </EcommerceTemplate>
  )
}

export default ConfirmDelivery