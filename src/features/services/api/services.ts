import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import { SAMPLE_SERVICES } from "../model/sample-services"
import { toServiceSummary } from "../model/to-summary"
import type { ServiceDetail, ServiceOption, ServiceSummary } from "../model/types"

const SUMMARY_PROJECTION = `"id": _id, "slug": slug.current, title, summary,
  "highlight": coalesce(highlight, ""), icon`

const SERVICES_QUERY = defineQuery(
  `*[_type == "service" && defined(slug.current)] | order(order asc, title asc) { ${SUMMARY_PROJECTION} }`,
)

const SERVICE_QUERY = defineQuery(
  `*[_type == "service" && slug.current == $slug][0] {
    ${SUMMARY_PROJECTION}, lead, facts, benefits, steps, indications, preparation, faq,
    directions[] { title, text, procedures, "regionSlug": region->slug.current }
  }`,
)

export async function getServices(): Promise<ServiceSummary[]> {
  "use cache"
  cacheTag("service")
  cacheLife("hours")

  return sanityFetch(SERVICES_QUERY, SAMPLE_SERVICES.map(toServiceSummary))
}

export async function getService(slug: string): Promise<ServiceDetail | null> {
  "use cache"
  cacheTag("service")
  cacheLife("hours")

  const fallback = SAMPLE_SERVICES.find((service) => service.slug === slug) ?? null
  return sanityFetch(SERVICE_QUERY, fallback, { slug })
}

/** Options for the booking form's "Послуга" select. */
export async function getServiceOptions(): Promise<ServiceOption[]> {
  const services = await getServices()
  return services.map(({ id, title }) => ({ id, title }))
}
