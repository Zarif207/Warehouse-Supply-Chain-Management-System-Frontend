# Brand — StockFlow

Written once from the project's own theme files (`src/app/globals.css`, `.ai/rules/design-system.md`,
`.ai/PROJECT-CHOICES.md`, `docs/design/README.md`). Every variation round reads this file, not the code.

> The brief expected this file and `design-reference/hero/v1/` to exist. Neither was in the repository or on any
> branch, so this file was derived from the sources above and the hero reference is the home page hero that is
> already built on `development` (`src/modules/public/landing/sections/HeroSection.tsx`).

## Tokens (exact values from the project)

| Token | Value | Use |
|---|---|---|
| primary / active / disabled | `#FF385C` / `#E00B41` / `#FFD1DA` | the one main action on a screen; the disabled tint doubles as the light pink wash |
| ink / body | `#222222` / `#3F3F3F` | headings and main text, active sidebar pill / paragraph text |
| muted / muted-soft | `#6A6A6A` / `#929292` | secondary text / placeholders, group labels |
| canvas / surface-soft / surface-strong | `#FFFFFF` / `#F7F7F7` / `#F2F2F2` | cards / page background / neutral controls |
| hairline / hairline-soft / border-strong | `#DDDDDD` / `#EBEBEB` / `#C1C1C1` | card borders / row dividers / secondary button border |
| error / soft / strong | `#EE0000` / `#F7D4D6` / `#C50000` | validation, blocked, overdue |
| success / soft / border | `#067647` / `#ECFDF3` / `#ABEFC6` | done, delivered, paid |
| amber (site) | `#FBBF24`, `#F59E0B`; text `#B54708` on `#FFFAEB` | waiting, expiring, low stock |
| luxe | `#460479` | the AI assistant only |
| site red | `#EE0000` | the public website only, never inside the app |

- **Type:** Figtree 400 / 500 / 600 / 700. Page title 28, section 20, card title 16, body 14–16, label 13, badge 11–12.
- **Radius:** 8 controls, 14 cards, 20 sheets and dialogs, full for pills.
- **Elevation:** one tier only: `0 0 0 1px rgb(0 0 0/2%), 0 2px 6px rgb(0 0 0/4%), 0 4px 8px rgb(0 0 0/10%)`. Cards rest flat on a hairline.
- **Focus:** 2px ink outline, 2px offset. No glow.
- **Controls:** 44px high in the app, 56px inputs on sign-in pages, 56–64px targets on warehouse phones.
- **Light theme only.** Dark appears in the public hero, sign-in side panels and the scanner camera view.

## Assets the variations use

- Logo mark: the white flow arrow and pixel on a `#FF385C` rounded square, wordmark "StockFlow" in Figtree 700.
- Line icons: 24px grid, 1.8 stroke, round caps (the sidebar set in `docs/design/artboards/Sidebar.dc.html`).
- Illustrations: `public/website/*.svg` (isometric yard, stock check, approvals, warehouse) and `public/auth/warehouse-login-fallback.jpg`.
- Hero vocabulary: ink background with a fine dot grid, pill badge with a dot, pink-tinted second line, floating white chips.

## Content sources (never invent)

1. The worked example (business flow, section 1.4) leads every screen: **City Traders** buys from **Fresh Foods** and
   sells to **Karim Store**. Mango juice `MJ-250`, bought at BDT 50, sold at BDT 70, warehouse Dhaka `DHK`,
   batch `MJ-2412`, shelf `A-01-03`, orders `PO-1071` and `SO-5531`, invoice `INV-5531`. Sadia manages, Jamal is staff.
2. Rows around it come from `mock-data/`, the sample data the backend generates for the same City Traders.
3. Field names come from the backend's OpenAPI contract.

Money is written `BDT 4,500`. Quantities are pieces. Dates read `Fri 18 Dec`.

## Taste

- Calm, warm, generous spacing. White cards on soft grey, thin dividers, one pink action per view.
- Say what happens next in plain words: "Send for approval", not "Submit".
- Status is always a word with a colour, never colour alone.
- Numbers that matter are large and right-aligned in tables.
- **Dislikes:** heavy shadows, gradients in the app, more than one pink button in a view, uppercase shouting labels,
  icon-only actions without a name, zeros without meaning in empty states, decorative charts.
