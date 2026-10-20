import { bookingNotification } from "@tests/setup/booking-notification"
import { http, HttpResponse } from "msw"
import { setupServer } from "msw/node"
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest"

import { createTelegramNotifier } from "./telegram-notifier"

const SEND_MESSAGE_URL = "https://api.telegram.org/bottest-token/sendMessage"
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

describe("createTelegramNotifier", () => {
  const notifier = createTelegramNotifier({ botToken: "test-token", chatId: "-100500" })

  it("posts the formatted message to the configured chat", async () => {
    let body: unknown
    server.use(
      http.post(SEND_MESSAGE_URL, async ({ request }) => {
        body = await request.json()
        return HttpResponse.json({ ok: true })
      }),
    )

    await notifier.notify(bookingNotification({ doctorName: "Іван Коваль" }))

    expect(body).toEqual({
      chat_id: "-100500",
      text: expect.stringContaining("Телефон: +38 (067) 123-45-67") as string,
    })
    expect((body as { text: string }).text).toContain("Лікар: Іван Коваль")
  })

  it("throws when Telegram rejects the request", async () => {
    server.use(http.post(SEND_MESSAGE_URL, () => HttpResponse.json({ ok: false }, { status: 401 })))

    await expect(notifier.notify(bookingNotification())).rejects.toThrow(
      "Telegram API responded with 401",
    )
  })
})
