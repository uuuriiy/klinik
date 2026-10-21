import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BookingRequestSection } from "@/features/booking-request"
import { getRegion, getRegions, RegionArticle } from "@/features/services"

export async function generateStaticParams() {
  const regions = await getRegions()
  return regions.map((region) => ({ slug: region.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/regions/[slug]">): Promise<Metadata> {
  const region = await getRegion((await params).slug)
  if (!region) return {}
  return { title: `${region.title}: лікування`, description: region.summary }
}

export default async function RegionPage({ params }: PageProps<"/regions/[slug]">) {
  const region = await getRegion((await params).slug)
  if (!region) notFound()

  return (
    <>
      <RegionArticle region={region} />
      <BookingRequestSection description="Опишіть скарги в коментарі — підберемо лікаря, який спеціалізується саме на цій ділянці." />
    </>
  )
}
