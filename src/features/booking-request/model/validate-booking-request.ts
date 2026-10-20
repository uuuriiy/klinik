import { z } from "zod"

import {
  bookingRequestSchema,
  type BookingRequest,
  type BookingRequestFieldErrors,
} from "./booking-request.schema"

export const HONEYPOT_FIELD = "website"

type ValidationResult =
  | { success: true; data: BookingRequest }
  | { success: false; fieldErrors: BookingRequestFieldErrors }

function readText(formData: FormData, key: string): string | undefined {
  const value = formData.get(key)
  if (typeof value !== "string") return undefined

  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

/** Maps raw `FormData` (strings, `"on"` checkboxes, empty values) to schema input. */
export function readBookingFormData(formData: FormData) {
  return {
    serviceId: readText(formData, "serviceId"),
    doctorId: readText(formData, "doctorId"),
    preferredDate: readText(formData, "preferredDate"),
    timeWindow: readText(formData, "timeWindow") ?? "any",
    name: readText(formData, "name"),
    phone: readText(formData, "phone"),
    message: readText(formData, "message"),
    consent: formData.get("consent") === "on",
  }
}

/** Shared by the client (instant feedback) and the server action (source of truth). */
export function validateBookingRequest(formData: FormData): ValidationResult {
  const result = bookingRequestSchema.safeParse(readBookingFormData(formData))
  if (result.success) return { success: true, data: result.data }

  const { fieldErrors } = z.flattenError(result.error)
  const firstErrors: BookingRequestFieldErrors = {}
  for (const [field, messages] of Object.entries(fieldErrors)) {
    const [first] = messages
    if (first) firstErrors[field as keyof BookingRequestFieldErrors] = first
  }

  return { success: false, fieldErrors: firstErrors }
}

/** Bots fill every input; real users never see the honeypot field. */
export function isHoneypotFilled(formData: FormData): boolean {
  return readText(formData, HONEYPOT_FIELD) !== undefined
}
