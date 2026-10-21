import type { Fact, FaqItem, TitledText } from "@/shared/types/content"

export const PROGRAM_KINDS = ["program", "hardware"] as const
export type ProgramKind = (typeof PROGRAM_KINDS)[number]

export interface ProgramSummary {
  id: string
  slug: string
  title: string
  kind: ProgramKind
  summary: string
}

export interface ProgramDetail extends ProgramSummary {
  lead: string
  course: Fact[]
  forWhom: string[]
  includes: TitledText[]
  contraindications: string[]
  faq: FaqItem[]
}
