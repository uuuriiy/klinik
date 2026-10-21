import { getPrograms, ProgramGrid } from "@/features/rehabilitation"
import { ArrowLink } from "@/shared/components/arrow-link"
import { SeeAllButton } from "@/shared/components/see-all-button"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

export async function HomeRehabilitation() {
  const programs = (await getPrograms()).filter((program) => program.kind === "program").slice(0, 3)
  if (programs.length === 0) return null

  return (
    <Section aria-labelledby="home-rehab-title">
      <SectionHeading
        id="home-rehab-title"
        eyebrow="Реабілітація"
        title="Відновлення — частина лікування"
        description="Програму складаємо разом із хірургом і починаємо ще в стаціонарі."
        action={<ArrowLink href="/rehabilitation">Усі програми</ArrowLink>}
      />
      <ProgramGrid programs={programs} />
      <SeeAllButton href="/rehabilitation">Усі програми реабілітації</SeeAllButton>
    </Section>
  )
}
