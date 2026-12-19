# Redesign the «Де болить?» body map — design (approved 2026-12-19)

## Context

The «Де болить?» section on the home page (and /services) lets patients pick a body region. Today:

- The figure is a crude stick figure with floating arms.
- The dots have no labels, sit on alternating sides, the pelvis and hip dots overlap, and the knee dot sits too low.
- Phones don't see the figure at all.
- The list is in CMS order, not top-to-bottom, and its rows don't look clickable.

The user chose a full redesign with:

- a smooth silhouette,
- labels on the figure,
- the figure shown on phones too.

The goal is that a patient sees where it hurts and gets to the right region page in one tap.

## Design

**Figure:** a new hand-drawn SVG silhouette, front view, filled with a theme token (`text-foreground/10–15`) so it follows a later navy/gold recolour. The arms join the torso and the joints are where they really are. The SVG stays `aria-hidden`.

**Labelled hotspots** are an HTML overlay positioned in % over the SVG, so the labels are real text that scales with the figure:

- Each hotspot is a dot, a thin leader line and a label (`region.shortTitle`).
- Labels zig-zag from top to bottom so they never collide: shoulder L, elbow/hand R, pelvis L (centre of pelvis), hip R (hip joint), knee L, foot/ankle R.
- Each label is a `Link` to the region page, `tabIndex={-1}` inside an `aria-hidden` wrapper. The list stays the single keyboard and screen-reader path, as today.

**Highlighting:** hovering or focusing a list row highlights its dot and label. Hovering a label highlights its row. The `active` state stays as in `BodyMap`.

**List:**

- Rows are sorted head-to-toe by hotspot position. Regions without a hotspot go last, so a new CMS region never disappears.
- Each row gets a chevron/arrow icon (lucide `ArrowRightIcon` or `ChevronRightIcon`) so it looks clickable.

**Layout:**

- **lg (1024px) and up:** figure left, list right. Tablets get the stacked layout (changed during build: the figure was too small in the narrow tablet column).
- **Under 1024px:** a smaller figure, about 300px tall, sits above the list. Its labels are tappable links, about 44px tall.

Logic stays out of JSX, per the project's conventions:

- hotspot coordinates, label side and the sort go in `model/`;
- one component per file.

## Rejected

- **Skeleton line-art:** harder to draw well, and looks more clinical.
- **Icon cards with no figure:** loses the "point where it hurts" idea.
- **Numbered dots or tooltips:** both make patients decode which dot is which, which is today's problem.
- **Stock illustration:** licensing, and it wouldn't line up with the hotspots.

## Files

- `src/features/services/model/body-map-hotspots.ts` (new): `HOTSPOTS` record `{ x, y, side }` in % of the figure, keyed by slug, and `sortRegionsForBodyMap(regions)`.
- `src/features/services/model/body-map-hotspots.test.ts` (new): unit test of the sort.
- `src/features/services/components/body-map.tsx`: client component, owns `active`, composes the two parts below.
- `src/features/services/components/body-figure.tsx` (new): silhouette SVG plus the label overlay.
- `src/features/services/components/body-map-list.tsx` (new): list rows with the arrow.
- `src/features/services/components/body-map.test.tsx` (new): one link per region in the list, in head-to-toe order. A region with no hotspot is still listed. Hovering a row marks its label active.
- The callers `home-body-map.tsx` and `services-hub.tsx` stay unchanged.
- `docs/plans/2026-12-19-body-map-design.md`: copy this design there as the first implementation step. It wasn't written during planning, because plan mode only allows this file.

Reuse:

- `regionHref` from `src/features/services/lib/routes.ts`
- `cn` from `src/shared/lib/utils.ts`
- the `RegionSummary` type (`shortTitle` already exists)

## Risks

- **Silhouette quality:** a hand-drawn path may look off. Iterate with screenshots. If it still looks amateurish, stop and ask the user for a CC0 or designed asset rather than ship it.
- **Label collisions at 375px:** handled by the zig-zag sides and short labels. Check at 375, 768 and 1280.
- **Undo:** the change is limited to `services/components` and `model`, so a revert is clean.

## Verification

1. Run `pnpm check` (lint, typecheck, unit and component tests) and `pnpm build`.
2. Take Playwright screenshots of `/` and `/services` at 375, 768 and 1280 against the running dev server. Check:
   - the dots are on the right joints,
   - no labels overlap,
   - hover syncs the list and the figure.
3. Run `pnpm test:e2e`. The existing axe checks on home should stay clean.
4. Don't commit; ask the user.
