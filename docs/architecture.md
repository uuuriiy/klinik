# Architecture

## Layers

```
src/
  app/        Routes only. Thin pages/layouts that compose features.
  features/   Business features. Each one owns its UI, logic, data access and CMS schema.
  shared/     Feature-agnostic building blocks:
                ui/          shadcn primitives (generated — restyle, don't refactor)
                components/  editorial sections: Section, PageHero, StepList, FaqList, CtaBand…
                cms/         Sanity client + reusable schema objects (fact, faqItem…)
                types/       content shapes shared by features (TitledText, Fact, FaqItem…)
                config/, lib/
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

## Features and routes

| Feature           | Routes                                               | Owns                                                             |
| ----------------- | ---------------------------------------------------- | ---------------------------------------------------------------- |
| `home`            | `/`                                                  | Hero ("Що вас турбує?"), stats band, bento, why-us, patient path |
| `services`        | `/services`, `/services/[slug]`, `/regions/[slug]`   | Methods + body regions, body map, region chips                   |
| `doctors`         | `/team`, `/team/[slug]`                              | Team grid, profile, `DoctorsSection` teaser                      |
| `rehabilitation`  | `/rehabilitation`, `/rehabilitation/[slug]`          | Programs and equipment-based therapy                             |
| `news`            | `/news`, `/news/category/[category]`, `/news/[slug]` | Articles (Portable Text), category filter                        |
| `contacts`        | `/contacts`                                          | Details, map, route from the entrance                            |
| `legal`           | `/privacy`                                           | Privacy policy (draft — legal review before launch)              |
| `booking-request` | `/booking` + in-page `#booking`                      | Request form; accepts a preselected service/doctor               |
| `layout`          | all                                                  | Header (CMS-driven mega menu), footer, mobile bar, 404           |

Pages that combine features (a service page shows its doctors) do the composing in the route,
so features never import each other's internals. All content comes from Sanity; there is no local
fallback. Sample content lives only in `scripts/seed/content/` and reaches the site via `pnpm seed`.

### Design system

Warm editorial: paper `background`, forest-teal `primary`, `sand` sections, `clay` accents, and at most
one `Section tone="forest"` band per page. Literata (serif, headings) + Onest (sans, body), both with
Cyrillic. Tokens live in `src/app/globals.css`; swap them when the brand arrives.
`PlaceholderImage` / `DoctorPortrait` mark where original photography goes.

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
- Sanity is required: `src/shared/cms/config.ts` throws if `NEXT_PUBLIC_SANITY_PROJECT_ID` is missing.
  Queries `coalesce` every array to `[]`, so a list an editor leaves empty never crashes a page.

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
   `src/studio/sanity.config.ts`, and add a `'use cache'` query in `api/` (`coalesce` arrays to `[]`).
3. Compose it in a route under `src/app/(site)/…`.
4. Tests next to the code; an E2E spec in `tests/e2e/` for user-facing flows.
5. `pnpm check && pnpm test:e2e`.
