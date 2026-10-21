import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"
import { StepList } from "@/shared/components/step-list"

import { PATIENT_PATH } from "../model/home-content"

export function HomePatientPath() {
  return (
    <Section tone="sand" aria-labelledby="patient-path-title">
      <SectionHeading
        id="patient-path-title"
        eyebrow="Як це працює"
        title="Чотири кроки до здорових суглобів"
      />
      <StepList steps={PATIENT_PATH} />
    </Section>
  )
}
