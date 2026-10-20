import type { ServerEnv } from "@/shared/lib/env.server"

import type { BookingNotifier } from "./booking-notifier"
import { createCompositeNotifier } from "./composite-notifier"
import { consoleNotifier } from "./console-notifier"
import { createEmailNotifier } from "./email-notifier"
import { createTelegramNotifier } from "./telegram-notifier"

/** The only place that decides which channels are used. */
export function createBookingNotifier(env: ServerEnv): BookingNotifier {
  if (env.NOTIFIER_MODE === "console") return consoleNotifier

  const notifiers: BookingNotifier[] = []

  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    notifiers.push(
      createTelegramNotifier({ botToken: env.TELEGRAM_BOT_TOKEN, chatId: env.TELEGRAM_CHAT_ID }),
    )
  }

  if (env.RESEND_API_KEY && env.BOOKING_EMAIL_FROM && env.BOOKING_EMAIL_TO) {
    notifiers.push(
      createEmailNotifier({
        apiKey: env.RESEND_API_KEY,
        from: env.BOOKING_EMAIL_FROM,
        to: env.BOOKING_EMAIL_TO,
      }),
    )
  }

  if (notifiers.length === 0) {
    throw new Error("NOTIFIER_MODE=live, but neither Telegram nor email is configured")
  }

  return createCompositeNotifier(notifiers)
}
