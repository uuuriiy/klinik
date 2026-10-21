import type { Metadata } from "next"

import { BookingRequestSection } from "@/features/booking-request"
import { PageHero } from "@/shared/components/page-hero"

export const metadata: Metadata = {
  title: "Запис на прийом",
  description:
    "Онлайн-заявка на консультацію ортопеда-травматолога. Адміністратор передзвонить і підбере зручний час.",
}

export default function BookingPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Запис на прийом", href: "/booking" }]}
        eyebrow="Онлайн-запис"
        title="Запис на прийом"
        lead="Заповніть коротку форму — адміністратор зателефонує протягом робочого дня, підтвердить дату та підкаже, як підготуватися."
      />
      <BookingRequestSection
        title="Ваша заявка"
        description="Якщо не знаєте, яку послугу чи лікаря обрати, — просто опишіть скарги в коментарі."
      />
    </>
  )
}
