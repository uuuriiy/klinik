# Home «Від консультації до операції»: consultation booking tile

## Problem

The home services section is a bento grid. The first CMS service (Консультація) takes a 2×2 tile, but the
card has only an icon at the top and text at the bottom, so on desktop it shows as a large empty green block.
The tile's CMS highlight «Діагноз у день звернення» is also an unconfirmed same-day claim, like the «1 день»
claim already removed from the hero.

## Decision

Turn the large tile into a **consultation booking tile**: it is the entry point to treatment, so the biggest tile
on the page books it.

- **Selection by slug.** A helper in `home/model` splits the services into the `consultations` service and
  the rest. The tile does not depend on CMS order. If there is no consultation, the section falls back to a plain
  grid of equal cards and never shows an empty tile.
- **`HomeConsultationCard`** (a new home component) stays green and 2×2 on desktop. Top to bottom:
  1. icon, then the eyebrow «Почніть з консультації»;
  2. the title, linking to the service page;
  3. three check-marked points, as divided rows, written in code in `home/model/home-content.ts`:
     - «Огляд і функціональні тести суглоба»
     - «УЗД на прийомі, якщо потрібно»
     - «Пояснення і письмовий план лікування»

     None of them claims "same day";

  4. actions: `BookButton` «Записатися» (booking page) and a phone link from `siteConfig`.
- The tile is no longer a whole-card link, so that it doesn't nest buttons inside a link. The title is the link.
- Neither the CMS highlight pill nor the CMS summary is shown on the tile. The summary repeated the points and
  carried the unconfirmed «УЗД суглоба в день звернення». The points and a larger title fill the tile instead.
- The other services keep `ServiceCard`. The four remaining cards fill the 2×2 area to the right; a fifth
  service starts a new row. On phones the tile is the first full-width card, with the buttons stacked.
- Small-card fix: the highlight pill becomes `rounded-xl` with `text-balance`, so a wrapped two-line pill looks
  tidy. This also affects `/services`.

## Rejected

- **Shrink to a normal card or strip:** solves the empty space but loses the emphasis on the first step.
- **Decorative artwork:** cheapest, but adds nothing to read or do.
- **New Sanity field for the points:** a schema, query and re-seed change, for three lines a developer can
  edit. Home already hard-codes `WHY_US` and `PATIENT_PATH`.
- **Reusing the CMS `facts`:** they contain unconfirmed and contradictory claims («УЗД у день звернення»,
  «Направлення не потрібне» against the site's «За е-направленням»).

## Rollout and undo

Code only: `home/` plus a one-line class change in `services/components/service-card.tsx`. No CMS or schema
change. Undo is a clean revert.

## Testing

- Unit test of the split helper: found by slug, the rest keep their order, no consultation means none featured.
- Component test of the tile: title links to `/services/consultations`, «Записатися» links to the booking page,
  the phone link uses `tel:`, and no interactive elements are nested.
- `pnpm check`, `pnpm build`, e2e with axe on the production build, screenshots at 375, 768 and 1280.

## Risks

- If the `consultations` slug is renamed in Studio, the section falls back to the equal grid (safe, but
  without the tile).

## Open questions for the clinic (CMS content)

- Confirm or replace the card claims: «Діагноз у день звернення», «Додому через 1–2 дні», «Перші кроки вже
  наступного дня», «20 хвилин, без госпіталізації».
- The consultation's facts say «Направлення: не потрібне», but the site says appointments need an
  e-referral. Which is correct?
- Pre-selecting the service on the booking form is out of scope; the form has no such parameter yet.
