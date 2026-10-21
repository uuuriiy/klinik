import { CtaBand } from "@/shared/components/cta-band"
import { FeatureGrid } from "@/shared/components/feature-grid"
import { PageHero } from "@/shared/components/page-hero"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

import { getDoctors } from "../api/doctors"
import { DoctorGrid } from "./doctor-grid"

const PRINCIPLES = [
  {
    title: "Один лікар — від консультації до відновлення",
    text: "Хірург, який оперує, веде вас і після операції.",
  },
  {
    title: "Рішення разом",
    text: "Складні випадки обговорюємо на консиліумі хірургів і реабілітологів.",
  },
  { title: "Постійне навчання", text: "Стажування в Європі, конференції, власні майстер-класи." },
]

/** /team */
export async function TeamPage() {
  const doctors = await getDoctors()

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Команда", href: "/team" }]}
        eyebrow="Наша команда"
        title="Лікарі, яким довіряють суглоби"
        lead="Ортопеди-травматологи, артроскопічні хірурги та реабілітологи, що працюють як одна команда."
      />
      <Section aria-label="Лікарі">
        <DoctorGrid doctors={doctors} />
      </Section>
      <Section tone="sand" aria-labelledby="principles-title">
        <SectionHeading id="principles-title" eyebrow="Підхід" title="Як ми працюємо" />
        <FeatureGrid items={PRINCIPLES} />
      </Section>
      <CtaBand
        title="Не знаєте, до якого лікаря звернутися?"
        text="Залиште заявку — адміністратор підбере спеціаліста за вашими скаргами."
      />
    </>
  )
}
