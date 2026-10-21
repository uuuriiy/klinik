import { BodyMap, getRegions } from "@/features/services"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

export async function HomeBodyMap() {
  const regions = await getRegions()

  return (
    <Section tone="sand" aria-labelledby="home-map-title">
      <SectionHeading
        id="home-map-title"
        eyebrow="Лікування за напрямами"
        title="Де болить?"
        description="Оберіть ділянку тіла — розкажемо, з чим працюємо і як можемо допомогти."
      />
      <BodyMap regions={regions} />
    </Section>
  )
}
