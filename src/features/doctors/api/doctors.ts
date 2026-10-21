import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import { SAMPLE_DOCTORS } from "../model/sample-doctors"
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

function toSummary(doctor: DoctorDetail): DoctorSummary {
  const {
    id,
    slug,
    name,
    role,
    credentials,
    badge,
    experienceYears,
    focusAreas,
    serviceSlugs,
    photo,
  } = doctor
  return {
    id,
    slug,
    name,
    role,
    credentials,
    badge,
    experienceYears,
    focusAreas,
    serviceSlugs,
    photo,
  }
}

export async function getDoctors(): Promise<DoctorSummary[]> {
  "use cache"
  cacheTag("doctor")
  cacheLife("hours")

  return sanityFetch(DOCTORS_QUERY, SAMPLE_DOCTORS.map(toSummary))
}

export async function getDoctor(slug: string): Promise<DoctorDetail | null> {
  "use cache"
  cacheTag("doctor")
  cacheLife("hours")

  const fallback = SAMPLE_DOCTORS.find((doctor) => doctor.slug === slug) ?? null
  return sanityFetch(DOCTOR_QUERY, fallback, { slug })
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
