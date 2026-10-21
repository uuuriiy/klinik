import { BookingRequestSection } from "@/features/booking-request"
import { DoctorsSection } from "@/features/doctors"
import {
  HomeBodyMap,
  HomeHero,
  HomePatientPath,
  HomeRehabilitation,
  HomeServices,
  HomeStats,
  HomeWhyUs,
} from "@/features/home"
import { LatestArticles } from "@/features/news"

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServices />
      <HomeStats />
      <HomeWhyUs />
      <HomeBodyMap />
      <DoctorsSection title="Лікарі центру" />
      <HomePatientPath />
      <HomeRehabilitation />
      <LatestArticles />
      <BookingRequestSection />
    </>
  )
}
