import { BookButton } from "@/shared/components/book-button"
import { CallButton } from "@/shared/components/call-button"
import { ChecklistGroups } from "@/shared/components/checklist-groups"
import { FactList } from "@/shared/components/fact-list"
import { FaqList } from "@/shared/components/faq-list"
import { FeatureGrid } from "@/shared/components/feature-grid"
import { PageHero } from "@/shared/components/page-hero"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"
import { StepList } from "@/shared/components/step-list"
import { siteConfig } from "@/shared/config/site"

import { serviceHref } from "../lib/routes"
import type { ServiceDetail } from "../model/types"
import { DirectionList } from "./direction-list"

interface ServiceArticleProps {
  service: ServiceDetail
}

const bookHref = `#${siteConfig.booking.sectionId}`

/** Method page: educate first (what, where, how, who, preparation), convert second. */
export function ServiceArticle({ service }: ServiceArticleProps) {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Послуги", href: "/services" },
          { label: service.title, href: serviceHref(service.slug) },
        ]}
        eyebrow="Метод лікування"
        title={service.title}
        lead={service.lead}
        actions={
          <>
            <BookButton href={bookHref} />
            <CallButton />
          </>
        }
        aside={service.facts.length > 0 && <FactList facts={service.facts} />}
      />

      {service.benefits.length > 0 && (
        <Section aria-labelledby="benefits-title">
          <SectionHeading id="benefits-title" eyebrow="Переваги" title="Чому цей метод" />
          <FeatureGrid items={service.benefits} />
        </Section>
      )}

      {service.directions.length > 0 && (
        <Section aria-labelledby="directions-title" className="pt-0 md:pt-0">
          <SectionHeading
            id="directions-title"
            eyebrow="Напрями"
            title="Що лікуємо"
            description="Ділянки, на яких застосовуємо метод, і конкретні втручання."
          />
          <DirectionList directions={service.directions} />
        </Section>
      )}

      {service.steps.length > 0 && (
        <Section tone="sand" aria-labelledby="steps-title">
          <SectionHeading id="steps-title" eyebrow="Як це відбувається" title="Етапи лікування" />
          <StepList steps={service.steps} />
        </Section>
      )}

      {service.indications.length > 0 && (
        <Section aria-labelledby="indications-title">
          <SectionHeading
            id="indications-title"
            eyebrow="Показання"
            title="Коли варто звернутися"
          />
          <FeatureGrid items={service.indications} />
        </Section>
      )}

      {service.preparation.length > 0 && (
        <Section tone="sand" aria-labelledby="preparation-title">
          <SectionHeading
            id="preparation-title"
            eyebrow="Підготовка"
            title="Що потрібно зробити заздалегідь"
          />
          <ChecklistGroups groups={service.preparation} />
        </Section>
      )}

      {service.faq.length > 0 && (
        <Section aria-labelledby="faq-title">
          <SectionHeading id="faq-title" eyebrow="Питання" title="Часті запитання" />
          <FaqList items={service.faq} />
        </Section>
      )}
    </>
  )
}
