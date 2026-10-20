import type { BookingRequest } from "../model/booking-request.schema"

export interface BookingNotification {
  request: BookingRequest
  serviceTitle: string
  doctorName?: string
}

/** Delivery channel for a booking request (Telegram, email, console, …). */
export interface BookingNotifier {
  readonly name: string
  notify: (notification: BookingNotification) => Promise<void>
}
