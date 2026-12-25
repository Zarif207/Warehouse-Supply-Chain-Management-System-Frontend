# PA-04 — Plans
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** F1, step 2; F19, step 2 (P1)
**Existing route:** src/app/(platform)/platform/plans

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Know what each plan costs and allows, change it, or hide it from new companies.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/platform/dashboard` | `plansInUse.starter`, `plansInUse.business` and `plansInUse.trial`: how many companies have each plan. |

⚠ How many companies use each plan is backed. Reading and editing a plan has no endpoint.

## On this screen
- Price, limits and name of a plan ⚠ no endpoint
- Change and Hide ⚠ no endpoint
- Company → PA-03
- A hidden plan stays with the companies that have it (F19)

## States
- **Empty:** Not used: the setup script always makes two plans.
- **Loading:** Two grey cards.
- **Error:** Message and Try again. Saving failed: the values stay in the form.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only.

## The four variations
1. **Two cards** — Price, limits, and the companies on each plan.
2. **Side by side** — The plans as a table. Business is being changed in place.
3. **Change and preview** — The form at the left, the card that owners see at the right.
4. **What you get** — Each warehouse and person of a plan as a picture.

## Open questions
- Reading, changing and hiding a plan. **Taken:** ⚠ no endpoint, P1 in the flow. The values come from the setup script (F1): Starter 500, 1, 5; Business 1,500, 5, 30.
- Lower limits than a company already uses. **Taken:** the flow does not say what happens. Drawn: a check shows who would lose room (variation 3).
- Does a new price count for companies that already pay? **Taken:** the flow does not say. Not drawn.
- A third plan. **Taken:** the flow only knows two. No “New plan” button is drawn.
