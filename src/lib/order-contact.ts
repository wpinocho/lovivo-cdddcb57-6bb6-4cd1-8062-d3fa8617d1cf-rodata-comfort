import { supabaseUrl, supabaseKey } from './supabase'

export interface ContactAddress {
  name?: string
  line1?: string
  line2?: string
  city?: string
  state?: string
  postal_code?: string
  country?: string
  references?: string
}

export interface ContactOrderPatch {
  contact_phone?: string | null
  shipping_address?: any
  contact_confirmed_at?: string | null
}

export type ContactSource = 'thank_you' | 'email_link'

export type UpdateContactResult =
  | { ok: true; order: ContactOrderPatch }
  | { ok: false; locked: true; message: string }
  | { ok: false; locked?: false; message: string }

const LOCKED_MESSAGE = 'Tu pedido ya fue enviado; escríbenos para cambios.'

export const confirmedStorageKey = (checkoutToken: string) => `contact_confirmed:${checkoutToken}`

/**
 * Llama a order-update-contact leyendo SIEMPRE el cuerpo de la respuesta,
 * también en 409 / 400 (callEdge descarta el cuerpo cuando hay error).
 */
export async function updateOrderContact(payload: {
  checkout_token: string
  phone?: string
  shipping_address?: ContactAddress
  confirm: boolean
  source: ContactSource
}): Promise<UpdateContactResult> {
  let res: Response
  try {
    res = await fetch(`${supabaseUrl}/functions/v1/order-update-contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify(payload),
    })
  } catch {
    return { ok: false, message: 'No pudimos conectar. Revisa tu internet e inténtalo otra vez.' }
  }

  let body: any = null
  try {
    body = await res.json()
  } catch {
    body = null
  }

  if (res.status === 409 || body?.locked) return { ok: false, locked: true, message: LOCKED_MESSAGE }
  if (res.ok && body?.ok) return { ok: true, order: body.order || {} }

  return {
    ok: false,
    message: body?.message || 'No pudimos guardar tus datos. Inténtalo otra vez o escríbenos por WhatsApp.',
  }
}