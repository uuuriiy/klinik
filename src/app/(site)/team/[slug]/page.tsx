import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BookingRequestSection } from "@/features/booking-request"
import { DoctorProfile, getDoctor, getDoctors } from "@/features/doctors"
import { getServices, serviceHref } from "@/features/services"

export async function generateStaticParams() {
  const doctors = await getDoctors()
  return doctors.map((doctor) => ({ slug: doctor.slug }))
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const doctor = await getDoctor((await params).slug)
  if (!doctor) return {}
  return { title: doctor.name, description: `${doctor.role}. ${doctor.focusAreas.join(", ")}.` }
}

export default async function DoctorPage({ params }: PageProps<"/team/[slug]">) {
  const doctor = await getDoctor((await params).slug)
  if (!doctor) notFound()

  const services = (await getServices())
    .filter((service) => doctor.serviceSlugs.includes(service.slug))
    .map((service) => ({ label: service.title, href: serviceHref(service.slug) }))

  return (
    <>
      <DoctorProfile doctor={doctor} services={services} />
      <BookingRequestSection title={`Запис до лікаря`} defaultDoctorId={doctor.id} />
    </>
  )
}
