import { describe, expect, it } from "vitest"

import { getServerEnv } from "@/shared/lib/env.server"

import { consoleNotifier } from "./console-notifier"
import { createBookingNotifier } from "./create-booking-notifier"

const env = (vars: Record<string, string>) => getServerEnv(vars as NodeJS.ProcessEnv)

describe("createBookingNotifier", () => {
  it("defaults to the console notifier", () => {
    expect(createBookingNotifier(env({}))).toBe(consoleNotifier)
  })

  it("uses Telegram and email when both are configured", () => {
    const notifier = createBookingNotifier(
      env({
        NOTIFIER_MODE: "live",
        TELEGRAM_BOT_TOKEN: "token",
        TELEGRAM_CHAT_ID: "chat",
        RESEND_API_KEY: "re_key",
        BOOKING_EMAIL_FROM: "site@clinic.example",
        BOOKING_EMAIL_TO: "admin@clinic.example",
      }),
    )

    expect(notifier.name).toBe("composite(telegram,email)")
  })

  it("uses only the channels that are fully configured", () => {
    const notifier = createBookingNotifier(
      env({
        NOTIFIER_MODE: "live",
        TELEGRAM_BOT_TOKEN: "token",
        TELEGRAM_CHAT_ID: "chat",
        RESEND_API_KEY: "re_key",
      }),
    )

    expect(notifier.name).toBe("composite(telegram)")
  })

  it("fails fast in live mode without any channel", () => {
    expect(() => createBookingNotifier(env({ NOTIFIER_MODE: "live" }))).toThrow(
      "NOTIFIER_MODE=live, but neither Telegram nor email is configured",
    )
  })
})
