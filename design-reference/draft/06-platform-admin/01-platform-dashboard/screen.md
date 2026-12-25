# PA-01 — Platform dashboard
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** F1, step 5; F19, step 1
**Existing route:** src/app/(platform)/platform/dashboard

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See at a glance how many companies use StockFlow, on which plan, and who needs attention.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/platform/dashboard` | `companies` (total, active, suspended), `plansInUse` (starter, business, trial), `recentCompanies[]` with owner, state, plan, `trialEndsAt`, warehouses and people used. |

## On this screen
- Company → PA-03
- All companies → PA-02
- Trial → PA-05
- Answer → PA-07
- The admin never sees stock, orders or shops of a company

## States
- **Empty:** “No company yet. The first one appears after its owner signs up.”
- **Loading:** Labels show, numbers are grey.
- **Error:** Message and Try again.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only.

## The four variations
1. **Numbers and newest** — Four counts, the newest companies and the plans in use.
2. **Who needs you** — A late payment, a trial that ran out, an open report and a suspended company.
3. **Growth** — Each company stands on the line at the day it joined.
4. **The street** — Each company is a warehouse. The roof tells its state, dark ones are closed.

## Open questions
- Late payment and ended trial (variation 2). **Taken:** the state of the subscription is in `recentCompanies` only for the newest. For all it comes from `GET /platform/companies`.
- The open report (variation 2). **Taken:** ⚠ no endpoint lists problem reports.
- The line since August (variation 3). **Taken:** ⚠ no endpoint. The page counts `createdAt` of all companies.
- A company with an ended trial and no plan. **Taken:** `plansInUse` has no number for it. Drawn as “No plan”, the difference to the total.
