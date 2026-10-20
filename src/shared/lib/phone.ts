const UA_MOBILE_DIGITS = 9

/**
 * Normalizes a Ukrainian phone number to E.164 (`+380XXXXXXXXX`).
 * Accepts `067…`, `380…`, `+38 (067) …` and similar. Returns `null` when invalid.
 */
export function normalizeUaPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "")

  const national = digits.startsWith("380")
    ? digits.slice(3)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits

  if (national.length !== UA_MOBILE_DIGITS) return null

  return `+380${national}`
}

/** `+380671234567` → `+38 (067) 123-45-67` */
export function formatUaPhone(e164: string): string {
  const match = /^\+380(\d{2})(\d{3})(\d{2})(\d{2})$/.exec(e164)
  if (!match) return e164

  const [, operator, a, b, c] = match
  return `+38 (0${operator}) ${a}-${b}-${c}`
}
