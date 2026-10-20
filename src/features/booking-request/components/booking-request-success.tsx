import { CircleCheckIcon } from "lucide-react"

export function BookingRequestSuccess() {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-8 text-center"
    >
      <CircleCheckIcon aria-hidden="true" className="size-10 text-primary" />
      <p className="text-lg font-semibold">Дякуємо! Заявку надіслано.</p>
      <p className="text-muted-foreground">
        Адміністратор зателефонує вам найближчим часом, щоб підтвердити дату й час прийому.
      </p>
    </div>
  )
}
