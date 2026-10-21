import { getServices, ServiceCard } from "@/features/services"
import { ArrowLink } from "@/shared/components/arrow-link"
import { SeeAllButton } from "@/shared/components/see-all-button"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"
import { cn } from "@/shared/lib/utils"

/** Bento grid: first method is a large tile, the rest fill around it. */
export async function HomeServices() {
  const services = await getServices()

  return (
    <Section aria-labelledby="home-services-title">
      <SectionHeading
        id="home-services-title"
        eyebrow="Послуги"
        title="Від консультації до операції"
        description="Сучасні малоінвазивні методи — і завжди спершу найм'якший шлях, що дасть результат."
        action={<ArrowLink href="/services">Усі послуги</ArrowLink>}
      />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {services.map((service, index) => (
          <li
            key={service.slug}
            className={cn("grid", index === 0 && "md:col-span-2 lg:row-span-2")}
          >
            <ServiceCard service={service} featured={index === 0} />
          </li>
        ))}
      </ul>
      <SeeAllButton href="/services">Переглянути всі послуги</SeeAllButton>
    </Section>
  )
}
