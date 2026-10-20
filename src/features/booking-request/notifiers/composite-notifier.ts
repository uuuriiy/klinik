import type { BookingNotifier } from "./booking-notifier"

/**
 * Fans out to every channel. Succeeds if at least one channel delivered,
 * so a Telegram outage doesn't lose a request that email delivered.
 */
export function createCompositeNotifier(notifiers: BookingNotifier[]): BookingNotifier {
  return {
    name: `composite(${notifiers.map((notifier) => notifier.name).join(",")})`,
    async notify(notification) {
      const results = await Promise.allSettled(
        notifiers.map((notifier) => notifier.notify(notification)),
      )

      const failures = results.flatMap((result, index) =>
        result.status === "rejected"
          ? [{ name: notifiers[index]?.name ?? "unknown", reason: result.reason as unknown }]
          : [],
      )
      for (const failure of failures) {
        console.error(`[booking-request] ${failure.name} notifier failed`, failure.reason)
      }

      if (failures.length === notifiers.length) {
        throw new Error("All booking notifiers failed")
      }
    },
  }
}
