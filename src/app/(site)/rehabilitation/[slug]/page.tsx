import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getProgram, getPrograms, ProgramArticle } from "@/features/rehabilitation"
import { CtaBand } from "@/shared/components/cta-band"

// The whole page (and the 404 for an unknown slug) depends on the slug, so there is no shared
// App Shell to prefetch. Every slug is prerendered, so a blocking navigation is still fast.
export const instant = false

export async function generateStaticParams() {
  const programs = await getPrograms()
  return programs.map((program) => ({ slug: program.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/rehabilitation/[slug]">): Promise<Metadata> {
  const program = await getProgram((await params).slug)
  if (!program) return {}
  return { title: program.title, description: program.summary }
}

export default async function ProgramPage({ params }: PageProps<"/rehabilitation/[slug]">) {
  const program = await getProgram((await params).slug)
  if (!program) notFound()

  return (
    <>
      <ProgramArticle program={program} />
      <CtaBand
        title="Почніть відновлення"
        text="Запишіться на огляд — лікар оцінить стан і визначить, чи підходить вам ця програма."
      />
    </>
  )
}
