import { useState } from 'react'
import { CheckCircle2, Loader2, MapPin, Pencil, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { isFakeOrMissingPhone, normalizeMxPhone } from '@/lib/phoneQuality'
import {
  confirmedStorageKey,
  updateOrderContact,
  type ContactAddress,
  type ContactOrderPatch,
  type ContactSource,
} from '@/lib/order-contact'

interface ConfirmDeliveryCardProps {
  checkoutToken: string
  shippingAddress?: any
  phone?: string | null
  source: ContactSource
  /** Si el pedido ya trae contact_confirmed_at, no se vuelve a pedir. */
  confirmedAt?: string | null
  onSaved?: (order: ContactOrderPatch) => void
}

/** Convierte la dirección del pedido a las claves que acepta el servidor (sin phone). */
function toContactAddress(a: any): ContactAddress {
  const addr = a || {}
  return {
    name: addr.name || `${addr.first_name || ''} ${addr.last_name || ''}`.trim(),
    line1: addr.line1 || addr.address1 || '',
    line2: addr.line2 || addr.address2 || '',
    city: addr.city || '',
    state: addr.state || addr.province || '',
    postal_code: addr.postal_code || addr.zip || '',
    country: addr.country || 'MX',
    references: addr.references || '',
  }
}

function readConfirmedFlag(token: string) {
  try {
    return localStorage.getItem(confirmedStorageKey(token)) === '1'
  } catch {
    return false
  }
}

function AddressLines({ address, phone }: { address: ContactAddress; phone?: string }) {
  return (
    <div className="space-y-0.5 text-sm text-muted-foreground">
      {address.name && <p className="font-medium text-foreground">{address.name}</p>}
      <p>{address.line1}</p>
      {address.line2 && <p>Col. {address.line2}</p>}
      <p>
        {[address.city, address.state].filter(Boolean).join(', ')}
        {address.postal_code ? `, CP ${address.postal_code}` : ''}
      </p>
      {address.references && <p>Ref.: {address.references}</p>}
      {phone && <p>Cel.: {phone}</p>}
    </div>
  )
}

const FIELDS: { key: keyof ContactAddress; label: string; placeholder?: string; full?: boolean; autoComplete?: string }[] = [
  { key: 'name', label: 'Nombre de quien recibe', full: true, autoComplete: 'name' },
  { key: 'line1', label: 'Calle y número', placeholder: 'Ej. Av. Reforma 123, Int. 4', full: true, autoComplete: 'address-line1' },
  { key: 'line2', label: 'Colonia', full: true, autoComplete: 'address-line2' },
  { key: 'postal_code', label: 'Código postal', autoComplete: 'postal-code' },
  { key: 'city', label: 'Ciudad o municipio', autoComplete: 'address-level2' },
  { key: 'state', label: 'Estado', full: true, autoComplete: 'address-level1' },
  { key: 'references', label: 'Referencias (opcional)', placeholder: 'Ej. Portón negro, entre calle X y Y', full: true },
]

export function ConfirmDeliveryCard({
  checkoutToken,
  shippingAddress,
  phone,
  source,
  confirmedAt,
  onSaved,
}: ConfirmDeliveryCardProps) {
  const [confirmed, setConfirmed] = useState(() => !!confirmedAt || readConfirmedFlag(checkoutToken))
  const [locked, setLocked] = useState(false)
  const [currentPhone, setCurrentPhone] = useState(phone || '')
  const [phoneInput, setPhoneInput] = useState('')
  const [phoneJustSaved, setPhoneJustSaved] = useState(false)
  const [address, setAddress] = useState<ContactAddress>(() => toContactAddress(shippingAddress))
  const [form, setForm] = useState<ContactAddress>(address)
  const [editing, setEditing] = useState(false)
  const [busy, setBusy] = useState<null | 'phone' | 'confirm' | 'address'>(null)
  const [error, setError] = useState<string | null>(null)

  const phoneMissing = isFakeOrMissingPhone(currentPhone)
  const validPhone = phoneMissing ? undefined : normalizeMxPhone(currentPhone)

  const handleResult = (res: Awaited<ReturnType<typeof updateOrderContact>>, markConfirmed: boolean) => {
    if (!res.ok) {
      if (res.locked) setLocked(true)
      setError(res.message)
      return false
    }
    setError(null)
    if (res.order.contact_phone) setCurrentPhone(res.order.contact_phone)
    if (res.order.shipping_address) setAddress(toContactAddress(res.order.shipping_address))
    if (markConfirmed) {
      try {
        localStorage.setItem(confirmedStorageKey(checkoutToken), '1')
      } catch {
        /* sin localStorage: el servidor ya guardó contact_confirmed_at */
      }
      setConfirmed(true)
    }
    onSaved?.(res.order)
    return true
  }

  const savePhone = async () => {
    const digits = normalizeMxPhone(phoneInput)
    if (isFakeOrMissingPhone(digits)) {
      setError('Escribe un celular real de 10 dígitos.')
      return
    }
    setBusy('phone')
    const res = await updateOrderContact({ checkout_token: checkoutToken, phone: digits, confirm: false, source })
    setBusy(null)
    if (handleResult(res, false)) {
      if (res.ok && !res.order.contact_phone) setCurrentPhone(digits)
      setPhoneInput('')
      setPhoneJustSaved(true)
    }
  }

  const confirmAddress = async () => {
    if (!validPhone) return
    setBusy('confirm')
    const res = await updateOrderContact({ checkout_token: checkoutToken, phone: validPhone, confirm: true, source })
    setBusy(null)
    handleResult(res, true)
  }

  const saveAddress = async () => {
    if (!validPhone) return
    const required: (keyof ContactAddress)[] = ['name', 'line1', 'line2', 'postal_code', 'city', 'state']
    if (required.some((k) => !String(form[k] || '').trim())) {
      setError('Completa nombre, calle y número, colonia, código postal, ciudad y estado.')
      return
    }
    if (!/^\d{5}$/.test(String(form.postal_code).trim())) {
      setError('El código postal debe tener 5 dígitos.')
      return
    }
    const clean = Object.fromEntries(
      Object.entries({ ...form, country: form.country || 'MX' }).map(([k, v]) => [k, String(v ?? '').trim()]),
    ) as ContactAddress
    setBusy('address')
    const res = await updateOrderContact({
      checkout_token: checkoutToken,
      phone: validPhone,
      shipping_address: clean,
      confirm: true,
      source,
    })
    setBusy(null)
    if (handleResult(res, true)) {
      if (res.ok && !res.order.shipping_address) setAddress(clean)
      setEditing(false)
    }
  }

  if (confirmed) {
    return (
      <div className="space-y-3 rounded-lg border border-primary/40 bg-primary/10 p-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
          ✓ Datos confirmados
        </p>
        {(address.line1 || address.city) && <AddressLines address={address} phone={validPhone} />}
      </div>
    )
  }

  if (locked) {
    return (
      <div className="rounded-lg border border-border bg-muted p-4 text-sm text-foreground">
        Tu pedido ya fue enviado; escríbenos para cambios.
      </div>
    )
  }

  const hasAddress = !!(address.line1 || address.city)

  return (
    <div className="space-y-4">
      {phoneMissing && (
        <div className="space-y-3 rounded-lg border border-destructive bg-destructive/10 p-4">
          <p className="text-sm font-semibold leading-snug text-foreground">
            ⚠️ Falta tu celular. La paquetería lo necesita para entregarte; sin él tu pedido puede regresarse.
          </p>
          <div className="space-y-1.5">
            <Label htmlFor={`phone-${checkoutToken}`} className="text-xs text-muted-foreground">
              Celular a 10 dígitos
            </Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id={`phone-${checkoutToken}`}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="55 1234 5678"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(normalizeMxPhone(e.target.value).slice(0, 10))}
                  className="h-11 pl-9 text-base"
                />
              </div>
              <Button onClick={savePhone} disabled={busy !== null || phoneInput.length < 10} className="h-11 shrink-0">
                {busy === 'phone' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Guardar celular'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {phoneJustSaved && !phoneMissing && (
        <p className="flex items-center gap-1.5 text-sm text-foreground">
          <CheckCircle2 className="h-4 w-4 text-primary" /> Celular guardado. Ahora confirma tu dirección.
        </p>
      )}

      <div className="space-y-4 rounded-lg border border-border bg-card p-4">
        <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
          <MapPin className="h-5 w-5 shrink-0 text-primary" />
          ¿Tu dirección de entrega es correcta?
        </h3>

        {!editing ? (
          <>
            {hasAddress ? (
              <AddressLines address={address} phone={validPhone} />
            ) : (
              <p className="text-sm text-muted-foreground">No tenemos tu dirección completa. Agrégala para poder enviarte.</p>
            )}

            <div className="flex flex-col gap-2 sm:flex-row">
              {hasAddress && (
                <Button onClick={confirmAddress} disabled={!validPhone || busy !== null} className="h-11 sm:flex-1">
                  {busy === 'confirm' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sí, es correcta'}
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => {
                  setForm(address)
                  setError(null)
                  setEditing(true)
                }}
                disabled={busy !== null}
                className="h-11 sm:flex-1"
              >
                <Pencil className="mr-2 h-4 w-4" />
                {hasAddress ? 'Corregir dirección' : 'Agregar dirección'}
              </Button>
            </div>
            {!validPhone && hasAddress && (
              <p className="text-xs text-muted-foreground">Primero guarda tu celular para poder confirmar.</p>
            )}
          </>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {FIELDS.map((f) => (
                <div key={f.key} className={f.full ? 'col-span-2 space-y-1.5' : 'col-span-1 space-y-1.5'}>
                  <Label htmlFor={`addr-${f.key}`} className="text-xs text-muted-foreground">
                    {f.label}
                  </Label>
                  <Input
                    id={`addr-${f.key}`}
                    value={form[f.key] || ''}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    inputMode={f.key === 'postal_code' ? 'numeric' : undefined}
                    maxLength={f.key === 'postal_code' ? 5 : undefined}
                    onChange={(e) => {
                      const v = f.key === 'postal_code' ? e.target.value.replace(/\D/g, '') : e.target.value
                      setForm((prev) => ({ ...prev, [f.key]: v }))
                    }}
                    className="h-11 text-base"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button onClick={saveAddress} disabled={!validPhone || busy !== null} className="h-11 sm:flex-1">
                {busy === 'address' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Guardar dirección'}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setEditing(false)
                  setError(null)
                }}
                disabled={busy !== null}
                className="h-11 sm:flex-1"
              >
                Cancelar
              </Button>
            </div>
            {!validPhone && (
              <p className="text-xs text-muted-foreground">Primero guarda tu celular arriba.</p>
            )}
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export default ConfirmDeliveryCard