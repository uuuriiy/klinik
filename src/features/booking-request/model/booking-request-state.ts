import type { BookingRequestFieldErrors } from "./booking-request.schema"

export type BookingRequestState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fieldErrors: BookingRequestFieldErrors }
  | { status: "error"; message: string }

export const INITIAL_BOOKING_REQUEST_STATE: BookingRequestState = { status: "idle" }
