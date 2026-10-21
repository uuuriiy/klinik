import { PageHero } from "@/shared/components/page-hero"
import { Section } from "@/shared/components/section"

import { getArticles } from "../api/articles"
import { categoryHref } from "../lib/routes"
import { ARTICLE_CATEGORIES, type ArticleCategory } from "../model/types"
import { ArticleGrid } from "./article-grid"
import { CategoryFilter } from "./category-filter"

interface NewsHubProps {
  category?: ArticleCategory
}

/** /news and /news/category/[category] */
export async function NewsHub({ category }: NewsHubProps) {
  const articles = await getArticles()
  const visible = category ? articles.filter((article) => article.category === category) : articles

  const breadcrumbs = [{ label: "Новини", href: "/news" }]
  if (category)
    breadcrumbs.push({ label: ARTICLE_CATEGORIES[category], href: categoryHref(category) })

  return (
    <>
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Новини та статті"
        title={category ? ARTICLE_CATEGORIES[category] : "Новини й корисне для пацієнтів"}
        lead="Пояснюємо діагнози простими словами, розповідаємо про події центру та навчання лікарів."
      >
        <CategoryFilter active={category} />
      </PageHero>
      <Section aria-label="Статті">
        {visible.length > 0 ? (
          <ArticleGrid articles={visible} featureFirst={!category} />
        ) : (
          <p className="text-lg text-muted-foreground">У цій категорії поки немає публікацій.</p>
        )}
      </Section>
    </>
  )
}
