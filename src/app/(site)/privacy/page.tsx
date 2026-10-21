import type { Metadata } from "next"

import { PrivacyPolicy } from "@/features/legal"

export const metadata: Metadata = {
  title: "Політика конфіденційності",
  robots: { index: false },
}

export default function PrivacyPage() {
  return <PrivacyPolicy />
}
