import { BookButton } from "@/shared/components/book-button"
import { CallButton } from "@/shared/components/call-button"
import { CtaBand } from "@/shared/components/cta-band"
import { PageHero } from "@/shared/components/page-hero"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"
import { StepList } from "@/shared/components/step-list"

import { getPrograms } from "../api/programs"
import { ProgramGrid } from "./program-grid"

const REHAB_PATH = [
  { title: "Огляд ортопеда", text: "Діагноз і цілі: що саме відновлюємо." },
  { title: "Тестування", text: "Реабілітолог оцінює рухи, силу й баланс." },
  { title: "Індивідуальний план", text: "Поєднання вправ, мануальних та апаратних методик." },
  { title: "Контроль", text: "Повторні тести й корекція програми." },
]

/** /rehabilitation */
export async function RehabilitationHub() {
  const programs = await getPrograms()
  const complex = programs.filter((program) => program.kind === "program")
  const hardware = programs.filter((program) => program.kind === "hardware")

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Реабілітація", href: "/rehabilitation" }]}
        eyebrow="Реабілітація"
        title="Повернення до активного життя"
        lead="Відновлення після операцій і травм — під наглядом тієї ж команди, що вас лікувала. Програму складаємо індивідуально."
        actions={
          <>
            <BookButton />
            <CallButton />
          </>
        }
      />

      {complex.length > 0 && (
        <Section aria-labelledby="programs-title">
          <SectionHeading
            id="programs-title"
            eyebrow="Програми"
            title="Комплексні програми відновлення"
          />
          <ProgramGrid programs={complex} />
        </Section>
      )}

      {hardware.length > 0 && (
        <Section aria-labelledby="hardware-title" className="pt-0 md:pt-0">
          <SectionHeading
            id="hardware-title"
            eyebrow="Апаратні методики"
            title="Фізіотерапія"
            description="Доповнюють вправи: зменшують біль і набряк, прискорюють загоєння."
          />
          <ProgramGrid programs={hardware} />
        </Section>
      )}

      <Section tone="sand" aria-labelledby="rehab-path-title">
        <SectionHeading id="rehab-path-title" eyebrow="Як це працює" title="Шлях відновлення" />
        <StepList steps={REHAB_PATH} />
      </Section>

      <CtaBand
        title="Потрібна програма відновлення?"
        text="Запишіться на огляд — лікар оцінить стан і підбере програму реабілітації."
      />
    </>
  )
}
