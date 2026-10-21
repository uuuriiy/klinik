import { cn } from "@/shared/lib/utils"

import type { ArticleSummary } from "../model/types"
import { ArticleCard } from "./article-card"

interface ArticleGridProps {
  articles: ArticleSummary[]
  /** Make the first article a wide lead story. */
  featureFirst?: boolean
}

export function ArticleGrid({ articles, featureFirst = false }: ArticleGridProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => {
        const featured = featureFirst && index === 0
        return (
          <li key={article.slug} className={cn(featured && "md:col-span-2")}>
            <ArticleCard article={article} featured={featured} />
          </li>
        )
      })}
    </ul>
  )
}
