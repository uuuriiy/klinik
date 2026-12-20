import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ARTICLE_CATEGORIES, type ArticleCategory, NewsHub } from "@/features/news"

const isCategory = (value: string): value is ArticleCategory => value in ARTICLE_CATEGORIES

// The whole page (and the 404 for an unknown slug) depends on the slug, so there is no shared
// App Shell to prefetch. Every slug is prerendered, so a blocking navigation is still fast.
export const instant = false

export function generateStaticParams() {
  return Object.keys(ARTICLE_CATEGORIES).map((category) => ({ category }))
}

export async function generateMetadata({
  params,
}: PageProps<"/news/category/[category]">): Promise<Metadata> {
  const { category } = await params
  if (!isCategory(category)) return {}
  return { title: `${ARTICLE_CATEGORIES[category]} — новини` }
}

export default async function NewsCategoryPage({ params }: PageProps<"/news/category/[category]">) {
  const { category } = await params
  if (!isCategory(category)) notFound()

  return <NewsHub category={category} />
}
