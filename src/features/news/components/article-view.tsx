import Link from "next/link"

import { ArrowLink } from "@/shared/components/arrow-link"
import { Breadcrumbs } from "@/shared/components/breadcrumbs"
import { Container } from "@/shared/components/container"
import { CtaBand } from "@/shared/components/cta-band"
import { JsonLd } from "@/shared/components/json-ld"
import { Section } from "@/shared/components/section"
import { siteConfig } from "@/shared/config/site"

import { formatDate } from "../lib/format-date"
import { articleHref, categoryHref } from "../lib/routes"
import { ARTICLE_CATEGORIES, type ArticleDetail } from "../model/types"
import { ArticleBody } from "./article-body"

interface ArticleViewProps {
  article: ArticleDetail
}

export function ArticleView({ article }: ArticleViewProps) {
  return (
    <>
      <article>
        <header className="border-b border-border/70 bg-sand/60">
          <Container className="grid max-w-4xl gap-6 py-10 md:py-16">
            <Breadcrumbs
              items={[
                { label: "Новини", href: "/news" },
                { label: article.title, href: articleHref(article.slug) },
              ]}
            />
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
              <Link
                href={categoryHref(article.category)}
                className="font-medium text-primary hover:underline"
              >
                {ARTICLE_CATEGORIES[article.category]}
              </Link>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              <span>{article.readingMinutes} хв читання</span>
            </p>
            <h1 className="text-4xl leading-tight font-medium tracking-tight md:text-6xl">
              {article.title}
            </h1>
            <p className="text-xl text-muted-foreground">{article.excerpt}</p>
          </Container>
        </header>
        <Section>
          <div className="mx-auto max-w-4xl">
            <ArticleBody body={article.body} />
            <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
              Матеріал має інформаційний характер і не замінює консультацію лікаря.
            </p>
            <ArrowLink href="/news" className="mt-6">
              Усі новини
            </ArrowLink>
          </div>
        </Section>
      </article>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          inLanguage: "uk",
          publisher: { "@type": "MedicalClinic", name: siteConfig.name },
          mainEntityOfPage: new URL(articleHref(article.slug), siteConfig.url).toString(),
        }}
      />
    </>
  )
}
