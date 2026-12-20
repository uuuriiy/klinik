import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import type { ServiceSummary } from "@/features/services"

import { HomeConsultationCard } from "./home-consultation-card"

// The services index also exports CMS readers; the card never calls them.
vi.mock("@/shared/cms/client", () => ({ sanityFetch: vi.fn() }))

const consultation: ServiceSummary = {
  id: "service-consultations",
  slug: "consultations",
  title: "Консультація ортопеда-травматолога",
  summary: "Огляд і план лікування.",
  highlight: "Діагноз у день звернення",
  icon: "consultation",
}

describe("HomeConsultationCard", () => {
  it("links the title, booking and phone separately, without nesting them", () => {
    const { container } = render(<HomeConsultationCard service={consultation} />)

    expect(screen.getByRole("link", { name: consultation.title })).toHaveAttribute(
      "href",
      "/services/consultations",
    )
    expect(screen.getByRole("link", { name: "Записатися" })).toHaveAttribute("href", "/booking")
    expect(screen.getByRole("link", { name: /097/ }).getAttribute("href")).toMatch(/^tel:/)
    expect(container.querySelector("a a, a button")).toBeNull()
  })

  it("shows the visit points instead of the CMS summary and highlight", () => {
    render(<HomeConsultationCard service={consultation} />)

    expect(screen.getAllByRole("listitem")).toHaveLength(3)
    expect(screen.queryByText(consultation.highlight)).not.toBeInTheDocument()
    expect(screen.queryByText(consultation.summary)).not.toBeInTheDocument()
  })
})
