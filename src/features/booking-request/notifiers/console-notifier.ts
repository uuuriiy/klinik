import type { BookingNotifier } from "./booking-notifier"
import { formatBookingMessage } from "./format-booking-message"

/** Dev/test channel: logs instead of sending. */
export const consoleNotifier: BookingNotifier = {
  name: "console",
  notify(notification) {
    console.info(`[booking-request]\n${formatBookingMessage(notification)}`)
    return Promise.resolve()
  },
}
