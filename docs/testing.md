# Testing

## The pyramid

| Level               | Tool                         | Where                        | What                                                                            |
| ------------------- | ---------------------------- | ---------------------------- | ------------------------------------------------------------------------------- |
| **Unit**            | Vitest                       | `src/**/*.test.ts`           | Pure logic: schemas, `model/` use cases, utils, notifier factory                |
| **Integration**     | Vitest + MSW                 | `src/**/notifiers/*.test.ts` | Adapters against mocked HTTP (Telegram, Resend), never the real network         |
| **Component**       | Vitest + Testing Library     | `src/**/*.test.tsx`          | User-visible behaviour: validation messages, submit states, conditional fields  |
| **E2E**             | Playwright                   | `tests/e2e/*.spec.ts`        | Real browser on **375 / 768 / 1280** viewports: navigation, booking flow        |
| **Accessibility**   | axe (`@axe-core/playwright`) | `tests/e2e/accessibility.ts` | WCAG 2.2 AA scan inside E2E tests, on key states (page, open menu, form errors) |
| **Performance/SEO** | Lighthouse CI                | `lighthouserc.json`          | Built home page: a11y ≥ 95 and SEO ≥ 90 fail the build; perf ≥ 90 warns         |

Run them with `pnpm test` / `pnpm test:coverage`, `pnpm test:e2e` (`pnpm test:e2e:ui` to debug),
and `pnpm lhci` (after `pnpm build`). CI runs all of them on every PR (`.github/workflows/ci.yml`).

## Guidelines

- **Test behaviour, not implementation.** Query by role and label (`getByRole("button", { name })`,
  `getByLabelText`), which also checks accessibility. Use `data-testid` only for elements without
  a semantic role (e.g. `mobile-action-bar`).
- **Inject fakes, don't patch modules.** Use cases take dependencies as arguments
  (`handleBookingRequest(formData, deps)`). Use `vi.mock` only at framework seams (e.g. the server
  action imported by a client component).
- **Mock HTTP at the network edge with MSW** (`server.listen({ onUnhandledFrame: "error" })`), so
  unexpected requests fail the test.
- **Test data builders** live in `tests/setup/` (`bookingFormData()`, `bookingNotification()`).
  Override only the fields a test cares about.
- **E2E per viewport:** use `testInfo.project.name` with `test.skip` for viewport-specific UI
  (hamburger vs dropdown). E2E runs with `NOTIFIER_MODE=console`, so nothing is sent.
- Async server components (`BookingRequestSection`) aren't rendered in Vitest. Cover them with E2E.

## Coverage

V8 coverage. The 80% thresholds apply where logic lives: `features/**/model`,
`features/**/notifiers` and `shared/lib`. UI coverage comes from component and E2E tests, not a
percentage. `src/shared/ui` (generated) is excluded.
