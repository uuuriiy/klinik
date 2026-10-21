import type { Metadata } from "next"

import { NewsHub } from "@/features/news"

export const metadata: Metadata = {
  title: "Новини та статті",
  description: "Корисні статті для пацієнтів, новини та події центру.",
}

export default function NewsPage() {
  return <NewsHub />
}
