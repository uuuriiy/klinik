import type { Metadata } from "next"

import { ServicesHub } from "@/features/services"

export const metadata: Metadata = {
  title: "Послуги та операції",
  description:
    "Консультації ортопеда, артроскопія, ендопротезування, лікування переломів, PRP-терапія.",
}

export default function ServicesPage() {
  return <ServicesHub />
}
