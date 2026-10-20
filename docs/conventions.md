# Conventions

Rules marked 🔒 are enforced by ESLint (`pnpm lint`). Most of them auto-fix with `pnpm lint:fix`.

## Conditional rendering 🔒

```tsx
// ✅
{
  isOpen && <Menu />
}
{
  items.length > 0 && <List items={items} />
}
{
  !!user && <Greeting name={user.name} />
}
{
  isPending ? "Надсилаємо…" : "Надіслати"
} // ternary is fine when BOTH branches render

// ❌
{
  isOpen ? <Menu /> : null
} // → auto-fixed to {isOpen && <Menu />}
{
  user ? null : <Login />
} // → auto-fixed to {!user && <Login />}
{
  items.length && <List />
} // renders "0" when empty
{
  label && <p>{label}</p>
} // renders "" — use !!label
```

- The left side of `&&` must be a **boolean**. A comparison (`> 0`, `!== undefined`) is preferred
  over `!!` when it reads better.
- To skip a whole component, use an early `return null` (or a plain `return <X />` for one
  alternative) before the main JSX.
- Implemented by the local plugin in `eslint/conditional-rendering.mjs` (type-aware).

## React 19

- **Server Components by default.** Add `"use client"` only to the interactive leaf that needs
  state, effects or browser APIs, never to a whole page.
- **Forms = Actions.** `<form action={…}>` + `useActionState` for result state, `useFormStatus` /
  `useOptimistic` where useful. Validate with the shared Zod schema on the client and again on the
  server. See `features/booking-request/hooks/use-booking-request-form.ts`.
- **`ref` is a prop.** Don't use `forwardRef`; declare `ref` in props (`ComponentProps<"input">`
  already includes it).
- **Context:** render `<ThemeContext value={…}>` directly (no `.Provider`), and read it with
  `use(Context)`.
- **No `useEffect` for data fetching or derived state.** Fetch in Server Components, derive during
  render. Effects are only for syncing with external systems.
- **React Compiler is on:** don't add `useMemo` / `useCallback` / `memo` by default, only with a
  measured reason.
- **Metadata** goes through the Next.js Metadata API (`export const metadata` / `generateMetadata`),
  never `<head>` tags.
- **Cache Components:** CMS reads are `'use cache'` functions with `cacheTag` + `cacheLife`.
  `new Date()`, `Math.random()` and similar fail the prerender. Put them in a client component, or
  behind `<Suspense>` with `await connection()`.

## SOLID & separation of concerns

| Principle                 | In this codebase                                                                                                                                                                                                  |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **S**ingle responsibility | One component per file 🔒. The server _container_ fetches data (`BookingRequestSection`); the _presentational/client_ component renders (`BookingRequestForm`). Logic lives in `model/` and `hooks/`, not in JSX. |
| **O**pen/closed           | Extend through composition (`children`, slots) and `cva` variants, not boolean-flag props. `FormField` takes any control as `children`.                                                                           |
| **L**iskov substitution   | Wrappers accept and forward the props of the element they wrap (`ComponentProps<"button">`, `ComponentProps<typeof SelectTrigger>`), so they can replace the native element.                                      |
| **I**nterface segregation | Props are narrow: pass `{ id, title }[]`, not whole CMS documents. Feature `index.ts` exports only what consumers need.                                                                                           |
| **D**ependency inversion  | Use cases depend on interfaces (`BookingNotifier`, `BookingRequestDeps`). Concrete SDKs (Resend, Telegram) are wired in one factory/composition root (`actions/…`, `create-booking-notifier.ts`).                 |

Signs a component needs splitting: more than ~150 lines, more than one `useState` cluster, data
fetching mixed with markup, or a prop that toggles between two different layouts.

**Rule of two:** keep a helper or component inside its feature. Move it to `shared/` when a second
feature needs it.

## TypeScript

- `strict` + `noUncheckedIndexedAccess`; typed linting with `typescript-eslint` strict-type-checked 🔒.
- Use `import type` for types 🔒.
- Derive types from schemas (`z.output<typeof schema>`) instead of duplicating them.
- No `any`. When unavoidable, narrow `unknown` with a type guard or Zod.

## Naming & files

- Files: `kebab-case.ts(x)`. Components: `PascalCase`. Hooks: `use-thing.ts` exporting `useThing`.
- **Named exports only** 🔒, except Next.js route files (`page`, `layout`, …) that require default exports.
- Function declarations for components 🔒 (`export function SiteHeader() {}`).
- Tests sit next to the code: `thing.ts` → `thing.test.ts`.

## Styling

- Tailwind utilities. Design tokens (colours, radius, fonts) are CSS variables in
  `src/app/globals.css` and get swapped when the brand arrives.
- Mobile-first: write base styles for 375px, then `md:` (768) and `lg:` (1024+).
- `cn()` from `@/shared/lib/utils` for conditional classes; `cva` for component variants.
- `src/shared/ui/*` is generated by `pnpm dlx shadcn@latest add <name>`. Restyle through tokens;
  don't refactor it to house style, so upstream updates stay diffable. After adding a component,
  run `pnpm format` and check that imports point at `@/shared/lib/utils`.

## Accessibility

- Every input has a `<label>`, and errors are linked with `aria-describedby` (`fieldA11yProps`).
- Interactive elements are real `<button>` / `<a>` elements, and icons are `aria-hidden`.
- axe runs in E2E. Lighthouse requires accessibility ≥ 95.
