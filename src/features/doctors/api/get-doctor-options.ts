import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import type { DoctorOption } from "../model/types"

const DOCTOR_OPTIONS_QUERY = defineQuery(
  `*[_type == "doctor"] | order(order asc, name asc) { "id": _id, name }`,
)

export async function getDoctorOptions(): Promise<DoctorOption[]> {
  "use cache"
  cacheTag("doctor")
  cacheLife("hours")

  // No fallback doctors: the booking form hides the doctor field when the list is empty.
  return sanityFetch<DoctorOption[]>(DOCTOR_OPTIONS_QUERY, [])
}
