import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticleView, getArticle, getArticles } from "@/features/news"

// The whole page (and the 404 for an unknown slug) depends on the slug, so there is no shared
// App Shell to prefetch. Every slug is prerendered, so a blocking navigation is still fast.
export const instant = false

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const article = await getArticle((await params).slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { type: "article", publishedTime: article.publishedAt },
  }
}

export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const article = await getArticle((await params).slug)
  if (!article) notFound()

  return <ArticleView article={article} />
}
