import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import { SAMPLE_PROGRAMS } from "../model/sample-programs"
import type { ProgramDetail, ProgramSummary } from "../model/types"

const SUMMARY_PROJECTION = `"id": _id, "slug": slug.current, title, kind, summary`

const PROGRAMS_QUERY = defineQuery(
  `*[_type == "rehabProgram" && defined(slug.current)] | order(order asc, title asc) { ${SUMMARY_PROJECTION} }`,
)

const PROGRAM_QUERY = defineQuery(
  `*[_type == "rehabProgram" && slug.current == $slug][0] {
    ${SUMMARY_PROJECTION}, lead, "course": coalesce(course, []), "forWhom": coalesce(forWhom, []),
    "includes": coalesce(includes, []), "contraindications": coalesce(contraindications, []),
    "faq": coalesce(faq, [])
  }`,
)

export async function getPrograms(): Promise<ProgramSummary[]> {
  "use cache"
  cacheTag("rehabProgram")
  cacheLife("hours")

  return sanityFetch(
    PROGRAMS_QUERY,
    SAMPLE_PROGRAMS.map(({ id, slug, title, kind, summary }) => ({
      id,
      slug,
      title,
      kind,
      summary,
    })),
  )
}

export async function getProgram(slug: string): Promise<ProgramDetail | null> {
  "use cache"
  cacheTag("rehabProgram")
  cacheLife("hours")

  const fallback = SAMPLE_PROGRAMS.find((program) => program.slug === slug) ?? null
  return sanityFetch(PROGRAM_QUERY, fallback, { slug })
}
