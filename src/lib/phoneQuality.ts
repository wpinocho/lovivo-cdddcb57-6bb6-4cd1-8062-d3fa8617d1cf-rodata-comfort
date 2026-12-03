/**
 * Detecta celulares falsos o faltantes (ej. 5555555555, 1234567890).
 * Quita todo lo que no sea número y el prefijo de país 52 / 521.
 */
export function normalizeMxPhone(phone?: string | null): string {
  let digits = String(phone ?? '').replace(/\D/g, '')
  if (digits.length > 10 && digits.startsWith('521')) digits = digits.slice(3)
  else if (digits.length > 10 && digits.startsWith('52')) digits = digits.slice(2)
  return digits
}

export function isFakeOrMissingPhone(phone?: string | null): boolean {
  const digits = normalizeMxPhone(phone)
  if (!digits || digits.length < 10) return true
  if (/^(\d)\1+$/.test(digits)) return true
  if (digits === '1234567890' || digits === '0123456789') return true
  return false
}