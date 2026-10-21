import type { ChecklistGroup, Fact, FaqItem, TitledText } from "@/shared/types/content"

export interface ServiceOption {
  id: string
  title: string
}

export const SERVICE_ICONS = [
  "consultation",
  "arthroscopy",
  "arthroplasty",
  "fracture",
  "injection",
] as const
export type ServiceIcon = (typeof SERVICE_ICONS)[number]

/** A treatment method (arthroscopy, joint replacement…). */
export interface ServiceSummary {
  id: string
  slug: string
  title: string
  summary: string
  /** One-line patient outcome on the card, e.g. "Додому через 1–2 дні". */
  highlight: string
  icon: ServiceIcon
}

export interface ServiceDirection {
  title: string
  text: string
  procedures: string[]
  /** Links the direction to a body-region page. */
  regionSlug?: string
}

export interface ServiceDetail extends ServiceSummary {
  lead: string
  facts: Fact[]
  benefits: TitledText[]
  directions: ServiceDirection[]
  steps: TitledText[]
  indications: TitledText[]
  preparation: ChecklistGroup[]
  faq: FaqItem[]
}

/** A body region (knee, shoulder…) — the patient's way into the catalogue. */
export interface RegionSummary {
  id: string
  slug: string
  title: string
  /** Chip label in "Що вас турбує?". */
  shortTitle: string
  summary: string
}

export interface ProcedureGroup {
  title: string
  text: string
  procedures: string[]
  serviceSlug?: string
}

export interface RegionDetail extends RegionSummary {
  lead: string
  symptoms: string[]
  conditions: TitledText[]
  procedureGroups: ProcedureGroup[]
  faq: FaqItem[]
}
