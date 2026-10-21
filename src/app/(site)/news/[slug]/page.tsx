import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArticleView, getArticle, getArticles } from "@/features/news"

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
