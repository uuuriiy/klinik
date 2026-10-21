# Klinik

Website for an orthopedic & rehabilitation clinic. Next.js 16 + React 19 + Sanity CMS.

## Getting started

Requirements: Node 24+, pnpm 10 (`corepack enable && corepack prepare pnpm@10 --activate`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev                          # http://localhost:3000
```

All content comes from Sanity (`.env.example` already points at the project). Booking requests are
logged to the console until notifications are configured (`NOTIFIER_MODE=console`).

### Sanity

```bash
pnpm exec sanity login                                          # once
pnpm exec sanity cors add http://localhost:3000 --credentials   # once per origin
pnpm seed                                                       # only for an empty dataset
```

The Studio runs inside the app at http://localhost:3000/studio. `pnpm seed` loads the sample
content from `scripts/seed/content/` and never overwrites documents edited in the Studio.

### Enable booking notifications

Set `NOTIFIER_MODE=live` plus Telegram (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) and/or email
(`RESEND_API_KEY`, `BOOKING_EMAIL_FROM`, `BOOKING_EMAIL_TO`). A request counts as delivered if at
least one channel succeeds.

## Scripts

| Command                                  |                                                                |
| ---------------------------------------- | -------------------------------------------------------------- |
| `pnpm dev` / `pnpm build` / `pnpm start` | Next.js                                                        |
| `pnpm check`                             | lint + typecheck + unit tests                                  |
| `pnpm lint` / `pnpm lint:fix`            | ESLint (architecture and conditional-rendering rules included) |
| `pnpm format` / `pnpm format:check`      | Prettier                                                       |
| `pnpm test` / `pnpm test:coverage`       | Vitest                                                         |
| `pnpm test:e2e`                          | Playwright: mobile 375, tablet 768, desktop 1280 + axe         |
| `pnpm lhci`                              | Lighthouse CI against the production build                     |

## Docs

- [Architecture](docs/architecture.md): feature-based structure, import rules, data flow
- [Conventions](docs/conventions.md): React 19, SOLID/SoC, conditional rendering, styling
- [Testing](docs/testing.md): test pyramid and guidelines
