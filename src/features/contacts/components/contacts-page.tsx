import { BookButton } from "@/shared/components/book-button"
import { CallButton } from "@/shared/components/call-button"
import { JsonLd } from "@/shared/components/json-ld"
import { PageHero } from "@/shared/components/page-hero"
import { PlaceholderImage } from "@/shared/components/placeholder-image"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"
import { StepList } from "@/shared/components/step-list"
import { siteConfig } from "@/shared/config/site"

import { ContactDetails } from "./contact-details"
import { LocationMap } from "./location-map"

const ROUTE_STEPS = [
  { title: "Головний вхід", text: "Заходьте на територію лікарні через центральну прохідну." },
  {
    title: "Хірургічний корпус",
    text: "Будівля праворуч від входу, позначена вказівником «Ортопедія».",
  },
  { title: "3 поверх", text: "Ліфтом або сходами — рецепція центру навпроти ліфта." },
]

/** /contacts */
export function ContactsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Контакти", href: "/contacts" }]}
        eyebrow="Контакти"
        title="Як нас знайти"
        lead="Запишіться онлайн, зателефонуйте або напишіть у месенджер — адміністратор відповість у робочий час."
        actions={
          <>
            <BookButton href={`#${siteConfig.booking.sectionId}`} />
            <CallButton />
          </>
        }
      />
      <Section aria-label="Контактна інформація">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ContactDetails />
          <LocationMap />
        </div>
      </Section>
      <Section tone="sand" aria-labelledby="route-title">
        <SectionHeading
          id="route-title"
          eyebrow="Маршрут"
          title="Від входу до рецепції"
          description="Центр розташований на території лікарні — ось як дійти без пошуків."
        />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <StepList steps={ROUTE_STEPS} />
          <PlaceholderImage label="Відео: маршрут від входу до центру" className="min-h-64" />
        </div>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: siteConfig.legalName,
          telephone: siteConfig.phone.href.replace("tel:", ""),
          email: siteConfig.email ?? undefined,
          sameAs: siteConfig.socialProfiles,
          url: siteConfig.url,
          medicalSpecialty: "Orthopedic",
          address: {
            "@type": "PostalAddress",
            streetAddress: siteConfig.address.street,
            addressLocality: siteConfig.address.city,
            postalCode: siteConfig.address.postalCode ?? undefined,
            addressCountry: "UA",
          },
          openingHoursSpecification: siteConfig.workingHours
            .filter((entry) => entry.opens !== null)
            .map((entry) => ({
              "@type": "OpeningHoursSpecification",
              dayOfWeek: entry.schemaDays,
              opens: entry.opens,
              closes: entry.closes,
            })),
        }}
      />
    </>
  )
}
