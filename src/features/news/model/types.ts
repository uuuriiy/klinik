import type { PortableTextBlock } from "next-sanity"

export const ARTICLE_CATEGORIES = {
  patients: "Пацієнтам",
  education: "Навчання",
  events: "Події",
} as const

export type ArticleCategory = keyof typeof ARTICLE_CATEGORIES

export interface ArticleSummary {
  id: string
  slug: string
  title: string
  excerpt: string
  category: ArticleCategory
  /** ISO date, e.g. "2026-09-18". */
  publishedAt: string
  readingMinutes: number
}

export interface ArticleDetail extends ArticleSummary {
  body: PortableTextBlock[]
}
