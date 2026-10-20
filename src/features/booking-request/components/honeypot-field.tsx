import { HONEYPOT_FIELD } from "../model/validate-booking-request"

/** Invisible to people and assistive tech; bots fill it and get silently dropped. */
export function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}
