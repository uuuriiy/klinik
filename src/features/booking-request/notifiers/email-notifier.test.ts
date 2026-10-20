import { bookingNotification } from "@tests/setup/booking-notification"
import { http, HttpResponse } from "msw"
import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest"

import { createEmailNotifier } from "./email-notifier"

const RESEND_EMAILS_URL = "https://api.resend.com/emails"
const server = setupServer()

beforeAll(() => {
  server.listen({ onUnhandledFrame: "error" })
})
afterEach(() => {
  server.resetHandlers()
})
afterAll(() => {
  server.close()
})

describe("createEmailNotifier", () => {
  const notifier = createEmailNotifier({
    apiKey: "re_test",
    from: "site@clinic.example",
    to: "admin@clinic.example",
  })

  it("sends a plain-text email through Resend", async () => {
    let body: Record<string, unknown> = {}
    server.use(
      http.post(RESEND_EMAILS_URL, async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>
        return HttpResponse.json({ id: "email-1" })
      }),
    )

    await notifier.notify(bookingNotification())

    expect(body).toMatchObject({
      from: "site@clinic.example",
      to: "admin@clinic.example",
      subject: "Нова заявка на прийом: Олена Петренко",
    })
    expect(body.text).toContain("Послуга: Консультація ортопеда")
  })

  it("throws when Resend returns an error", async () => {
    server.use(
      http.post(RESEND_EMAILS_URL, () =>
        HttpResponse.json(
          { name: "validation_error", message: "Invalid `from` field", statusCode: 422 },
          { status: 422 },
        ),
      ),
    )

    await expect(notifier.notify(bookingNotification())).rejects.toThrow("Resend error")
  })
})
