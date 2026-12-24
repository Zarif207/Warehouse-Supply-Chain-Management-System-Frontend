# Brand — <project name>

Written once per project by reading its theme files; every variation round reuses it instead of re-reading code.
Update it when the owner locks something that changes the taste (new background, new font).

## Tokens (copy exact values from the project)
- Background: `#0A0A0A` + `public/tile.svg` (5×5 foam tile)
- Surface / card: `rgba(20,20,22,.9)`, border `1px solid rgba(255,255,255,.1)`, radius 22px
- Text: `#f4f4f5`, muted `rgba(244,244,245,.62)`
- Accent: `#17c9f0` (cyan)
- Fonts: headings Space Grotesk 600, body Inter, labels Space Mono (uppercase, letter-spacing .14em)
- Theme: dark only / light only / both

## Assets the variations may use
- Logo: `…/logo-mark.svg`; icons: `…`; photos: `…` (copy into `<root>/assets/` before use)

## Content sources (never invent)
- `src/config/content.ts`, `src/data/*.ts`, `CONTEXT.md` …

## Taste (from the owner's earlier picks)
- Clean, calm, generous spacing; no clutter, no fake numbers or badges.
- Already locked: <section → variant name>, … New variations must sit in the same family.
- Dislikes: <e.g. solid black bars, long names next to the logo, light themes>.
