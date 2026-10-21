import { expect, test } from "@playwright/test"

import { expectAccessible } from "./accessibility"

test.describe("booking request", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#booking")
  })

  test("shows validation errors for an empty form", async ({ page }) => {
    const form = page.getByRole("form", { name: "Заявка на прийом" })
    await form.getByRole("button", { name: "Надіслати заявку" }).click()

    await expect(form.getByLabel("Ім'я")).toHaveAttribute("aria-invalid", "true")
    await expect(form.getByText("Потрібна згода на обробку персональних даних")).toBeVisible()
    await expectAccessible(page)
  })

  test("submits a request and shows the confirmation", async ({ page }) => {
    const form = page.getByRole("form", { name: "Заявка на прийом" })

    await form.getByLabel("Ім'я").fill("Олена Петренко")
    await form.getByLabel("Телефон").fill("067 123 45 67")
    await form.getByRole("combobox", { name: "Послуга" }).click()
    await page.getByRole("option", { name: "Артроскопія" }).click()
    await form.getByText("Уточнити лікаря, дату та час").click()
    await form.getByLabel("Бажана дата").fill("2026-11-03")
    await form.getByRole("checkbox").click()
    await form.getByRole("button", { name: "Надіслати заявку" }).click()

    await expect(page.getByRole("status")).toContainText("Дякуємо! Заявку надіслано.")
  })
})
