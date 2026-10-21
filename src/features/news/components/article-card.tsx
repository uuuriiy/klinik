import Link from "next/link"

import { cn } from "@/shared/lib/utils"

import { formatDate } from "../lib/format-date"
import { articleHref } from "../lib/routes"
import { ARTICLE_CATEGORIES, type ArticleSummary } from "../model/types"

interface ArticleCardProps {
  article: ArticleSummary
  /** Lead story: bigger title, spans two columns on desktop. */
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  return (
    <Link
      href={articleHref(article.slug)}
      className={cn(
        "group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40 md:p-8",
        featured && "bg-sand md:min-h-80",
      )}
    >
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span className="font-medium text-primary">{ARTICLE_CATEGORIES[article.category]}</span>
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </p>
      <h3
        className={cn(
          "text-xl leading-snug font-medium group-hover:text-primary",
          featured && "text-3xl md:text-4xl",
        )}
      >
        {article.title}
      </h3>
      <p className="text-muted-foreground">{article.excerpt}</p>
      <p className="mt-auto text-sm text-muted-foreground">{article.readingMinutes} хв читання</p>
    </Link>
  )
}
