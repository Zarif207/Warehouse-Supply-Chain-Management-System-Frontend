# Unattended draft run — every screen, every role, as UI variations

## Mission
Produce, in one unattended run, UI variations for EVERY screen this product needs, from the first
company sign-up to platform administration — derived from the backend's business flows and its
OpenAPI contract, not invented. Put them all in design-reference/draft/ in a nested, grouped
hierarchy a human can walk from first screen to last. The owner reviews from a phone and picks
later; picks get promoted out of draft/ in a separate session.
You are producing design artefacts, not application code. Nothing under src/ may change.

## Setup
1. Create and work on a new branch off the current one: design/draft-screens
2. Commit frequently (see Cadence). Push the branch. Open a DRAFT pull request titled
   "Draft: UI variations for all screens" whose body links each group folder, so the owner can
   review from a phone. NEVER merge it.
3. Do not start a dev server. Do not run the app. Do not install app dependencies.

## Inputs (already in this repo — read these, not the app)
- design-reference/_backend/business-flow.md   business flows F1–F19, actors, rules, worked example
- design-reference/_backend/openapi.json       the API contract, 75 paths, 20 tags
- design-reference/_backend/PRD.md             product requirements
- design-reference/brand.md                    brand tokens, taste, dislikes
- design-reference/hero/v1/                    the one locked design so far (website hero)
- src/app/                                     existing route tree — read folder names only
- docs/design/artboards/                       current visual language — skim, do not copy

## The renderer
The system-x-create-ui-variations skill is committed at
.claude/skills/system-x-create-ui-variations/. Read its SKILL.md and obey it. Render with:
  node .claude/skills/system-x-create-ui-variations/scripts/render.mjs <path-to-variants.mjs>
It needs Chrome/Chromium. If none is found:
  npx -y puppeteer browsers install chrome
  export CHROME_PATH=<the path it prints>
The repo copy already passes --no-sandbox --disable-dev-shm-usage, so it works in a container.
If after a genuine attempt you still cannot render PNGs, DO NOT STOP: write sheet.html (the same
contact sheet as a standalone HTML file) in place of sheet.png for every screen, record that
loudly at the top of REPORT.md, and carry on. PNGs can be rendered locally later.

## PHASE 0 — The manifest (do this first, commit it alone)
Read business-flow.md end to end and index openapi.json. Then write
design-reference/draft/manifest.md: every screen the product needs, in journey order.
One row per screen:
| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
Rules:
- Journey order, not alphabetical. Follow the flows F1 → F19.
- A screen exists because a flow step needs it AND an endpoint backs it. If a flow step needs a
  screen no endpoint backs, include it and mark "Endpoints: none — gap".
- "Existing route" is the matching folder under src/app/, or "new". There are already 42 pages
  under (company), 5 under (platform), 4 under (portal), 9 under (public), 1 under (setup).
  Reconcile against them — a screen that exists is still drafted, as a redesign.
- Mark Mobile? yes for anything a warehouse worker does on their feet (picking, packing,
  scanning, putaway, receiving counts, delivery proof).
Then write design-reference/draft/coverage.md with two tables, both COMPLETE:
1. Every path in openapi.json → the screen ID(s) that use it. A path with no screen is listed
   under "intentionally no screen" with a one-line reason.
2. Every flow F1–F19 → its screen IDs, in step order.
Commit these two files alone before Phase 1. They are the plan; everything after is execution.

## PHASE 1 — The shell, locked once (commit on its own)
Do not re-decide the app chrome on 60 screens. Draft it once, in draft/_shell/:
  00-app-shell/   sidebar + topbar + page header + breadcrumb + workspace switcher — 8 variations
  01-data-table/  columns, row density, status pills, filters, bulk actions, pagination — 6
  02-form/        field groups, labels, validation, sticky footer actions — 6
  03-states/      empty, loading skeleton, error, permission-denied, nothing-assigned — 6
Every Phase 2 screen is then drawn INSIDE shell variation 1 and varies only its own content, so
the screens read as one product. Note that in each screen.md.

## PHASE 2 — The screens, group by group, IN THIS ORDER
01-company/            F1–F3, F5        sign-up, verify, login, create company, trial, plan,
                                        invite team, accept invitation, members, roles, settings
02-warehouse-manager/  F4,F7,F8,F9,F18  warehouses, zones and shelves, product catalog, purchase
                                        orders and approval, supplier answers, dashboards,
                                        reorder planner, reports
03-warehouse-staff/    F10,F11,F15,F16  receiving, quality check, putaway, picking, packing,
                                        dispatch, scanning, my tasks, counts and adjustments
04-suppliers/          F6, F9           supplier records, portal access, and the supplier's own
                                        portal screens (see (portal)): their POs, answers, payments
05-shops/              F12–F14, F17     shops and credit terms, sales order entry, confirmation
                                        and reservation, invoices, delivery, payment allocation
06-platform-admin/     F1, F19          companies list, activate/deactivate, subscriptions and
                                        plans, platform dashboard, problem reports, oversight

### Folder shape — one folder per screen, nested under its group
design-reference/draft/
  README.md            how to review this, and how a pick gets promoted
  manifest.md          every screen, in journey order
  coverage.md          every endpoint and every flow, mapped
  OPEN-QUESTIONS.md    everything you could not decide
  REPORT.md            written last
  _shell/00-app-shell/ { variants.mjs, sheet.png, screen.md }   (and 01-, 02-, 03-)
  01-company/
    README.md          this group's flow, in order, linking each screen folder
    01-register-company/ { variants.mjs, sheet.png, screen.md }
    02-verify-email/ 03-create-company/ ...
  02-warehouse-manager/  03-warehouse-staff/  04-suppliers/  05-shops/  06-platform-admin/
Screen folders are numbered in flow order inside their group, so the tree reads top to bottom as
the product's story.

### Per screen
- variants.mjs — spec file, shape per the skill's templates/variants.example.mjs.
  FOUR variations per screen (not 10 — the shell is settled, so these vary this screen's own
  content: how the data is arranged, what leads, what is secondary).
  Frame 1440x900 desktop. Also render a second 390x844 sheet named sheet-mobile.png for every
  screen the manifest marked Mobile? yes.
- sheet.png — the rendered contact sheet.
- screen.md — written by you, this exact shape:
  # <ID> — <Screen name>
  **Group:** … · **Role:** … · **Flow:** F8, step 3
  **Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders
  ## Purpose          one sentence: what the user is here to get done
  ## Endpoints        | Method | Path | Feeds |
  ## On this screen   fields, columns, actions, and where each value comes from in the response
  ## States           empty · loading · error · permission-denied · any role difference
  ## The four variations   1. … 2. … 3. … 4. …
  ## Open questions   anything the flows and the contract do not answer

## THE RULES THAT MAKE THIS WORTH REVIEWING
1. Equal strength. All four variations are finished and could win. No filler, no steering, no
   "recommended" label on the sheet.
2. Real content only. business-flow.md §1.4 carries ONE worked example used across every flow —
   use those real names, SKUs, quantities and amounts everywhere. Never lorem ipsum, never
   invented companies. Field names come from the OpenAPI schemas.
3. One product. Brand tokens from design-reference/brand.md and the locked hero. Shell variation 1
   on every screen. A reviewer must not be able to tell which screen was drawn first.
4. Never invent an endpoint. If a screen needs data the contract does not expose, draw it, mark
   the element "⚠ no endpoint" in screen.md, and log it in OPEN-QUESTIONS.md.
5. No app code. src/ is read-only for you. No component is written, no route is added.
6. NEVER STOP TO ASK. This runs unattended. Every question, ambiguity, contradiction between the
   flows and the contract, or missing decision goes into OPEN-QUESTIONS.md as one line with the
   screen ID — then take the most defensible option, say which you took, and keep going.

## CADENCE
Commit after EACH screen folder is complete: "draft(<group>): <ID> <screen name>".
Push after EACH group. Update the draft PR body with the group's screen list as you finish it, so
review can start on group 01 while group 04 is still being drawn. Do not batch everything into one
commit at the end — the owner reviews from a phone while you work.

## FINISH WITH design-reference/draft/REPORT.md
- Screens drafted, per group, linking each sheet.
- Coverage proof: endpoints covered / 75, flows covered / 19, and the explicit list of anything
  not covered, with the reason.
- What was NOT verified: nothing rendered against the real app, no typecheck, no accessibility
  pass — say so plainly.
- The OPEN-QUESTIONS.md count and the three that matter most.
- Anything you changed that you did not create.
Then stop. Do not merge, do not touch src/, do not promote anything out of draft/.
