---
name: system-x-create-ui-variations
description: Design-before-code for any project (portfolio, personal, agency, client). From an inspiration screenshot, a current screenshot, or raw thoughts, render 8-12 equally strong UI variations of ONE section/component in the project's own brand as a single PNG contact sheet (headless Chrome script, no dev server, few tokens). When the owner picks one, lock it into the project's design reference folder (reference PNG, exact source, per-section spec, instruction.md with a single copy-paste implementation prompt). Use when the user says "give me variations", "create ui variations", "variations of this section", "inspired by this screenshot", "lock this one", "lock 4", or shares an inspiration image for a UI. Never writes app code.
---

# System X: Create UI variations

Goal: the owner chooses with his eyes before anyone codes. Output is images + specs, never app code.

## Hard rules
1. **Equal strength.** Every variant is finished and could win. Never make weak "filler" options to steer the
   choice, never label one as recommended on the sheet. (A short opinion in chat after the sheet is fine.)
2. **Own brand, borrowed ideas.** From an inspiration, take specific traits (background texture, layout rhythm,
   card treatment, motion idea, typography contrast) and re-express them in the project's tokens. Never clone the
   inspiration's layout + look wholesale, never copy its text, logos or images.
3. **Real content only.** Copy, numbers, names, links and images come from the project (content files, data,
   context docs listed in `brand.md`). If a value doesn't exist, use a neutral placeholder and say so in `note`.
4. **Same family as earlier picks.** Read `locked.json` + `brand.md`: new variants sit beside what was locked
   (same tokens, same taste, same dislikes). Different ideas, not different brands.
5. **No app code.** This skill never edits the app. Implementation happens later from `instruction.md`.
6. **Not in a git worktree** (`.claude/worktrees/`): headless Chrome is a browser. Run on the main checkout.

## Folder (the "design reference")
Use the project's existing one if present (`design-reference/`, `docs/redesign/`, `.claude/reference/`).
Otherwise create `design-reference/` at the repo root:
```
design-reference/
  brand.md                       tokens, assets, content sources, taste (written once, reused)
  instruction.md                 index table of locked sections + the copy-paste implementation prompt
  locked.json                    machine list of locks (scripts maintain it)
  source/<section>-variants.mjs  the one file you write per round (HTML/CSS of every variant)
  reference/<section>-<n>.png    locked pixel target (lock script)
  sections/NN-<section>.md       spec per locked section (lock script + 5 short lines from you)
  inspiration/                   screenshots the owner gave (copy them here)
  assets/                        tile/background, logo, icons the variants use
  lab/<section>/sheet-rN.png     every rendered round (drafts; fine to gitignore)
```
Scripts (run from the repo root): `.claude/skills/system-x-create-ui-variations/scripts/` (`render.mjs`, `lock.mjs`). Node 18+ and
Chrome/Edge (or `CHROME_PATH`). No npm install.

## Workflow (token-lean)
**0. Brand, once per project.** If `brand.md` is missing: read only the theme sources (globals.css/tailwind
config, layout fonts, content file names, any existing design docs) and write `brand.md` from
`templates/brand.example.md`. Later rounds read `brand.md` only, not the codebase.

**1. Input.** Inspiration screenshot → copy to `inspiration/`, look at it once, write 3–6 traits to borrow.
Current-UI screenshot → note what stays (content, structure) and what the owner dislikes. Raw thoughts → turn
them into the traits list. Ask nothing unless the section itself is unclear.

**2. Write one spec file** `source/<section>-variants.mjs` (shape: `templates/variants.example.mjs`) in a single
Write: shared `base` CSS with the brand tokens, real `copy` constants, `frame` = the real size of the UI
(section 1440×900, navbar 1440×120, card 600×400, logo 400×400…), and **10 variants by default (8–12)**, each
a distinct idea with a 2–5 word name. For logos/icons add small-size previews (e.g. 26px, 16px) inside each
variant. Keep each variant's HTML/CSS compact; shared bits go in `base` or JS helpers in the file.

**3. Render** (one command, ~5–15 s):
`node .claude/skills/system-x-create-ui-variations/scripts/render.mjs <root>/source/<section>-variants.mjs`
→ prints `lab/<section>/sheet-rN.png`. Open that PNG once to catch broken renders (overflow, missing font,
overlaps); fix only the broken variants with Edit and re-render with `--only 3,7` if needed.
Send the sheet to the owner (SendUserFile when available) with one line per variant. No long essays.

**4. Iterate.** "More like 4", "remove all others, variations within this", red marks on a screenshot → new
variants in the same spec file (overwrite the variants array; previous rounds stay in `lab/`).

**5. Lock** when the owner says "lock this / lock 6 / keep this one":
`node .claude/skills/system-x-create-ui-variations/scripts/lock.mjs <root>/source/<section>-variants.mjs <n> --note "<owner's words>"`
→ writes the full-size reference PNG, `sections/NN-<section>.md` (with exact markup/CSS appended), updates
`locked.json` and the table in `instruction.md` (created on first lock with the copy-paste prompt).
Then replace the TODO(agent) lines in the section spec with short, concrete answers: files to touch, content
sources, behaviour, responsive. If the pick changes the taste (e.g. "no light theme"), add it to `brand.md`.
Save a one-line project memory if the session has a memory system.

**6. Hand-off.** The owner pastes the prompt from `instruction.md` into any agent; it implements all locked rows.

## Variety menu (pick different axes per variant, so the set is broad)
Layout (split, grid, bento, stacked, carousel, timeline, sidebar+content) · surface (glass, solid card, dashed
foam, outline, borderless) · emphasis (big number, big type, image-led, icon-led) · density (airy vs compact) ·
background (texture, gradient wash, spotlight, none) · accent use (line, dot, glow, fill) · interaction hint
(hover preview, tabs, compare slider, toggle). Every variant must still feel premium and on-brand.

## Don'ts
- Don't start a dev server or capture the real app per round; a static mock is enough. (Capture the real page
  only once, at the start, if the owner wants "current vs new".)
- Don't render one PNG per variant during exploration; one sheet per round.
- Don't re-read files already summarized in `brand.md`. Don't narrate between tool calls.
