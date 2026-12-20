import { describe, expect, it } from "vitest"

import type { ServiceSummary } from "@/features/services"

import { splitServices } from "./split-services"

const service = (slug: string): ServiceSummary => ({
  id: `service-${slug}`,
  slug,
  title: slug,
  summary: "",
  highlight: "",
  icon: "consultation",
})

describe("splitServices", () => {
  it("finds the consultation by slug, wherever it is in the CMS order", () => {
    const { consultation, rest } = splitServices([
      service("arthroscopy"),
      service("consultations"),
      service("injections"),
    ])

    expect(consultation?.slug).toBe("consultations")
    expect(rest.map((s) => s.slug)).toEqual(["arthroscopy", "injections"])
  })

  it("features nothing when there is no consultation", () => {
    const services = [service("arthroscopy"), service("injections")]
    const { consultation, rest } = splitServices(services)

    expect(consultation).toBeUndefined()
    expect(rest).toEqual(services)
  })
})
