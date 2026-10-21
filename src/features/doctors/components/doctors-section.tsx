import { ArrowLink } from "@/shared/components/arrow-link"
import { SeeAllButton } from "@/shared/components/see-all-button"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

import { getDoctors, getDoctorsByService } from "../api/doctors"
import { DoctorGrid } from "./doctor-grid"

interface DoctorsSectionProps {
  /** Only doctors who perform this method; the whole team otherwise. */
  serviceSlug?: string
  title?: string
  limit?: number
}

/** Team teaser for home, service pages… Renders nothing when nobody matches. */
export async function DoctorsSection({
  serviceSlug,
  title = "Лікарі, які вам допоможуть",
  limit = 4,
}: DoctorsSectionProps) {
  const doctors = serviceSlug ? await getDoctorsByService(serviceSlug) : await getDoctors()
  if (doctors.length === 0) return null

  return (
    <Section aria-labelledby="doctors-title">
      <SectionHeading
        id="doctors-title"
        eyebrow="Команда"
        title={title}
        action={<ArrowLink href="/team">Уся команда</ArrowLink>}
      />
      <DoctorGrid doctors={doctors.slice(0, limit)} layout="carousel" />
      <SeeAllButton href="/team">Уся команда</SeeAllButton>
    </Section>
  )
}
