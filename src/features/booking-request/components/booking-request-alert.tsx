import { siteConfig } from "@/shared/config/site"

interface BookingRequestAlertProps {
  message: string
}

export function BookingRequestAlert({ message }: BookingRequestAlertProps) {
  return (
    <p
      role="alert"
      className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
    >
      {message}{" "}
      <a href={siteConfig.phone.href} className="font-medium underline underline-offset-4">
        {siteConfig.phone.display}
      </a>
    </p>
  )
}
