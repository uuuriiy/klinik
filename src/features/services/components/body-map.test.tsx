import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import type { RegionSummary } from "../model/types"
import { BodyMap } from "./body-map"

const region = (slug: string, title: string, shortTitle: string): RegionSummary => ({
  id: `region-${slug}`,
  slug,
  title,
  shortTitle,
  summary: `${title}: опис`,
})

// CMS order on purpose: knee first, plus a region the figure has no hotspot for.
const regions = [
  region("knee", "Колінний суглоб", "Коліно"),
  region("spine", "Хребет", "Хребет"),
  region("shoulder", "Плечовий суглоб", "Плече"),
]

describe("BodyMap", () => {
  it("lists every region as a link, head to toe, with unmapped regions last", () => {
    render(<BodyMap regions={regions} />)

    const links = within(screen.getByRole("list")).getAllByRole("link")
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/regions/shoulder",
      "/regions/knee",
      "/regions/spine",
    ])
  })

  it("labels the figure with short titles, outside the accessibility tree", () => {
    render(<BodyMap regions={regions} />)

    const label = screen.getByText("Коліно")
    expect(label.closest("[aria-hidden='true']")).not.toBeNull()
    expect(label).toHaveAttribute("tabindex", "-1")
    expect(screen.queryByText("Хребет", { selector: "[tabindex='-1']" })).toBeNull()
  })

  it("highlights the figure label when its list row is hovered or focused", async () => {
    const user = userEvent.setup()
    render(<BodyMap regions={regions} />)
    const label = screen.getByText("Коліно")

    await user.hover(screen.getByRole("link", { name: /Колінний суглоб/ }))
    expect(label).toHaveAttribute("data-active", "true")

    await user.unhover(screen.getByRole("link", { name: /Колінний суглоб/ }))
    expect(label).not.toHaveAttribute("data-active")

    await user.tab()
    expect(screen.getByText("Плече")).toHaveAttribute("data-active", "true")
  })
})
