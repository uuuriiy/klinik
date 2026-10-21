import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BookingRequestSection } from "@/features/booking-request"
import { DoctorsSection } from "@/features/doctors"
import { getService, getServices, ServiceArticle } from "@/features/services"

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = await getService((await params).slug)
  if (!service) return {}
  return { title: service.title, description: service.summary }
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = await getService((await params).slug)
  if (!service) notFound()

  return (
    <>
      <ServiceArticle service={service} />
      <DoctorsSection serviceSlug={service.slug} title="Лікарі, які виконують цей метод" />
      <BookingRequestSection
        title={`Запис: ${service.title.toLowerCase()}`}
        defaultServiceId={service.id}
      />
    </>
  )
}
