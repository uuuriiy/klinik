# Architecture

## Layers

```
src/
  app/        Routes only. Thin pages/layouts that compose features.
  features/   Business features. Each one owns its UI, logic, data access and CMS schema.
  shared/     Feature-agnostic building blocks: ui (shadcn), lib, config, cms client.
  studio/     Sanity Studio config — collects schema types from features.
tests/
  e2e/        Playwright specs
  setup/      Test setup and shared test data builders
```

### Import rules (enforced by `eslint-plugin-boundaries`)

| From ↓ / To → | `app` | `features/x` (own)  | `features/y` (other) | `shared` | `studio` |
| ------------- | ----- | ------------------- | -------------------- | -------- | -------- |
| `app`         | ✅    | `index.ts` only     | `index.ts` only      | ✅       | ✅       |
| `features/x`  | ❌    | ✅ any file         | `index.ts` only      | ✅       | ❌       |
| `shared`      | ❌    | ❌                  | ❌                   | ✅       | ❌       |
| `studio`      | ❌    | `cms/index.ts` only | `cms/index.ts` only  | ✅       | ✅       |

A feature's `index.ts` is its **public API**. Everything else inside the folder is private and can
change freely. `cms/index.ts` is a second entry point, used only by the Studio, so schema code never
ends up in page bundles.

## Anatomy of a feature

```
features/booking-request/
  index.ts           Public API — export only what routes / other features need
  components/        React components (one per file)
  hooks/             Client hooks (state + behaviour for components)
  actions/           Server Actions ('use server') — composition roots, thin
  model/             Types, Zod schemas, pure logic, use cases (framework-free)
  notifiers/         Adapters to external services behind an interface
  api/               Data access (cached CMS queries)
  cms/               Sanity schema types + cms/index.ts entry
  *.test.ts(x)       Tests live next to the code they test
```

Create only the folders a feature needs. Folder names describe roles; for example, `services/` is
avoided because "services" is also a clinic domain term.

## Data flow

```
Sanity ──GROQ──▶ features/*/api (`'use cache'` + cacheTag) ──▶ server container component
                                                              │ props (narrow, serializable)
                                                              ▼
                                                   client component ("use client")
                                                              │ form action
                                                              ▼
              actions/*.ts ('use server') ──▶ model use case ──▶ notifiers (Telegram, email)
```

- **Cache Components** is on. CMS queries are `'use cache'` functions tagged with the document type
  (`cacheTag("doctor")`), so a Sanity webhook can call `revalidateTag` later.
- Until `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, `sanityFetch` returns each feature's fallback data.
  Dev, CI and E2E all run without a CMS.

## Booking requests (variant A)

Requests are sent to staff. No slot booking happens on the site.

- `model/booking-request.schema.ts`: one Zod schema, used by the client for instant feedback and by
  the server as the source of truth.
- `model/handle-booking-request.ts`: the use case. Its dependencies are injected
  (`BookingRequestDeps`), so it's tested with fakes.
- `notifiers/`: the `BookingNotifier` interface, with Telegram, email (Resend) and console
  implementations. `create-booking-notifier.ts` is the only place that decides which ones are used
  (from env).
- Upgrading to a third-party widget (variant B) or custom slots (variant C) means a new
  feature/notifier. The form's data model (service id, doctor id, date, time window) stays the same.

## Adding a feature

1. `src/features/<name>/` with an `index.ts` exporting the public API.
2. CMS content? Add `cms/<type>.schema.ts` + `cms/index.ts`, register the types in
   `src/studio/sanity.config.ts`, and add a `'use cache'` query in `api/` with fallback data.
3. Compose it in a route under `src/app/(site)/…`.
4. Tests next to the code; an E2E spec in `tests/e2e/` for user-facing flows.
5. `pnpm check && pnpm test:e2e`.
