import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import type { RegionDetail, RegionSummary } from "../model/types"

const SUMMARY_PROJECTION = `"id": _id, "slug": slug.current, title, shortTitle, summary`

const REGIONS_QUERY = defineQuery(
  `*[_type == "region" && defined(slug.current)] | order(order asc, title asc) { ${SUMMARY_PROJECTION} }`,
)

const REGION_QUERY = defineQuery(
  `*[_type == "region" && slug.current == $slug][0] {
    ${SUMMARY_PROJECTION}, lead,
    "symptoms": coalesce(symptoms, []),
    "conditions": coalesce(conditions, []),
    "faq": coalesce(faq, []),
    "procedureGroups": coalesce(procedureGroups[] {
      title, text, "procedures": coalesce(procedures, []), "serviceSlug": service->slug.current
    }, [])
  }`,
)

export async function getRegions(): Promise<RegionSummary[]> {
  "use cache"
  cacheTag("region")
  cacheLife("hours")

  return sanityFetch<RegionSummary[]>(REGIONS_QUERY)
}

export async function getRegion(slug: string): Promise<RegionDetail | null> {
  "use cache"
  cacheTag("region")
  cacheLife("hours")

  return sanityFetch<RegionDetail | null>(REGION_QUERY, { slug })
}
