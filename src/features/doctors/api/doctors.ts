import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import type { DoctorDetail, DoctorOption, DoctorSummary } from "../model/types"

const SUMMARY_PROJECTION = `"id": _id, "slug": slug.current, name, role, credentials, badge,
  experienceYears, "focusAreas": coalesce(focusAreas, []),
  "serviceSlugs": coalesce(services[]->slug.current, []),
  "photo": select(defined(photo.asset) => { "url": photo.asset->url, "alt": coalesce(photo.alt, name) })`

const DOCTORS_QUERY = defineQuery(
  `*[_type == "doctor" && defined(slug.current)] | order(order asc, name asc) { ${SUMMARY_PROJECTION} }`,
)

const DOCTOR_QUERY = defineQuery(
  `*[_type == "doctor" && slug.current == $slug][0] {
    ${SUMMARY_PROJECTION}, "bio": coalesce(bio, []), "education": coalesce(education, []),
    "languages": coalesce(languages, []), quote
  }`,
)

export async function getDoctors(): Promise<DoctorSummary[]> {
  "use cache"
  cacheTag("doctor")
  cacheLife("hours")

  return sanityFetch<DoctorSummary[]>(DOCTORS_QUERY)
}

export async function getDoctor(slug: string): Promise<DoctorDetail | null> {
  "use cache"
  cacheTag("doctor")
  cacheLife("hours")

  return sanityFetch<DoctorDetail | null>(DOCTOR_QUERY, { slug })
}

export async function getDoctorsByService(serviceSlug: string): Promise<DoctorSummary[]> {
  const doctors = await getDoctors()
  return doctors.filter((doctor) => doctor.serviceSlugs.includes(serviceSlug))
}

/** Options for the booking form's "Лікар" select. */
export async function getDoctorOptions(): Promise<DoctorOption[]> {
  const doctors = await getDoctors()
  return doctors.map(({ id, name }) => ({ id, name }))
}
