# Hero — v1 (locked 2026-12-25)

Round 8, variant 06 **"Oversized red stop"**. Picked by the owner on the round 8 sheet.

This folder is the hand-off. Everything an implementer needs is here; nothing outside it is required.

| File | What it is |
|---|---|
| `reference.png` | The pixel target, 1440×820. Match this side by side. |
| `spec.md` | Files to touch, content sources, behaviour, responsive rules, acceptance list, and the exact markup + CSS. **Read this first.** |
| `source.mjs` | The spec file the sheet was rendered from. Variant index 6 is the locked one. |
| `round-8-sheet.png` | The ten-variant sheet the pick was made from, for context. |
| `hero-scene.png` | Still frame of the 3D scene, white floor slab, zoom 5.8. **Sheet only — never ship it.** |
| `hero-scene-warm.png` | Same frame on `paint.floor` `#e7e3da`, the fallback if white reads too weightless. |
| `hero-scene.html` | Standalone 1:1 port of `scenes.ts:hero` that produced those stills. Open it with `?floor=white&zoom=5.8` to re-render, or `?floor=warm`, `?t=<seconds>`, `?zoom=<n>` to try other frames. No dev server needed. |

## The three things most likely to be got wrong

1. **The object slot is the live `<Scene3D name="hero" />`, not `hero-scene.png`.** The PNG exists only
   so the layout could be judged without running the app.
2. **The white floor is a hero-only change.** `paint.road` is shared by seven other scenes — change the
   slab inside the `hero` builder, not the token.
3. **The two-line headline is not enforced with `nowrap`.** It breaks after "doorstep," because the
   column is wide enough at desktop. Below `lg` it must wrap freely or it overflows the viewport.

## Still open

- The three-item proofs row (`3 numbers` / `Expiry first` / `Every change`) has no home in this layout.
  Owner to decide: drop it, or re-home it in the section below.
- `trialDays` loses its only consumer when the "30-day free trial" line is removed. Confirm nothing else
  needs it before deleting the prop.

Provenance: round 4 chose the card family, round 5 put the real scene in it and lit the floor, round 6
moved the eyebrow and cut the trial line, round 7 settled the headline on two lines, round 8 chose this
treatment in context. Earlier sheets are in `../../lab/`.
