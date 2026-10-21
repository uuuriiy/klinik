import { BookButton } from "@/shared/components/book-button"
import { CallButton } from "@/shared/components/call-button"
import { FaqList } from "@/shared/components/faq-list"
import { FeatureGrid } from "@/shared/components/feature-grid"
import { PageHero } from "@/shared/components/page-hero"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"
import { siteConfig } from "@/shared/config/site"

import { regionHref } from "../lib/routes"
import type { RegionDetail } from "../model/types"
import { ProcedureGroupList } from "./procedure-group-list"
import { SymptomList } from "./symptom-list"

interface RegionArticleProps {
  region: RegionDetail
}

const bookHref = `#${siteConfig.booking.sectionId}`

/** Body-region page: symptoms → conditions → treatment options. */
export function RegionArticle({ region }: RegionArticleProps) {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Послуги", href: "/services" },
          { label: region.title, href: regionHref(region.slug) },
        ]}
        eyebrow="Ділянка тіла"
        title={region.title}
        lead={region.lead}
        actions={
          <>
            <BookButton href={bookHref} />
            <CallButton />
          </>
        }
        aside={region.symptoms.length > 0 && <SymptomList symptoms={region.symptoms} />}
      />

      {region.conditions.length > 0 && (
        <Section aria-labelledby="conditions-title">
          <SectionHeading
            id="conditions-title"
            eyebrow="Захворювання й травми"
            title="З чим звертаються"
          />
          <FeatureGrid items={region.conditions} />
        </Section>
      )}

      {region.procedureGroups.length > 0 && (
        <Section tone="sand" aria-labelledby="procedures-title">
          <SectionHeading
            id="procedures-title"
            eyebrow="Лікування"
            title="Як ми можемо допомогти"
            description="Від консервативного лікування до операції — обираємо найменш інвазивний шлях, що дасть результат."
          />
          <ProcedureGroupList groups={region.procedureGroups} />
        </Section>
      )}

      {region.faq.length > 0 && (
        <Section aria-labelledby="faq-title">
          <SectionHeading id="faq-title" eyebrow="Питання" title="Часті запитання" />
          <FaqList items={region.faq} />
        </Section>
      )}
    </>
  )
}
