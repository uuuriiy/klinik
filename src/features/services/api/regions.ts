import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import { SAMPLE_REGIONS } from "../model/sample-regions"
import { toRegionSummary } from "../model/to-summary"
import type { RegionDetail, RegionSummary } from "../model/types"

const SUMMARY_PROJECTION = `"id": _id, "slug": slug.current, title, shortTitle, summary`

const REGIONS_QUERY = defineQuery(
  `*[_type == "region" && defined(slug.current)] | order(order asc, title asc) { ${SUMMARY_PROJECTION} }`,
)

const REGION_QUERY = defineQuery(
  `*[_type == "region" && slug.current == $slug][0] {
    ${SUMMARY_PROJECTION}, lead, symptoms, conditions, faq,
    procedureGroups[] { title, text, procedures, "serviceSlug": service->slug.current }
  }`,
)

export async function getRegions(): Promise<RegionSummary[]> {
  "use cache"
  cacheTag("region")
  cacheLife("hours")

  return sanityFetch(REGIONS_QUERY, SAMPLE_REGIONS.map(toRegionSummary))
}

export async function getRegion(slug: string): Promise<RegionDetail | null> {
  "use cache"
  cacheTag("region")
  cacheLife("hours")

  const fallback = SAMPLE_REGIONS.find((region) => region.slug === slug) ?? null
  return sanityFetch(REGION_QUERY, fallback, { slug })
}
