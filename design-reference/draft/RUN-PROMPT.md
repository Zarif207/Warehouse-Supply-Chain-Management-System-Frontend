# Unattended draft run — every screen, every role, as UI variations

> This file is the prompt. Paste it whole into a Claude cloud session on this repo, or say
> "follow `design-reference/draft/RUN-PROMPT.md`" if the branch is already pushed.

---

## Mission

Produce, in one unattended run, **UI variations for every screen this product needs**, from the first
company sign-up to platform administration — derived from the backend's business flows and its OpenAPI
contract, not invented. Put them all in `design-reference/draft/` in a nested, grouped hierarchy that a
human can walk from first screen to last. The owner will review from a phone and pick later; picks get
promoted out of `draft/` afterwards, in a separate session.

**You are producing design artefacts, not application code.** Nothing under `src/` may change.

---

## Setup

1. Create and work on a new branch off the current one: `design/draft-screens`.
2. Commit frequently (see *Cadence*). Push the branch. Open a **draft** pull request titled
   `Draft: UI variations for all screens` whose body links each group folder, so the owner can review
   from a phone. **Never merge it.**
3. Do not start a dev server. Do not run the app. Do not install app dependencies.

### Inputs (already committed to this repo — read these, not the app)

| Input | Path |
|---|---|
| Business flows F1–F19, actors, rules, the worked example | `design-reference/_backend/business-flow.md` |
| The API contract — 75 paths, 20 tags | `design-reference/_backend/openapi.json` |
| Product requirements | `design-reference/_backend/PRD.md` |
| Brand tokens, taste, dislikes | `design-reference/brand.md` |
| The one locked design so far (the website hero) | `design-reference/hero/v1/` |
| Existing route tree — tells you which screens already exist | `src/app/` (read the folder names only) |
| Existing artboards — the current visual language | `docs/design/artboards/` (skim, do not copy) |

### The renderer

The `system-x-create-ui-variations` skill is committed at
`.claude/skills/system-x-create-ui-variations/`. Read its `SKILL.md` and obey it. Render with:

```
node .claude/skills/system-x-create-ui-variations/scripts/render.mjs <path-to-variants.mjs>
```

It needs Chrome or Chromium. If none is found:

```
npx -y puppeteer browsers install chrome
export CHROME_PATH=<the path it prints>
```

The copy in this repo already passes `--no-sandbox --disable-dev-shm-usage`, so it works in a container.
If after a genuine attempt you still cannot render PNGs, **do not stop**: write `sheet.html` (the same
contact sheet as a standalone HTML file) in place of `sheet.png` for every screen, record that fact
loudly at the top of `REPORT.md`, and carry on. The PNGs can be rendered locally later.

---

## Phase 0 — The manifest (do this first, commit it alone)

Before drawing anything, read `business-flow.md` end to end and index `openapi.json`. Then write
`design-reference/draft/manifest.md`: **every screen the product needs**, in journey order.

One row per screen:

| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
|---|---|---|---|---|---|---|---|
| `01-03` | Create company | 01-company | Owner | F3 | `POST /companies`, `GET /companies/{id}` | `/(public)/register-company` | no |

Rules for the manifest:

- **Journey order, not alphabetical.** Follow the flows: F1 → F19.
- A screen exists because a flow step needs it **and** an endpoint backs it. If a flow step needs a
  screen that no endpoint backs, include it and mark `Endpoints: none — gap`.
- `Existing route` is the matching folder under `src/app/`, or `new` if there is none. There are already
  42 pages under `(company)`, 5 under `(platform)`, 4 under `(portal)`, 9 under `(public)`, 1 under
  `(setup)`. Reconcile against them — a screen that exists is still drafted, as a redesign.
- Mark `Mobile?` yes for anything a warehouse worker does on their feet (picking, packing, scanning,
  putaway, receiving counts, delivery proof).

Then write `design-reference/draft/coverage.md` with two tables, both of which must be complete:

1. **Every path in `openapi.json`** → the screen ID(s) that use it. A path with no screen must be listed
   under "intentionally no screen" with a one-line reason (health checks, webhooks, internal).
2. **Every flow F1–F19** → its screen IDs, in step order.

Commit these two files on their own before Phase 1. They are the plan; everything after is execution.

---

## Phase 1 — The shell, locked once (commit on its own)

Do not re-decide the application's chrome on 60 screens. Draft it once, in `draft/_shell/`:

| Folder | What it decides |
|---|---|
| `00-app-shell/` | Sidebar + topbar + page header + breadcrumb + the workspace switcher. **8 variations.** |
| `01-data-table/` | List/table: columns, row density, status pills, filters, bulk actions, pagination. **6 variations.** |
| `02-form/` | Create/edit form: field groups, labels, validation, sticky footer actions. **6 variations.** |
| `03-states/` | Empty, loading skeleton, error, permission-denied, "nothing assigned to you". **6 variations.** |

Every screen in Phase 2 is then drawn **inside shell variation 1** and varies only its own content, so
the 60 screens read as one product. Note that in each screen's `screen.md`.

---

## Phase 2 — The screens, group by group

Work the groups **in this order** — it is the real journey through the business:

```
01-company/            F1–F3, F5    sign-up, verify, login, create company, trial, plan,
                                    invite team, accept invitation, members, roles, company settings
02-warehouse-manager/  F4, F7, F8,  warehouses, zones and shelves, product catalog, purchase orders
                       F9, F18      and approval, supplier answers, dashboards, reorder planner, reports
03-warehouse-staff/    F10–F11,     receiving, quality check, putaway, picking, packing, dispatch,
                       F15–F16      scanning, my tasks, stock counts and adjustments
04-suppliers/          F6, F9       supplier records, portal access, and the supplier's own portal
                                    screens (see `(portal)`): their POs, answers, payments
05-shops/              F12–F14,     shops and credit terms, sales order entry, confirmation and
                       F17          reservation, invoices, delivery, payment and allocation
06-platform-admin/     F1, F19      companies list, activate/deactivate, subscriptions and plans,
                                    platform dashboard, problem reports, oversight
```

### Folder shape — one folder per screen, nested under its group

```
design-reference/draft/
  README.md              how to review this, and how a pick gets promoted
  manifest.md            every screen, in journey order
  coverage.md            every endpoint and every flow, mapped
  OPEN-QUESTIONS.md      everything you could not decide — see below
  REPORT.md              written last
  _shell/
    00-app-shell/  { variants.mjs, sheet.png, screen.md }
    01-data-table/ 02-form/ 03-states/
  01-company/
    README.md            this group's flow, in order, with links to each screen folder
    01-register-company/ { variants.mjs, sheet.png, screen.md }
    02-verify-email/
    03-create-company/
    ...
  02-warehouse-manager/
  03-warehouse-staff/
  04-suppliers/
  05-shops/
  06-platform-admin/
```

Screen folders are numbered in flow order inside their group, so the whole tree reads top to bottom as
the product's story.

### Per screen

- **`variants.mjs`** — the spec file, shape per the skill's `templates/variants.example.mjs`.
  **4 variations** per screen (not 10 — the shell is already settled, so these vary layout of this
  screen's own content: how the data is arranged, what leads, what is secondary).
  Frame `1440×900` for desktop screens; also render a second `390×844` sheet named `sheet-mobile.png`
  for screens the manifest marked `Mobile? yes`.
- **`sheet.png`** — the rendered contact sheet.
- **`screen.md`** — written by you, this exact shape:

```markdown
# <ID> — <Screen name>

**Group:** 02-warehouse-manager · **Role:** Warehouse Manager · **Flow:** F8, step 3
**Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders

## Purpose
One sentence: what the user is here to get done.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | /purchase-orders | the table |
| POST | /purchase-orders | the create action |

## On this screen
Fields, columns, actions, and where each value comes from in the API response.

## States
Empty · loading · error · permission-denied · any role difference.

## The four variations
1. … 2. … 3. … 4. …

## Open questions
Anything the flows and the contract do not answer.
```

---

## The rules that make this worth reviewing

1. **Equal strength.** All four variations are finished and could win. No filler, no steering, no
   "recommended" label on the sheet.
2. **Real content only.** `business-flow.md` §1.4 carries one worked example used across every flow —
   use those real names, SKUs, quantities and amounts everywhere. Never lorem ipsum, never invented
   companies. Field names come from the OpenAPI schemas.
3. **One product.** Brand tokens from `design-reference/brand.md` and the locked hero. Shell variation 1
   on every screen. A reviewer must not be able to tell which screen was drawn first.
4. **Never invent an endpoint.** If a screen needs data the contract does not expose, draw it, mark the
   element `⚠ no endpoint` in `screen.md`, and log it in `OPEN-QUESTIONS.md`.
5. **No app code.** `src/` is read-only for you. No component is written, no route is added.
6. **Never stop to ask.** This runs unattended. Every question, ambiguity, contradiction between the
   flows and the contract, or missing decision goes into `OPEN-QUESTIONS.md` as one line with the screen
   ID — then you take the most defensible option, say which you took, and keep going.

---

## Cadence

Commit after **each screen folder** is complete, message `draft(<group>): <ID> <screen name>`.
Push after **each group**. Update the draft PR body with the group's screen list as you finish it, so
review can start on group 01 while group 04 is still being drawn.

Do not batch everything into one commit at the end — the owner is reviewing from a phone while you work.

---

## Finish with `design-reference/draft/REPORT.md`

- Screens drafted, per group, with a link to each sheet.
- **Coverage proof:** endpoints covered / 75, flows covered / 19, and the explicit list of anything not
  covered with the reason.
- What was NOT verified: nothing was rendered in a browser against the real app, no typecheck, no
  accessibility pass — say so plainly.
- The full `OPEN-QUESTIONS.md` count and the three that matter most.
- Anything you changed that you did not create.

Then stop. Do not merge, do not touch `src/`, do not promote anything out of `draft/`.
