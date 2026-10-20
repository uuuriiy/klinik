# Klinik

Website for an orthopedic & rehabilitation clinic. Next.js 16 + React 19 + Sanity CMS.

## Getting started

Requirements: Node 24+, pnpm 10 (`corepack enable && corepack prepare pnpm@10 --activate`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev                          # http://localhost:3000
```

The site runs without any keys: CMS content falls back to local data, and booking requests are
logged to the console (`NOTIFIER_MODE=console`).

### Connect Sanity

```bash
pnpm dlx sanity@latest login
pnpm dlx sanity@latest init --bare   # create a project, note the project id
```

Set `NEXT_PUBLIC_SANITY_PROJECT_ID` in `.env.local`, add `http://localhost:3000` as a CORS origin
(with credentials) in the Sanity project settings, and open http://localhost:3000/studio.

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
