import type { BookingNotifier } from "./booking-notifier"
import { formatBookingMessage } from "./format-booking-message"

interface TelegramNotifierOptions {
  botToken: string
  chatId: string
}

export function createTelegramNotifier({
  botToken,
  chatId,
}: TelegramNotifierOptions): BookingNotifier {
  return {
    name: "telegram",
    async notify(notification) {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: formatBookingMessage(notification) }),
      })

      if (!response.ok) {
        throw new Error(`Telegram API responded with ${response.status}`)
      }
    },
  }
}
