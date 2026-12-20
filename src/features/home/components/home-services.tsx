import { getServices, ServiceCard } from "@/features/services"
import { ArrowLink } from "@/shared/components/arrow-link"
import { SeeAllButton } from "@/shared/components/see-all-button"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"

import { splitServices } from "../model/split-services"
import { HomeConsultationCard } from "./home-consultation-card"

/** Bento grid: the consultation is a large booking tile, the other methods fill around it. */
export async function HomeServices() {
  const { consultation, rest } = splitServices(await getServices())

  return (
    <Section aria-labelledby="home-services-title">
      <SectionHeading
        id="home-services-title"
        eyebrow="Послуги"
        title="Від консультації до операції"
        description="Сучасні малоінвазивні методи — і завжди спершу найм'якший шлях, що дасть результат."
        action={<ArrowLink href="/services">Усі послуги</ArrowLink>}
      />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {!!consultation && (
          <li className="grid md:col-span-2 lg:row-span-2">
            <HomeConsultationCard service={consultation} />
          </li>
        )}
        {rest.map((service) => (
          <li key={service.slug} className="grid">
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
      <SeeAllButton href="/services">Переглянути всі послуги</SeeAllButton>
    </Section>
  )
}
