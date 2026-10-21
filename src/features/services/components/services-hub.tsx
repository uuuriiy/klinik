import { CtaBand } from "@/shared/components/cta-band"
import { PageHero } from "@/shared/components/page-hero"
import { Section } from "@/shared/components/section"
import { SectionHeading } from "@/shared/components/section-heading"
import { StepList } from "@/shared/components/step-list"

import { getRegions } from "../api/regions"
import { getServices } from "../api/services"
import { BodyMap } from "./body-map"
import { RegionChips } from "./region-chips"
import { ServiceCard } from "./service-card"

const TREATMENT_PATH = [
  { title: "Консультація", text: "Огляд ортопеда, УЗД, рентген — діагноз на першому візиті." },
  {
    title: "Амбулаторне лікування",
    text: "Ін'єкції, PRP, іммобілізація — у день звернення, без госпіталізації.",
  },
  {
    title: "Операція та відновлення",
    text: "Малоінвазивна хірургія й реабілітація під наглядом тієї ж команди.",
  },
]

/** /services — browse by method or by body region. */
export async function ServicesHub() {
  const [services, regions] = await Promise.all([getServices(), getRegions()])

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Послуги", href: "/services" }]}
        eyebrow="Послуги та операції"
        title="Лікування опорно-рухового апарату"
        lead="Від першої консультації до повного відновлення. Оберіть метод лікування або ділянку, що турбує."
      >
        <div className="grid gap-3">
          <p className="font-medium">Що вас турбує?</p>
          <RegionChips regions={regions} />
        </div>
      </PageHero>

      <Section aria-labelledby="methods-title">
        <SectionHeading
          id="methods-title"
          eyebrow="За методом"
          title="Методи лікування"
          description="Кожен метод — окрема сторінка з показаннями, етапами й підготовкою."
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug} className="grid">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand" id="regions" aria-labelledby="regions-title">
        <SectionHeading
          id="regions-title"
          eyebrow="За ділянкою тіла"
          title="Де болить?"
          description="Оберіть ділянку — покажемо захворювання, з якими працюємо, і варіанти лікування."
        />
        <BodyMap regions={regions} />
      </Section>

      <Section aria-labelledby="path-title">
        <SectionHeading id="path-title" eyebrow="Шлях пацієнта" title="Як відбувається лікування" />
        <StepList steps={TREATMENT_PATH} />
      </Section>

      <CtaBand />
    </>
  )
}
