import type { Metadata } from "next"

import { RehabilitationHub } from "@/features/rehabilitation"

export const metadata: Metadata = {
  title: "Реабілітація",
  description:
    "Післяопераційна реабілітація, функціональні тренування, мануальна терапія та фізіотерапія.",
}

export default function RehabilitationPage() {
  return <RehabilitationHub />
}
