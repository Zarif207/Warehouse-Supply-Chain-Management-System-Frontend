# Brand — StockFlow (public website)

Written once by reading `src/app/globals.css`, `src/app/layout.tsx` and the landing sections. Every variation
round reads this file instead of the codebase. Update it when a lock changes the taste.

Note: the **app** (signed-in product) uses the Airbnb-derived pink `#ff385c`. The **public website** uses its
own red, `--color-site`. These variations are website work, so they use the site palette.

## Tokens (exact values from `src/app/globals.css`)

- Site red: `#ee0000` (`--color-site`), pressed `#c50000`, tint `#f7d4d6`
- Amber: `#fbbf24`, deep `#f59e0b`
- Night (dark hero background): `#0f0f11`; ink `#222222`
- Wash (soft green-grey panel): `#eef2e8`
- Canvas `#ffffff`, surface-soft `#f7f7f7`, surface-strong `#f2f2f2`
- Text: ink `#222222`, body `#3f3f3f`, muted `#6a6a6a`, muted-soft `#929292`
- Borders: hairline `#dddddd`, hairline-soft `#ebebeb`, border-strong `#c1c1c1`
- Radius: xs 4 · sm 8 · md 14 · lg 20 · xl 32 · pills `999px`
- Elevation (only one tier): `0 0 0 1px rgb(0 0 0/2%), 0 2px 6px rgb(0 0 0/4%), 0 4px 8px rgb(0 0 0/10%)`
- Type: **Figtree** 400/500/600/700 (`next/font`). Website scale: hero `clamp(40px,5vw,64px)` / 1.08 / -0.02em
  / 700; section `clamp(30px,3.4vw,48px)`; lead 19px/1.55; caption 14px; caption-sm 13px
- Signature textures: `.site-dots` (red dots, 1px, 26px grid, 16% alpha), `.site-underline` (hand-drawn red
  stroke under a phrase), `.site-mark` (tint highlighter behind text)
- Motion: `animate-rise` (18px up, 0.9s), `animate-float` (±9px, 4.5s), marquee 46s; all off under
  `prefers-reduced-motion`
- Theme: website hero is currently **dark**; light sections below it. Both are allowed.

## Assets the variations may use

`design-reference/assets/` (copied from `public/website/`): `overview.svg` (animated supply chain: factory →
truck → warehouse → conveyor + scanner → van → shop), `stock-check.svg`, `approvals.svg`, `warehouses.svg`,
`spikes.svg`, `recall.svg`, `pricing.svg`.

The live hero's right side is a **three.js scene** (`Scene3D name="hero"`, an isometric warehouse with racks, a
conveyor and two dock vehicles). A static sheet cannot run it, so image-led variants stand in with
`overview.svg` or a flat CSS rack. Whatever wins keeps the 3D scene in the real build.

## Content sources (never invent)

- `src/modules/public/landing/sections/HeroSection.tsx` — eyebrow, h1, lead, both CTAs, the three proofs, the
  three dock chips
- `trialDays` is a prop (currently renders as 30); plans come from `GET /api/v1/plans`
- Routes: "Start free trial" → `/register-company`, "Explore the live demo" → `/login`
- `docs/design/artboards/Home.dc.html` is the approved canvas artboard; `docs/design/README.md` is the index

## Inspiration sources (round 2, 2026-12-25)

Found on Behance (`behance.net/search/projects/logistics landing page`). Traits borrowed, never layouts or
assets; the images themselves were not copied into this repo.

| Project | Trait taken |
|---|---|
| Obra — Logistics & Transport Website | Oversized wordmark bleeding off the frame; thin grid; corner meta labels |
| Logistics Automation Platform (BTL) | Product inside a browser/device frame; trust row under the CTAs |
| Syntrex — Logistics Website | Saturated brand-colour field with the product floating on it as a white card |
| VAYAX — Logistics Website | Outlined wordmark overlapping the screen; full-bleed scenery |
| S CARGO — logistics website | Ghost type behind a dark device on a colour field |
| Brava Logistics | Diagonal colour split |

Dribbble could not be used: it serves a human-verification challenge to automated browsers.

## Taste (owner's words)

- 2026-12-24: "absolutely clean and looks really good… so I can stand myself out." Clean and distinctive, not
  loud. No clutter, no invented metrics, no stock-photo gloss.
- Already locked: _(nothing yet)_
- Dislikes: _(none recorded yet)_
