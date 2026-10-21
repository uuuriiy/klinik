import type { Metadata } from "next"

import { TeamPage } from "@/features/doctors"

export const metadata: Metadata = {
  title: "Команда",
  description: "Ортопеди-травматологи, артроскопічні хірурги та реабілітологи центру.",
}

export default function TeamRoute() {
  return <TeamPage />
}
