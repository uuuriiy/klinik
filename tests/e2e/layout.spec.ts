import { expect, test } from "@playwright/test"

import { expectAccessible } from "./accessibility"

test.describe("site layout", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("home page is accessible", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    await expectAccessible(page)
  })

  test("mobile & tablet: hamburger menu opens the full navigation", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === "desktop", "desktop shows the inline navigation")

    await page.getByRole("button", { name: "Відкрити меню" }).click()
    const menu = page.getByRole("dialog", { name: "Меню" })

    await expect(menu).toBeVisible()
    await expect(menu.getByRole("link", { name: "Артроскопія" })).toBeHidden()
    const servicesToggle = menu.getByRole("button", { name: "Підрозділи: Послуги" })
    await servicesToggle.click()
    await expect(servicesToggle).toHaveAttribute("aria-expanded", "true")
    await expect(menu.getByRole("link", { name: "Артроскопія" })).toBeVisible()
    await expectAccessible(page)

    await menu.getByRole("link", { name: "Записатися на прийом" }).click()
    await expect(menu).toBeHidden()
    await expect(page).toHaveURL(/\/booking$/)
  })

  test("mobile: sticky call/book bar is shown", async ({ page }, testInfo) => {
    const bar = page.getByTestId("mobile-action-bar")

    if (testInfo.project.name === "mobile") {
      await page.mouse.wheel(0, 2000)
      await expect(bar).toBeInViewport()
      await expect(bar.getByRole("link", { name: "Зателефонувати" })).toHaveAttribute(
        "href",
        /^tel:/,
      )
    } else {
      await expect(bar).toBeHidden()
    }
  })

  test("desktop: services dropdown shows sub-pages", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "dropdown navigation is desktop-only")

    const nav = page.getByRole("navigation", { name: "Головне меню" })
    await nav.getByRole("button", { name: "Послуги" }).click()

    await expect(nav.getByRole("link", { name: "Ендопротезування" })).toBeVisible()
    await expect(page.getByRole("button", { name: "Відкрити меню" })).toBeHidden()
  })
})
