import type { Metadata } from "next"

import { BookingRequestSection } from "@/features/booking-request"
import { ContactsPage } from "@/features/contacts"

export const metadata: Metadata = {
  title: "Контакти",
  description: "Адреса, телефон, графік роботи та маршрут до центру.",
}

export default function ContactsRoute() {
  return (
    <>
      <ContactsPage />
      <BookingRequestSection />
    </>
  )
}
