import type { ServiceSummary } from "@/features/services"

/** Slug of the service that gets the booking tile in the home services grid. */
export const CONSULTATION_SLUG = "consultations"

interface SplitServices {
  consultation: ServiceSummary | undefined
  rest: ServiceSummary[]
}

/** Picks the consultation out by slug so the tile never depends on CMS order. */
export function splitServices(services: readonly ServiceSummary[]): SplitServices {
  return {
    consultation: services.find((service) => service.slug === CONSULTATION_SLUG),
    rest: services.filter((service) => service.slug !== CONSULTATION_SLUG),
  }
}
