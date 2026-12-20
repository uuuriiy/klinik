import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { Sheet, SheetContent, SheetTitle } from "@/shared/ui/sheet"

import type { NavItem } from "../model/navigation"
import { MobileNavSection } from "./mobile-nav-section"

const services: NavItem = {
  label: "Послуги",
  href: "/services",
  groups: [
    { title: "Методи лікування", links: [{ label: "Артроскопія", href: "/services/arthroscopy" }] },
  ],
}

const renderInSheet = (item: NavItem) =>
  render(
    <Sheet open>
      <SheetContent aria-describedby={undefined}>
        <SheetTitle>Меню</SheetTitle>
        <MobileNavSection item={item} />
      </SheetContent>
    </Sheet>,
  )

describe("MobileNavSection", () => {
  it("keeps sub-links folded until the toggle is pressed", async () => {
    renderInSheet(services)

    expect(screen.getByRole("link", { name: "Послуги" })).toHaveAttribute("href", "/services")
    expect(screen.queryByRole("link", { name: "Артроскопія" })).not.toBeInTheDocument()

    const toggle = screen.getByRole("button", { name: "Підрозділи: Послуги" })
    expect(toggle).toHaveAttribute("aria-expanded", "false")

    await userEvent.click(toggle)

    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("link", { name: "Артроскопія" })).toBeVisible()
  })

  it("shows no toggle for an entry without sub-links", () => {
    renderInSheet({ label: "Контакти", href: "/contacts" })

    expect(screen.queryByRole("button", { name: /Підрозділи/ })).not.toBeInTheDocument()
  })
})
