import { ArrowLink } from "@/shared/components/arrow-link"
import { SeeAllButton } from "@/shared/components/see-all-button"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

import { getArticles } from "../api/articles"
import { ArticleGrid } from "./article-grid"

/** Home-page teaser: the three newest articles. */
export async function LatestArticles() {
  const articles = (await getArticles()).slice(0, 3)
  if (articles.length === 0) return null

  return (
    <Section aria-labelledby="latest-news-title">
      <SectionHeading
        id="latest-news-title"
        eyebrow="Новини"
        title="Корисне для пацієнтів"
        action={<ArrowLink href="/news">Усі статті</ArrowLink>}
      />
      <ArticleGrid articles={articles} />
      <SeeAllButton href="/news">Усі статті</SeeAllButton>
    </Section>
  )
}
