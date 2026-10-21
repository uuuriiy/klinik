import Link from "next/link"

import { BookButton } from "@/shared/components/book-button"
import { Breadcrumbs } from "@/shared/components/breadcrumbs"
import { CallButton } from "@/shared/components/call-button"
import { Container } from "@/shared/components/container"
import { JsonLd } from "@/shared/components/json-ld"
import { Section } from "@/shared/components/section"
import { siteConfig } from "@/shared/config/site"
import type { LinkItem } from "@/shared/types/content"

import { formatYears } from "../lib/format-experience"
import { doctorHref } from "../lib/routes"
import type { DoctorDetail } from "../model/types"
import { DoctorPortrait } from "./doctor-portrait"
import { EducationTimeline } from "./education-timeline"

interface DoctorProfileProps {
  doctor: DoctorDetail
  /** Methods the doctor performs, resolved by the page. */
  services: LinkItem[]
}

/** Profile: who, what they treat and how to book — all above the fold. */
export function DoctorProfile({ doctor, services }: DoctorProfileProps) {
  const facts = [
    ...(doctor.experienceYears
      ? [{ label: "Досвід", value: formatYears(doctor.experienceYears) }]
      : []),
    ...(doctor.languages.length > 0
      ? [{ label: "Мови консультацій", value: doctor.languages.join(", ") }]
      : []),
  ]

  return (
    <>
      <header className="border-b border-border/70 bg-sand/60">
        <Container className="grid gap-10 py-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:py-16 lg:gap-16">
          <DoctorPortrait
            name={doctor.name}
            badge={doctor.badge}
            photo={doctor.photo}
            sizes="(min-width: 768px) 40vw, 15rem"
            priority
            className="order-last w-full max-w-60 md:order-none md:max-w-none"
          />
          <div className="grid content-center gap-6">
            <Breadcrumbs
              items={[
                { label: "Команда", href: "/team" },
                { label: doctor.name, href: doctorHref(doctor.slug) },
              ]}
            />
            <div className="grid gap-3">
              <p className="font-medium text-primary">{doctor.credentials}</p>
              <h1 className="text-4xl leading-tight font-medium tracking-tight md:text-6xl">
                {doctor.name}
              </h1>
              <p className="text-xl text-muted-foreground">{doctor.role}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {doctor.focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full bg-card px-4 py-1.5 text-sm ring-1 ring-border"
                >
                  {area}
                </li>
              ))}
            </ul>
            {facts.length > 0 && (
              <dl className="grid gap-4 border-y border-border py-5 sm:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid gap-1">
                    <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                    <dd className="font-heading text-xl">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
              <BookButton href={`#${siteConfig.booking.sectionId}`}>
                Записатися до лікаря
              </BookButton>
              <CallButton />
            </div>
          </div>
        </Container>
      </header>

      <Section aria-labelledby="about-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
          <div className="grid content-start gap-6">
            <h2 id="about-title" className="text-3xl font-medium md:text-4xl">
              Про лікаря
            </h2>
            <div className="grid gap-4 text-lg text-foreground/90">
              {doctor.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {!!doctor.quote && (
              <blockquote className="mt-4 border-l-2 border-clay pl-6 font-heading text-2xl leading-snug">
                «{doctor.quote}»
              </blockquote>
            )}
          </div>

          {services.length > 0 && (
            <aside aria-labelledby="doctor-services-title" className="grid content-start gap-4">
              <h2 id="doctor-services-title" className="text-xl font-medium">
                Методи лікування
              </h2>
              <ul className="grid">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="flex items-center justify-between border-t border-border py-4 font-medium hover:text-primary"
                    >
                      {service.label}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </Section>

      {doctor.education.length > 0 && (
        <Section tone="sand" aria-labelledby="education-title">
          <h2 id="education-title" className="mb-10 text-3xl font-medium md:text-4xl">
            Освіта та кваліфікація
          </h2>
          <EducationTimeline entries={doctor.education} />
        </Section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Physician",
          name: doctor.name,
          description: doctor.role,
          medicalSpecialty: "Orthopedic",
          url: new URL(doctorHref(doctor.slug), siteConfig.url).toString(),
          knowsLanguage: doctor.languages,
        }}
      />
    </>
  )
}
