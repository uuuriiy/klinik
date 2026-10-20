import { startTransition, useActionState, useState, type SubmitEvent } from "react"

import { submitBookingRequest } from "../actions/submit-booking-request"
import type { BookingRequestFieldErrors } from "../model/booking-request.schema"
import { INITIAL_BOOKING_REQUEST_STATE } from "../model/booking-request-state"
import { validateBookingRequest } from "../model/validate-booking-request"

/**
 * Form state + submission. Validates on the client with the same schema the
 * server uses, then dispatches the server action. Without JS the form still
 * posts to the action natively (progressive enhancement).
 */
export function useBookingRequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitBookingRequest,
    INITIAL_BOOKING_REQUEST_STATE,
  )
  const [clientErrors, setClientErrors] = useState<BookingRequestFieldErrors | null>(null)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // Prevents React's automatic form reset, so typed values survive server errors.
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const result = validateBookingRequest(formData)
    if (!result.success) {
      setClientErrors(result.fieldErrors)
      return
    }

    setClientErrors(null)
    startTransition(() => {
      formAction(formData)
    })
  }

  const serverErrors = state.status === "invalid" ? state.fieldErrors : {}

  return {
    state,
    formAction,
    handleSubmit,
    isPending,
    fieldErrors: clientErrors ?? serverErrors,
  }
}
