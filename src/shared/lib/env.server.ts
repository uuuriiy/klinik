import "server-only"
import { z } from "zod"

const serverEnvSchema = z.object({
  // `console` logs booking requests instead of sending them (dev, tests, preview).
  NOTIFIER_MODE: z.enum(["console", "live"]).default("console"),
  TELEGRAM_BOT_TOKEN: z.string().min(1).optional(),
  TELEGRAM_CHAT_ID: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  BOOKING_EMAIL_FROM: z.email().optional(),
  BOOKING_EMAIL_TO: z.email().optional(),
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

export function getServerEnv(source: NodeJS.ProcessEnv = process.env): ServerEnv {
  return serverEnvSchema.parse(source)
}
