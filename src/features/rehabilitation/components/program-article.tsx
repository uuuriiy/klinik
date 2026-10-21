import { CheckIcon } from "lucide-react"

import { BookButton } from "@/shared/components/book-button"
import { CallButton } from "@/shared/components/call-button"
import { FactList } from "@/shared/components/fact-list"
import { FaqList } from "@/shared/components/faq-list"
import { FeatureGrid } from "@/shared/components/feature-grid"
import { PageHero } from "@/shared/components/page-hero"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

import { programHref } from "../lib/routes"
import type { ProgramDetail } from "../model/types"

interface ProgramArticleProps {
  program: ProgramDetail
}

export function ProgramArticle({ program }: ProgramArticleProps) {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Реабілітація", href: "/rehabilitation" },
          { label: program.title, href: programHref(program.slug) },
        ]}
        eyebrow={program.kind === "program" ? "Програма реабілітації" : "Апаратна методика"}
        title={program.title}
        lead={program.lead}
        actions={
          <>
            <BookButton />
            <CallButton />
          </>
        }
        aside={program.course.length > 0 && <FactList facts={program.course} />}
      />

      <Section aria-labelledby="for-whom-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {program.forWhom.length > 0 && (
            <div className="grid content-start gap-6">
              <h2 id="for-whom-title" className="text-3xl font-medium md:text-4xl">
                Кому підходить
              </h2>
              <ul className="grid gap-3 text-lg">
                {program.forWhom.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {program.contraindications.length > 0 && (
            <div className="grid content-start gap-4 rounded-3xl bg-sand p-6 md:p-8">
              <h2 className="text-xl font-medium">Протипоказання</h2>
              <ul className="grid list-disc gap-2 pl-5 text-muted-foreground">
                {program.contraindications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground">
                Остаточне рішення приймає лікар після огляду.
              </p>
            </div>
          )}
        </div>
      </Section>

      {program.includes.length > 0 && (
        <Section tone="sand" aria-labelledby="includes-title">
          <SectionHeading id="includes-title" eyebrow="Програма" title="Що входить" />
          <FeatureGrid items={program.includes} />
        </Section>
      )}

      {program.faq.length > 0 && (
        <Section aria-labelledby="faq-title">
          <SectionHeading id="faq-title" eyebrow="Питання" title="Часті запитання" />
          <FaqList items={program.faq} />
        </Section>
      )}
    </>
  )
}
