/** Builds booking `FormData` for unit tests; override or drop (`undefined`) any field. */
export function bookingFormData(overrides: Record<string, string | undefined> = {}): FormData {
  const values: Record<string, string | undefined> = {
    serviceId: "fallback-consultation",
    timeWindow: "morning",
    name: "Олена Петренко",
    phone: "067 123 45 67",
    consent: "on",
    ...overrides,
  }

  const formData = new FormData()
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined) formData.set(key, value)
  }
  return formData
}
