# PA-02 — Companies
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** F19, step 1
**Existing route:** src/app/(platform)/platform/companies

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find a company, see its plan and its state.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/platform/companies` | `name`, `slug`, `owner`, `status`, `subscriptionStatus`, `plan`, `trialEndsAt`, `warehousesUsed`, `warehousesLimit`, `usersUsed`, `usersLimit`, `createdAt`. Filters `plan` and `status`; `search`; sort by name or date. |

## On this screen
- Row or card → PA-03
- State comes from two fields: `status` SUSPENDED wins, then `subscriptionStatus`
- Pays = ACTIVE, Payment late = PAST_DUE, Trial over = ENDED

## States
- **Empty:** No match: “No company with this name.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only.

## The four variations
1. **Table** — Plan, state, and how much of the plan each company uses.
2. **List and detail** — City Traders is open at the right, with what an admin may see.
3. **Grouped by plan** — Four columns: trial, Starter, Business and no plan.
4. **Room in the plan** — Each warehouse and person is a mark, so full plans show at once.

## Open questions
- Price of a plan (variation 3). **Taken:** ⚠ no endpoint gives it. The two prices are fixed in the setup script (F1).
- Filter for a trial. **Taken:** the filter `plan` takes a code; for a trial the contract does not say what to send.
- Opening one company (variation 2). **Taken:** ⚠ no endpoint for one company. The row already has all fields.
