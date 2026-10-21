import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { submitBookingRequest } from "../actions/submit-booking-request"
import { BookingRequestForm } from "./booking-request-form"

vi.mock("../actions/submit-booking-request", () => ({ submitBookingRequest: vi.fn() }))

const submit = vi.mocked(submitBookingRequest)
const services = [
  { id: "svc-consultation", title: "Консультація ортопеда" },
  { id: "svc-arthroscopy", title: "Артроскопія" },
]
const doctors = [{ id: "doc-1", name: "Іван Коваль" }]

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Ім'я"), "Олена Петренко")
  await user.type(screen.getByLabelText("Телефон"), "0671234567")
  await user.click(screen.getByRole("combobox", { name: "Послуга" }))
  await user.click(await screen.findByRole("option", { name: "Артроскопія" }))
  await user.click(screen.getByRole("checkbox"))
}

describe("BookingRequestForm", () => {
  beforeEach(() => {
    submit.mockReset()
  })

  it("shows field errors and does not call the server for an empty form", async () => {
    const user = userEvent.setup()
    render(<BookingRequestForm services={services} doctors={doctors} />)

    await user.click(screen.getByRole("button", { name: "Надіслати заявку" }))

    expect(screen.getByLabelText("Ім'я")).toHaveAccessibleDescription("Вкажіть ваше ім'я")
    expect(screen.getByLabelText("Телефон")).toHaveAttribute("aria-invalid", "true")
    expect(screen.getByRole("combobox", { name: "Послуга" })).toHaveAccessibleDescription(
      "Оберіть послугу",
    )
    expect(screen.getByText("Потрібна згода на обробку персональних даних")).toBeInTheDocument()
    expect(submit).not.toHaveBeenCalled()
  })

  it("submits a valid request and shows the confirmation", async () => {
    submit.mockResolvedValue({ status: "success" })
    const user = userEvent.setup()
    render(<BookingRequestForm services={services} doctors={doctors} />)

    await fillValidForm(user)
    await user.click(screen.getByRole("button", { name: "Надіслати заявку" }))

    expect(await screen.findByRole("status")).toHaveTextContent("Дякуємо! Заявку надіслано.")
    const formData = submit.mock.calls[0]?.[1]
    expect(formData?.get("serviceId")).toBe("svc-arthroscopy")
    expect(formData?.get("phone")).toBe("0671234567")
    expect(formData?.get("consent")).toBe("on")
  })

  it("keeps the typed values and shows the server error with a phone fallback", async () => {
    submit.mockResolvedValue({ status: "error", message: "Не вдалося надіслати заявку." })
    const user = userEvent.setup()
    render(<BookingRequestForm services={services} doctors={doctors} />)

    await fillValidForm(user)
    await user.click(screen.getByRole("button", { name: "Надіслати заявку" }))

    expect(await screen.findByRole("alert")).toHaveTextContent("Не вдалося надіслати заявку.")
    expect(screen.getByLabelText("Ім'я")).toHaveValue("Олена Петренко")
  })

  it("shows server-side field errors", async () => {
    submit.mockResolvedValue({
      status: "invalid",
      fieldErrors: { serviceId: "Оберіть послугу зі списку" },
    })
    const user = userEvent.setup()
    render(<BookingRequestForm services={services} doctors={doctors} />)

    await fillValidForm(user)
    await user.click(screen.getByRole("button", { name: "Надіслати заявку" }))

    expect(await screen.findByText("Оберіть послугу зі списку")).toBeInTheDocument()
  })

  it("keeps optional details collapsed so the form starts with 3 fields", () => {
    render(<BookingRequestForm services={services} doctors={doctors} />)

    const details = screen.getByText("Уточнити лікаря, дату та час").closest("details")
    expect(details).not.toHaveAttribute("open")
    expect(details).toContainElement(screen.getByLabelText(/Бажана дата/))
    expect(details).toContainElement(screen.getByRole("combobox", { name: /Лікар/ }))
  })

  it("shows a preselected doctor outside the optional details", () => {
    render(<BookingRequestForm services={services} doctors={doctors} defaultDoctorId="doc-1" />)

    const doctor = screen.getByRole("combobox", { name: /Лікар/ })
    expect(doctor).toHaveTextContent("Іван Коваль")
    expect(doctor.closest("details")).toBeNull()
  })

  it("opens the optional details when a field inside is invalid", async () => {
    submit.mockResolvedValue({
      status: "invalid",
      fieldErrors: { preferredDate: "Оберіть дату не раніше сьогоднішньої" },
    })
    const user = userEvent.setup()
    render(<BookingRequestForm services={services} doctors={doctors} />)

    await fillValidForm(user)
    await user.click(screen.getByRole("button", { name: "Надіслати заявку" }))

    expect(await screen.findByText("Оберіть дату не раніше сьогоднішньої")).toBeInTheDocument()
    expect(screen.getByText("Уточнити лікаря, дату та час").closest("details")).toHaveAttribute(
      "open",
    )
  })

  it("hides the doctor field when there are no doctors", () => {
    render(<BookingRequestForm services={services} doctors={[]} />)

    expect(screen.queryByRole("combobox", { name: /Лікар/ })).not.toBeInTheDocument()
  })
})
