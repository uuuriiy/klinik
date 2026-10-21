import { describe, expect, it } from "vitest"

import { getServerEnv } from "./env.server"

describe("getServerEnv", () => {
  it("treats empty values from .env.example as not set", () => {
    const env = getServerEnv({
      NOTIFIER_MODE: "",
      TELEGRAM_BOT_TOKEN: "",
      TELEGRAM_CHAT_ID: "",
      RESEND_API_KEY: "",
      BOOKING_EMAIL_FROM: "",
      BOOKING_EMAIL_TO: "",
    })

    expect(env).toEqual({ NOTIFIER_MODE: "console" })
  })

  it("parses configured values", () => {
    const env = getServerEnv({
      NOTIFIER_MODE: "live",
      TELEGRAM_BOT_TOKEN: "123:abc",
      TELEGRAM_CHAT_ID: "-100",
      BOOKING_EMAIL_TO: "admin@example.com",
    })

    expect(env).toMatchObject({
      NOTIFIER_MODE: "live",
      TELEGRAM_BOT_TOKEN: "123:abc",
      BOOKING_EMAIL_TO: "admin@example.com",
    })
  })

  it("still rejects malformed values", () => {
    expect(() => getServerEnv({ BOOKING_EMAIL_TO: "not-an-email" })).toThrow()
    expect(() => getServerEnv({ NOTIFIER_MODE: "loud" })).toThrow()
  })
})
