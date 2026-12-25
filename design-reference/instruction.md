# Design reference — instruction

Every row below is a design the owner picked from rendered variations. The PNG is the pixel truth, the spec says
where it goes and where content comes from, and the source holds the exact HTML/CSS that produced the PNG.
Project tokens and taste rules: `brand.md`.

<!-- table -->
| # | Section | Variant | Reference | Spec | Source |
|---|---|---|---|---|---|
| 01 | ~~hero-render~~ *superseded by 02* | 9 — Wash card, raised object | `reference/hero-render-9.png` | `sections/01-hero-render.md` | `source/hero-render-variants.mjs` |
| 02 | hero-full | 6 — Oversized red stop | `reference/hero-full-6.png` | `sections/02-hero-full.md` | `source/hero-full-variants.mjs` |
<!-- /table -->

**Hero: build row 02 only.** Row 01 locked the card family four rounds earlier and row 02 is the same hero
carried forward and finished — building both would write the section twice, and row 01's spec still says not
to touch `scenes.ts`, which row 02 corrects. The self-contained hand-off for the hero is
`hero/v1/` (reference, spec, source, scene stills and the renderer, with a README). Row 02's spec and
`hero/v1/spec.md` are the same document.

## Copy-paste prompt (give this to the implementing agent, one session, unattended)

```
Implement the locked designs listed in design-reference/instruction.md, in table order, one commit per row.
For each row read design-reference/brand.md, the row's spec file, its reference PNG and its source file. The PNG is the
pixel truth; the source has the exact values; the spec says which files to touch and where real content comes
from. Never invent copy, numbers, links or icons: use the project's own data. Do not build anything that is not
in a spec. After each row run typecheck + lint (and a screenshot compare if a browser is allowed here), fix your
own errors, commit, then continue without asking. When done, write design-reference/REPORT.md: per row, files changed,
checks run, what was not verified, open questions. Then stop.
```
