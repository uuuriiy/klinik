import type { BookingNotification } from "@/features/booking-request/notifiers/booking-notifier"

export function bookingNotification(
  overrides: Partial<BookingNotification> = {},
): BookingNotification {
  return {
    request: {
      serviceId: "fallback-consultation",
      timeWindow: "morning",
      name: "Олена Петренко",
      phone: "+380671234567",
      consent: true,
    },
    serviceTitle: "Консультація ортопеда",
    ...overrides,
  }
}
