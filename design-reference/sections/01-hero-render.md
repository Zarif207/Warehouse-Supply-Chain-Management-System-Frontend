# 01 — hero-render: variant 9 "Wash card, raised object"

Locked 2026-12-24. Pixel target: `reference/hero-render-9.png` (1440×820). Source: `source/hero-render-variants.mjs` → variant 9.
Owner's words: "Locked layout 09. Use the existing hero animation (Scene3D name=hero, the running vehicles scene) in the object slot, not the static container render."

## Where it goes
Edit only `src/modules/public/landing/sections/HeroSection.tsx`. The section becomes a wash-coloured
band (`bg-site-wash`) holding one white rounded card; the two existing columns move inside that card.

Do not touch: `src/modules/shared/scene3d/*` (the animation is reused unchanged),
`src/modules/shared/site/SiteButton.tsx`, `src/app/globals.css` — every value needed already has a
token. Drop `site-dots` and `bg-ink text-canvas` from the section: this variant is light.

## Content
Everything already lives in `HeroSection.tsx`; no new copy, no new numbers.

- Eyebrow, `h1` (keep `text-site-tint` on "every case" and `site-underline` on "in sight."), lead
  paragraph, both `SiteButton`s (`/register-company`, `/login`) and `{trialDays}-day free trial`
  stay exactly as they are. The reference PNG shows "30-day" only as a stand-in — keep the prop.
- **The object slot is the existing animation, not the container render.** Render
  `<Scene3D name="hero" label="A warehouse with racks, a conveyor and two vehicles at the docks" />`
  where the reference shows the PNG. `design-reference/assets/container-render.png` is layout
  reference only and ships nowhere.
- Only `chips[2]` ("Dock 2 · van loading parcels") is placed, bottom-left of the scene.
- **This layout drops the 3-proof list** (`3 numbers` / `Expiry first` / `Every change`) and chips
  0 and 1. See Open question below before deleting them.

## Behaviour and states
- Scene: the existing `mountScene` loop — inbound red truck swings in, the amber van loops across,
  conveyor cartons advance, the picker shuttles between racks. It already pauses when off-screen
  (`IntersectionObserver`) and freezes on `prefers-reduced-motion`. Nothing to add.
- Chip keeps `animate-float`; the text column keeps `animate-rise`.
- Card is static: fixed elevation, no hover or press state.
- Buttons keep `SiteButton`'s own hover/focus states.

## Responsive
- `lg` and up: card is a 1fr/1fr grid, ~64px inner padding, scene ~420px tall.
- Tablet: card becomes one column, text first, scene below; inner padding ~40px; `h1` drops to the
  `text-hero` clamp floor.
- Mobile: card goes near full-bleed with a smaller radius (~20px) and ~24px padding; scene `h-90`;
  the chip stays `hidden sm:flex` as it is today; buttons stack full-width.

## Open question for the owner
The locked variant has no proofs row. Either (a) accept the drop and move those three facts to the
next section down, or (b) keep them inside the card under the trial line, which adds ~90px and
needs the scene shortened to match. Confirm before implementing.

## Acceptance
- [ ] Matches `reference/hero-render-9.png` side by side at 1440px (spacing, sizes, colours within ±2px),
      with the live `Scene3D` standing in for the container PNG.
- [ ] Uses the project's tokens from `brand.md`, not new hard-coded colours where a token exists.
- [ ] The 3D scene still pauses off-screen and respects `prefers-reduced-motion`.
- [ ] Typecheck and lint pass.

<!-- exact -->
## Exact markup and CSS (from the source, translate to the project's stack)

```html
<section class="sec h">
        <div class="card">
          <div class="col l">
            <p class="eyebrow "><i class="dot"></i>Warehouse and supply chain, live</p>
            <h1>From supplier to doorstep,<br><span class="">every case <span class="ul">in sight.</span></span></h1>
            <p class="lead">Purchase orders, receiving, shelves, picking, transfers and delivery in one system. The batch that expires first ships first, and the reorder planner warns you before shelves go empty.</p>
            <div class="btns"><a class="btn fill" href="#">Start free trial</a><a class="btn ghost" href="#">Explore the live demo</a></div>
            <p class="trial">30-day free trial</p>
          </div>
          <div class="r"><img class="can " src="../assets/container-render.png" alt=""><span class="chip c3"><i></i>Dock 2 · van loading parcels</span></div>
        </div>
      </section>
```

```css
/* shared */
*{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:#222222;background:#ffffff}
    h1{font-weight:700;letter-spacing:-.022em;line-height:1.06;font-size:58px}
    .lead{font-size:18px;line-height:1.55;max-width:34em}
    .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:500;border:1px solid #dddddd;border-radius:999px;padding:7px 16px}
    .eyebrow.dk{border-color:rgb(255 255 255/.22);background:rgb(255 255 255/.08);color:#f7d4d6}
    .dot{width:8px;height:8px;border-radius:999px;background:#ee0000;flex:none}
    .btns{display:flex;gap:12px;align-items:center}
    .btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 28px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}
    .fill{background:#ee0000;color:#fff}
    .ghost{background:#ffffff;color:#222222;border:1px solid #dddddd}
    .white{background:#fff;color:#222222}
    .ghost-dark{background:transparent;color:#fff;border:1px solid rgb(255 255 255/.32)}
    .ul{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'%3E%3Cpath d='M3 9C45 3 95 2 128 6s52 5 69-1' fill='none' stroke='%23EE0000' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E") 0 100% / 100% 0.3em no-repeat;padding-bottom:.14em}
    .trial{font-size:16px;font-weight:700;color:#ee0000}
    ul{list-style:none}
    .proofs{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
    .proofs b{display:block;font-size:16px;font-weight:600;margin-bottom:4px}
    .proofs span{font-size:14px;line-height:1.43;color:#6a6a6a}
    .can{display:block;width:100%;height:100%;object-fit:contain}
    .chip{display:inline-flex;align-items:center;gap:8px;background:#fff;color:#222222;border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:#ee0000;flex:none}
    .meta{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#929292}
    .dots{background-image:radial-gradient(rgb(248 113 113/16%) 1px,transparent 1px);background-size:26px 26px}
    .tint{color:#f7d4d6}
    .sec{height:820px;position:relative;overflow:hidden}
    .col{display:flex;flex-direction:column;align-items:flex-start}
/* this variant */
.h{background:#eef2e8;display:grid;place-items:center;padding:52px 72px}
        .card{width:100%;height:100%;background:#fff;border-radius:30px;box-shadow:0 1px 2px rgb(0 0 0/4%),0 18px 48px rgb(0 0 0/8%);display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:center;padding:0 64px}
        .l{gap:20px}
        h1{font-size:52px}.lead{font-size:17px;color:#3f3f3f}
        .r{position:relative;height:420px}
        .c3{position:absolute;left:10px;bottom:30px}
```

Fonts: https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap
