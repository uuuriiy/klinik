import { FeatureGrid } from "@/shared/components/feature-grid"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

import { WHY_US } from "../model/home-content"

export function HomeWhyUs() {
  return (
    <Section aria-labelledby="why-us-title">
      <SectionHeading id="why-us-title" eyebrow="Чому ми" title="Лікування, яке ви розумієте" />
      <FeatureGrid items={WHY_US} />
    </Section>
  )
}
