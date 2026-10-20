import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import { FALLBACK_SERVICE_OPTIONS } from "../model/fallback-services"
import type { ServiceOption } from "../model/types"

const SERVICE_OPTIONS_QUERY = defineQuery(
  `*[_type == "service"] | order(order asc, title asc) { "id": _id, title }`,
)

export async function getServiceOptions(): Promise<ServiceOption[]> {
  "use cache"
  cacheTag("service")
  cacheLife("hours")

  return sanityFetch<ServiceOption[]>(SERVICE_OPTIONS_QUERY, FALLBACK_SERVICE_OPTIONS)
}
