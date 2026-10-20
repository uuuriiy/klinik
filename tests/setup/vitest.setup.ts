import "@testing-library/jest-dom/vitest"

import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

afterEach(() => {
  cleanup()
})

// jsdom lacks the pointer/scroll APIs Radix primitives (Select, Sheet) rely on.
const noop = () => undefined
Object.assign(Element.prototype, {
  hasPointerCapture: () => false,
  setPointerCapture: noop,
  releasePointerCapture: noop,
  scrollIntoView: noop,
})

if (!("ResizeObserver" in window)) {
  Object.assign(window, {
    ResizeObserver: class {
      observe = noop
      unobserve = noop
      disconnect = noop
    },
  })
}
