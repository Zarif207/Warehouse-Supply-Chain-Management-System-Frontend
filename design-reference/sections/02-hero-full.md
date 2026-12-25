# 02 — hero-full: variant 6 "Oversized red stop"

Locked 2026-12-25. Pixel target: `reference/hero-full-6.png` (1440×820). Source: `source/hero-full-variants.mjs` → variant 6.
Owner's words: "Oversized red stop — checkmarked on the round 8 sheet. Lock to design-reference/hero/v1."

A full copy of this lock, with the reference PNG and the scene asset beside it, lives in
`design-reference/hero/v1/`. That folder is the hand-off; this file is the index entry.

## Where it goes
- **Edit** `src/modules/public/landing/sections/HeroSection.tsx` — the whole section is replaced by the
  card layout below. The section wrapper stops being `site-dots bg-ink text-canvas`; it becomes the
  light wash (`#eef2e8`) with a white rounded card inside it.
- **Edit** `src/modules/shared/scene3d/scenes.ts` — **only** the `hero` builder. Its floor slab is
  currently `paint.road`; the hero needs its own light slab and a wider default zoom.
  - `root.add(box([16, 0.3, 11], paint.road, ...))` → a hero-only colour (`0xffffff`, or
    `paint.floor` `#e7e3da` if pure white reads too weightless).
  - returned `zoom: 6.2` → `5.8`.
  - **Do not change `paint.road` itself.** It is shared by `journey`, `dock`, `racks`, `pack`,
    `transfer`, `tiers` and `deliver`; editing the token re-skins all seven. Add the colour inline in
    the `hero` builder, or add a new `paint.heroFloor` key and use it only there.
- **Do not touch** `engine.ts` or `parts.ts`. The camera, lights and geometry are unchanged.
- **Do not touch** any other scene in `scenes.ts`.

## Content
Every string is already in `HeroSection.tsx` and stays byte-identical:

| Slot | Source |
|---|---|
| Eyebrow | `"Warehouse and supply chain, live"` — unchanged, but moves into the right column |
| Headline | `"From supplier to doorstep,"` + `"every case in sight"` + a red `.` |
| Lead | the existing two-sentence paragraph, unchanged |
| Primary CTA | `<SiteButton href="/register-company">Start free trial</SiteButton>` |
| Secondary CTA | `<SiteButton href="/login" tone="white">Explore the live demo</SiteButton>` |
| Chip | `chips[2]` — `"Dock 2 · van loading parcels"` |
| Object | `<Scene3D name="hero" label="A warehouse with racks, a conveyor and two vehicles at the docks" />` |

**Removed from the shipped section** — both deliberate, both confirmed by the owner:
- the `{trialDays}-day free trial` line. If `trialDays` has no other consumer in this file, delete the
  prop/const too rather than leaving it unused.
- the three-item `proofs` row (`3 numbers` / `Expiry first` / `Every change`). It has no home in this
  layout. **Open question for the owner:** accept the loss, or re-home the row in the section below.
  Until that is answered, keep the `proofs` array in the file and leave it unrendered with a one-line
  comment, so nothing is silently lost.

The headline's `<span class="site-underline">` disappears — the red full stop replaces it. The red is
`text-site-tint`'s source colour `#ee0000`; use the token, not the hex.

`../assets/hero-scene.png` in the markup is **a still for the sheet only**. In the app that slot is the
live `<Scene3D name="hero" />`. Never ship the PNG.

## Behaviour and states
- **Scene** — unchanged from today: `Scene3D` mounts the canvas, `IntersectionObserver` pauses it
  off-screen, and `prefers-reduced-motion` freezes it at `time = 2`. The reference PNG is that exact
  frozen frame, so a reduced-motion user sees the reference.
- **Buttons** — whatever `SiteButton` already does. No new states.
- **Eyebrow pill and chip** — static. The chip keeps its three-layer shadow; it is not a live status.
- **Card** — no hover, no lift. It is a surface, not a control.

## Responsive
- **≥1280px** — as the reference: card grid `1.1fr .9fr`, gap 36px, 52px side padding, headline 50px,
  scene column 560px tall, eyebrow pill absolutely placed at the card's top right, chip at the scene's
  bottom left.
- **1024–1279px** — same two columns; headline drops to ~40px, card padding to 36px, scene to ~460px.
  Line 1 of the headline must still fit on one line; if it does not at the real font, drop the headline
  further rather than letting it wrap to three lines.
- **<1024px** — single column, card padding 28px, order: eyebrow (back in flow, above the headline,
  not absolute), headline, lead, buttons, then the scene at ~320–380px. Buttons go full-width and stack.
  The chip moves to the scene's bottom centre or is hidden; do not let it overhang the card.
- **The two-line headline break is not enforced with `nowrap`.** At desktop the column is wide enough
  that it breaks after `"doorstep,"` on its own. Below `lg` it must be allowed to wrap freely — a
  `white-space: nowrap` that survives to mobile will overflow the viewport. If the break needs help at
  desktop, scope it: `lg:[text-wrap:balance]` or an `lg:`-only `<br>`, never a global one.
- The section's fixed `height:820px` is a sheet artefact. In the app use min-height plus padding so the
  card grows with its content.

## Acceptance
- [ ] Matches `reference/hero-full-6.png` side by side at 1440px (spacing, sizes, colours within ±2px).
- [ ] Uses the project's tokens from `brand.md`, not new hard-coded colours where a token exists.
- [ ] Typecheck and lint pass.
- [ ] The object slot is `<Scene3D name="hero" />`, not an image.
- [ ] `paint.road` is unchanged; the other seven scenes look exactly as they did.
- [ ] The headline is two lines at ≥1024px and wraps freely below it — checked at 390px with no overflow.
- [ ] No `{trialDays}-day free trial` line anywhere in the section.

<!-- exact -->
## Exact markup and CSS (from the source, translate to the project's stack)

```html
<section class="sec"><div class="card">
  <div class="col l">
    <h1>From supplier to doorstep,<br>every case in sight<span class="st">.</span></h1>
    <p class="lead">Purchase orders, receiving, shelves, picking, transfers and delivery in one system. The batch that expires first ships first, and the reorder planner warns you before shelves go empty.</p>
    <div class="btns">
      <a class="btn fill" href="#">Start free trial</a>
      <a class="btn ghost" href="#">Explore the live demo</a>
    </div>
  </div>
  <div class="r">
    <p class="eyebrow "><i class="dot"></i>Warehouse and supply chain, live</p>
    <img class="scene" src="../assets/hero-scene.png" alt="">
    <span class="chip"><i></i>Dock 2 · van loading parcels</span>
  </div>
</div></section>
```

```css
/* shared */
*{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:#222222;background:#ffffff}
    h1{font-size:46px;font-weight:700;line-height:1.06;letter-spacing:-.026em}
    .lead{font-size:17px;line-height:1.55;max-width:33em;color:#3f3f3f}
    .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:500;border:1px solid #dddddd;border-radius:999px;padding:7px 16px;background:#fff;white-space:nowrap;position:absolute;right:0;top:26px;z-index:2}
    .eyebrow.dk{border-color:transparent;background:#0f0f11;color:#fff}
    .dot{width:8px;height:8px;border-radius:999px;background:#ee0000;flex:none}
    .eyebrow.dk .dot{background:#fff}
    .btns{display:flex;gap:12px;align-items:center}
    .btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 26px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}
    .fill{background:#ee0000;color:#fff}
    .ghost{background:#ffffff;color:#222222;border:1px solid #dddddd}
    .ul{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'%3E%3Cpath d='M3 9C45 3 95 2 128 6s52 5 69-1' fill='none' stroke='%23EE0000' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E") 0 100% / 100% 0.3em no-repeat;padding-bottom:.14em}
    .scene{display:block;width:100%;height:100%;object-fit:contain}
    .chip{position:absolute;left:0;bottom:58px;display:inline-flex;align-items:center;gap:8px;background:#fff;color:#222222;border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:#ee0000;flex:none}
    .sec{height:820px;position:relative;overflow:hidden;background:#eef2e8;display:grid;place-items:center;padding:52px 56px}
    .card{width:100%;height:100%;background:#fff;border-radius:30px;box-shadow:0 1px 2px rgb(0 0 0/4%),0 18px 48px rgb(0 0 0/8%);display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:center;padding:0 52px;overflow:hidden}
    .col{display:flex;flex-direction:column;align-items:flex-start;gap:24px}
    .r{position:relative;height:560px;display:flex;align-items:center}
/* this variant */
h1{font-size:50px;font-weight:800;letter-spacing:-.034em}
        .st{color:#ee0000;font-size:1.1em;line-height:0}
```

Fonts: https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap
