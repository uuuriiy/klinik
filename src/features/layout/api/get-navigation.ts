import { getPrograms, programHref } from "@/features/rehabilitation"
import { getRegions, getServices, regionHref, serviceHref } from "@/features/services"

import type { NavItem } from "../model/navigation"

/** Main menu built from CMS content, so new services/programs appear automatically. */
export async function getNavigation(): Promise<NavItem[]> {
  const [services, regions, programs] = await Promise.all([
    getServices(),
    getRegions(),
    getPrograms(),
  ])

  return [
    {
      label: "Послуги",
      href: "/services",
      groups: [
        {
          title: "Методи лікування",
          links: services.map((service) => ({
            label: service.title,
            href: serviceHref(service.slug),
          })),
        },
        {
          title: "Ділянки тіла",
          links: regions.map((region) => ({ label: region.title, href: regionHref(region.slug) })),
        },
      ],
    },
    { label: "Команда", href: "/team" },
    {
      label: "Реабілітація",
      href: "/rehabilitation",
      groups: [
        {
          title: "Програми та методики",
          links: programs.map((program) => ({
            label: program.title,
            href: programHref(program.slug),
          })),
        },
      ],
    },
    { label: "Новини", href: "/news" },
    { label: "Контакти", href: "/contacts" },
  ]
}
