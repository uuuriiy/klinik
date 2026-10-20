import { formatUaPhone } from "@/shared/lib/phone"

import { TIME_WINDOW_LABELS } from "../model/booking-request.schema"
import type { BookingNotification } from "./booking-notifier"

export const BOOKING_MESSAGE_SUBJECT = "Нова заявка на прийом"

/** Plain-text message shared by every channel. */
export function formatBookingMessage({
  request,
  serviceTitle,
  doctorName,
}: BookingNotification): string {
  const lines = [
    `🩺 ${BOOKING_MESSAGE_SUBJECT}`,
    "",
    `Ім'я: ${request.name}`,
    `Телефон: ${formatUaPhone(request.phone)}`,
    `Послуга: ${serviceTitle}`,
    doctorName && `Лікар: ${doctorName}`,
    request.preferredDate && `Бажана дата: ${request.preferredDate}`,
    `Бажаний час: ${TIME_WINDOW_LABELS[request.timeWindow]}`,
    request.message && `Коментар: ${request.message}`,
  ]

  return lines.filter((line) => typeof line === "string").join("\n")
}
