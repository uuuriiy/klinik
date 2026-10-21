import { expect, test } from "@playwright/test"

import { expectAccessible } from "./accessibility"

// One URL per page template.
const TEMPLATES = [
  { path: "/", h1: "Повернемо свободу руху" },
  { path: "/services", h1: "Лікування опорно-рухового апарату" },
  { path: "/services/arthroscopy", h1: "Артроскопія суглобів" },
  { path: "/regions/knee", h1: "Колінний суглоб" },
  { path: "/team", h1: "Лікарі, яким довіряють суглоби" },
  { path: "/team/andrii-melnyk", h1: "Андрій Мельник" },
  { path: "/rehabilitation", h1: "Повернення до активного життя" },
  { path: "/rehabilitation/post-operative", h1: "Післяопераційна реабілітація" },
  { path: "/news", h1: "Новини й корисне для пацієнтів" },
  { path: "/news/category/patients", h1: "Пацієнтам" },
  { path: "/news/knee-arthrosis-when-to-see-doctor", h1: "Артроз колінного суглоба" },
  { path: "/contacts", h1: "Як нас знайти" },
  { path: "/booking", h1: "Запис на прийом" },
  { path: "/privacy", h1: "Політика конфіденційності" },
]

test.describe("page templates", () => {
  for (const { path, h1 } of TEMPLATES) {
    test(`${path} renders and is accessible`, async ({ page }) => {
      await page.goto(path)
      await expect(page.getByRole("heading", { level: 1 })).toContainText(h1)
      await expectAccessible(page)

      // No sideways scrolling: on phones it makes the browser zoom the whole page out.
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
    })
  }

  test("unknown URL shows the 404 page", async ({ page }) => {
    const response = await page.goto("/does-not-exist")
    expect(response?.status()).toBe(404)
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Сторінку не знайдено")
  })

  test("unknown service slug shows the 404 page", async ({ page }) => {
    await page.goto("/services/does-not-exist")
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Сторінку не знайдено")
  })
})

test.describe("patient journeys", () => {
  test("hero region chip → region page → method page", async ({ page }) => {
    await page.goto("/")
    await page
      .getByRole("region", { name: /Повернемо/ })
      .getByRole("link", { name: "Коліно", exact: true })
      .click()
    await expect(page).toHaveURL(/\/regions\/knee$/)

    await page.getByRole("link", { name: "Про метод лікування" }).first().click()
    await expect(page).toHaveURL(/\/services\/arthroscopy$/)
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Артроскопія суглобів")
  })

  test("doctor profile preselects the doctor in the booking form", async ({ page }) => {
    await page.goto("/team/iryna-bondarenko")
    const form = page.getByRole("form", { name: "Заявка на прийом" })
    await expect(form.getByRole("combobox", { name: /Лікар/ })).toHaveText("Ірина Бондаренко")
  })

  test("method page preselects the service in the booking form", async ({ page }) => {
    await page.goto("/services/arthroplasty")
    const form = page.getByRole("form", { name: "Заявка на прийом" })
    await expect(form.getByRole("combobox", { name: "Послуга" })).toHaveText(
      "Ендопротезування суглобів",
    )
  })

  test("news category filter narrows the list", async ({ page }) => {
    await page.goto("/news")
    await page
      .getByRole("navigation", { name: "Категорії новин" })
      .getByRole("link", { name: "Події" })
      .click()
    await expect(page).toHaveURL(/\/news\/category\/events$/)
    await expect(page.getByRole("link", { name: /День відкритих дверей/ })).toBeVisible()
    await expect(page.getByRole("link", { name: /PRP-терапія: як працює/ })).toHaveCount(0)
  })
})
