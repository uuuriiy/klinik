import { Resend } from "resend"

import type { BookingNotifier } from "./booking-notifier"
import { BOOKING_MESSAGE_SUBJECT, formatBookingMessage } from "./format-booking-message"

interface EmailNotifierOptions {
  apiKey: string
  from: string
  to: string
}

export function createEmailNotifier({ apiKey, from, to }: EmailNotifierOptions): BookingNotifier {
  const resend = new Resend(apiKey)

  return {
    name: "email",
    async notify(notification) {
      const { error } = await resend.emails.send({
        from,
        to,
        subject: `${BOOKING_MESSAGE_SUBJECT}: ${notification.request.name}`,
        text: formatBookingMessage(notification),
      })

      if (error) throw new Error(`Resend error: ${error.message}`)
    },
  }
}
