import "server-only"
import { z } from "zod"

/** `KEY=` in an env file means "not set", not an invalid empty value. */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional())

const serverEnvSchema = z.object({
  // `console` logs booking requests instead of sending them (dev, tests, preview).
  NOTIFIER_MODE: optional(z.enum(["console", "live"])).default("console"),
  TELEGRAM_BOT_TOKEN: optional(z.string().min(1)),
  TELEGRAM_CHAT_ID: optional(z.string().min(1)),
  RESEND_API_KEY: optional(z.string().min(1)),
  BOOKING_EMAIL_FROM: optional(z.email()),
  BOOKING_EMAIL_TO: optional(z.email()),
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

export function getServerEnv(source: Record<string, string | undefined> = process.env): ServerEnv {
  return serverEnvSchema.parse(source)
}
