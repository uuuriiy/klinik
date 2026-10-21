// Turns the sample content (src/features/*/model/sample-*.ts) into Sanity documents
// matching the schemas in src/features/*/cms. Relative imports on purpose: this runs
// through `sanity exec`, which doesn't know the tsconfig path aliases.
import { SAMPLE_DOCTORS } from "./content/sample-doctors"
import { SAMPLE_ARTICLES } from "./content/sample-articles"
import { SAMPLE_PROGRAMS } from "./content/sample-programs"
import { SAMPLE_REGIONS } from "./content/sample-regions"
import { SAMPLE_SERVICES } from "./content/sample-services"

export interface SeedDocument {
  _id: string
  _type: string
  [field: string]: unknown
}

const slug = (current: string) => ({ _type: "slug", current })
const reference = (id: string) => ({ _type: "reference", _ref: id })
const serviceId = (serviceSlug: string) => `service-${serviceSlug}`
const regionId = (regionSlug: string) => `region-${regionSlug}`

/** Array items of object type need a unique `_key` (and `_type` for named object types). */
function keyed<T extends object>(items: T[], type?: string) {
  return items.map((item, index) => ({
    _key: `k${index}`,
    ...(type ? { _type: type } : {}),
    ...item,
  }))
}

export function buildSeedDocuments(): SeedDocument[] {
  const services = SAMPLE_SERVICES.map((service, index) => ({
    _id: service.id,
    _type: "service",
    title: service.title,
    slug: slug(service.slug),
    summary: service.summary,
    highlight: service.highlight,
    icon: service.icon,
    order: (index + 1) * 10,
    lead: service.lead,
    facts: keyed(service.facts, "fact"),
    benefits: keyed(service.benefits, "titledText"),
    directions: keyed(
      service.directions.map(({ regionSlug, ...direction }) => ({
        ...direction,
        ...(regionSlug ? { region: reference(regionId(regionSlug)) } : {}),
      })),
      "serviceDirection",
    ),
    steps: keyed(service.steps, "titledText"),
    indications: keyed(service.indications, "titledText"),
    preparation: keyed(service.preparation, "checklistGroup"),
    faq: keyed(service.faq, "faqItem"),
  }))

  const regions = SAMPLE_REGIONS.map((region, index) => ({
    _id: region.id,
    _type: "region",
    title: region.title,
    shortTitle: region.shortTitle,
    slug: slug(region.slug),
    summary: region.summary,
    order: (index + 1) * 10,
    lead: region.lead,
    symptoms: region.symptoms,
    conditions: keyed(region.conditions, "titledText"),
    procedureGroups: keyed(
      region.procedureGroups.map(({ serviceSlug, ...group }) => ({
        ...group,
        ...(serviceSlug ? { service: reference(serviceId(serviceSlug)) } : {}),
      })),
      "procedureGroup",
    ),
    faq: keyed(region.faq, "faqItem"),
  }))

  const doctors = SAMPLE_DOCTORS.map((doctor, index) => ({
    _id: doctor.id,
    _type: "doctor",
    name: doctor.name,
    slug: slug(doctor.slug),
    role: doctor.role,
    credentials: doctor.credentials,
    ...(doctor.badge ? { badge: doctor.badge } : {}),
    experienceYears: doctor.experienceYears,
    focusAreas: doctor.focusAreas,
    services: keyed(doctor.serviceSlugs.map((serviceSlug) => reference(serviceId(serviceSlug)))),
    bio: doctor.bio,
    education: keyed(doctor.education, "educationEntry"),
    languages: doctor.languages,
    ...(doctor.quote ? { quote: doctor.quote } : {}),
    order: (index + 1) * 10,
  }))

  const programs = SAMPLE_PROGRAMS.map((program, index) => ({
    _id: program.id,
    _type: "rehabProgram",
    title: program.title,
    slug: slug(program.slug),
    kind: program.kind,
    summary: program.summary,
    order: (index + 1) * 10,
    lead: program.lead,
    course: keyed(program.course, "fact"),
    forWhom: program.forWhom,
    includes: keyed(program.includes, "titledText"),
    contraindications: program.contraindications,
    faq: keyed(program.faq, "faqItem"),
  }))

  const articles = SAMPLE_ARTICLES.map((article) => ({
    _id: article.id,
    _type: "article",
    title: article.title,
    slug: slug(article.slug),
    category: article.category,
    publishedAt: article.publishedAt,
    excerpt: article.excerpt,
    body: article.body,
  }))

  return [...regions, ...services, ...doctors, ...programs, ...articles]
}
