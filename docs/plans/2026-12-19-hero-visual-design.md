# Home hero visual — design (approved 2026-12-19)

## Problem

The right side of the home hero is a striped `PlaceholderImage` ("Фото: лікар з пацієнтом"). Its caption is hidden behind a floating card, so it reads as an empty box. The card promises "1 день від консультації до діагнозу", and the clinic never confirmed that. There are no clinic photos yet.

## Decision

- **New `HeroVisual`** (`src/features/home/components/hero-visual.tsx`) replaces the placeholder in `home-hero.tsx`. The panel keeps its shape; between 640 and 1023px it is 16:10 (was 4:5) so the artwork does not float in a 900px-tall box.
  - A soft sand panel with 2–3 thin gold SVG arcs that echo the logo ring.
  - The round bones artwork from the logo in the centre: hip, spine, knee, no lettering. It reuses the favicon crop of the 720px logo raster (512px, near the source resolution), keeping the white circle and navy ring, because cutting cream bones off white gives rough edges. It's about 360px wide on desktop and smaller on phones.
  - `next/image` with a static import, `alt=""` (decorative) and `preload`, since it's the likely LCP element.
- **Theme token `--gold`** (#b08a52, the logo gold) in `globals.css`, for later navy/gold recolouring.
- **Card:** «За е-направленням» plus "від сімейного лікаря — запишіться телефоном або в Instagram". It makes no unconfirmed promises (not "1 день", not "безоплатно").
- **Region chips:** `RegionChips` uses the head-to-toe order (`sortRegionsForBodyMap`) so it matches the body map.
- **Photos later:** only the contents of `HeroVisual` change. No photo prop is built now (YAGNI).

## Rejected

- **Abstract shapes:** they say nothing about this clinic.
- **Facts panel:** too much text next to an already wordy left column.
- **Bones cut out of the white background:** rough edges.

## Risks and undo

- **Raster art:** the artwork looks slightly soft on big retina screens. A vector logo from the clinic (already requested) fixes it.
- **Repeated logo:** the hero repeats the header logo. If it reads as too much, scale it down.
- **Undo:** revert the hero and `hero-visual.tsx`. `PlaceholderImage` is untouched and still used on the contacts page.

## Open questions

- Does the clinic really do the exam, ultrasound and X-ray in one day? If confirmed, the claim could come back.
- The hero photo is pending the photoshoot.
