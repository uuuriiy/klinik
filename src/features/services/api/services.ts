import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import type { ServiceDetail, ServiceOption, ServiceSummary } from "../model/types"

const SUMMARY_PROJECTION = `"id": _id, "slug": slug.current, title, summary,
  "highlight": coalesce(highlight, ""), icon`

const SERVICES_QUERY = defineQuery(
  `*[_type == "service" && defined(slug.current)] | order(order asc, title asc) { ${SUMMARY_PROJECTION} }`,
)

const SERVICE_QUERY = defineQuery(
  `*[_type == "service" && slug.current == $slug][0] {
    ${SUMMARY_PROJECTION}, lead,
    "facts": coalesce(facts, []),
    "benefits": coalesce(benefits, []),
    "steps": coalesce(steps, []),
    "indications": coalesce(indications, []),
    "preparation": coalesce(preparation[] { title, "items": coalesce(items, []) }, []),
    "faq": coalesce(faq, []),
    "directions": coalesce(directions[] {
      title, text, "procedures": coalesce(procedures, []), "regionSlug": region->slug.current
    }, [])
  }`,
)

export async function getServices(): Promise<ServiceSummary[]> {
  "use cache"
  cacheTag("service")
  cacheLife("hours")

  return sanityFetch<ServiceSummary[]>(SERVICES_QUERY)
}

export async function getService(slug: string): Promise<ServiceDetail | null> {
  "use cache"
  cacheTag("service")
  cacheLife("hours")

  return sanityFetch<ServiceDetail | null>(SERVICE_QUERY, { slug })
}

/** Options for the booking form's "Послуга" select. */
export async function getServiceOptions(): Promise<ServiceOption[]> {
  const services = await getServices()
  return services.map(({ id, title }) => ({ id, title }))
}
