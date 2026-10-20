import { z } from "zod"

import { normalizeUaPhone } from "@/shared/lib/phone"

export const TIME_WINDOWS = ["any", "morning", "afternoon"] as const

export const TIME_WINDOW_LABELS: Record<TimeWindow, string> = {
  any: "Будь-який час",
  morning: "Зранку (08:00–12:00)",
  afternoon: "Після обіду (12:00–18:00)",
}

export const bookingRequestSchema = z.object({
  serviceId: z.string({ error: "Оберіть послугу" }).min(1, "Оберіть послугу"),
  doctorId: z.string().optional(),
  preferredDate: z.iso.date({ error: "Вкажіть коректну дату" }).optional(),
  timeWindow: z.enum(TIME_WINDOWS, { error: "Оберіть час" }),
  name: z
    .string({ error: "Вкажіть ваше ім'я" })
    .min(2, "Ім'я занадто коротке")
    .max(80, "Ім'я занадто довге"),
  phone: z.string({ error: "Вкажіть номер телефону" }).transform((value, ctx) => {
    const phone = normalizeUaPhone(value)
    if (!phone) {
      ctx.addIssue({ code: "custom", message: "Вкажіть номер у форматі +380XXXXXXXXX" })
      return z.NEVER
    }
    return phone
  }),
  message: z.string().max(1000, "Не більше 1000 символів").optional(),
  consent: z.literal(true, { error: "Потрібна згода на обробку персональних даних" }),
})

export type TimeWindow = (typeof TIME_WINDOWS)[number]
export type BookingRequest = z.output<typeof bookingRequestSchema>
export type BookingRequestField = keyof z.input<typeof bookingRequestSchema>
export type BookingRequestFieldErrors = Partial<Record<BookingRequestField, string>>
