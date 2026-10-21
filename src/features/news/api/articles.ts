import { cacheLife, cacheTag } from "next/cache"
import { defineQuery } from "next-sanity"

import { sanityFetch } from "@/shared/cms/client"

import { SAMPLE_ARTICLES } from "../model/sample-articles"
import type { ArticleDetail, ArticleSummary } from "../model/types"

const SUMMARY_PROJECTION = `"id": _id, "slug": slug.current, title, excerpt, category, publishedAt,
  "readingMinutes": round(length(pt::text(body)) / 1200) + 1`

const ARTICLES_QUERY = defineQuery(
  `*[_type == "article" && defined(slug.current)] | order(publishedAt desc) { ${SUMMARY_PROJECTION} }`,
)

const ARTICLE_QUERY = defineQuery(
  `*[_type == "article" && slug.current == $slug][0] { ${SUMMARY_PROJECTION}, body }`,
)

export async function getArticles(): Promise<ArticleSummary[]> {
  "use cache"
  cacheTag("article")
  cacheLife("hours")

  return sanityFetch(
    ARTICLES_QUERY,
    SAMPLE_ARTICLES.map(({ id, slug, title, excerpt, category, publishedAt, readingMinutes }) => ({
      id,
      slug,
      title,
      excerpt,
      category,
      publishedAt,
      readingMinutes,
    })),
  )
}

export async function getArticle(slug: string): Promise<ArticleDetail | null> {
  "use cache"
  cacheTag("article")
  cacheLife("hours")

  const fallback = SAMPLE_ARTICLES.find((article) => article.slug === slug) ?? null
  return sanityFetch(ARTICLE_QUERY, fallback, { slug })
}
