# WS-01 — Staff home
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F18, step 1
**Existing route:** src/app/(company)/workspace/[companySlug]/dashboard

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Tell a staff member what to do next, without searching.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/dashboard` | The staff answer: `counts.goodsToReceive`, `ordersToPick`, `myDeliveries`, `myOpenSalesOrders`, and `openOrders[]`. |

## On this screen
- Names of suppliers and shops come from `GET /tasks`
- Start counting → WS-04
- Pick → WS-11
- Deliver → WS-16
- Scan is always in the middle of the phone bar

## States
- **Empty:** “Nothing to do right now. Good work.”
- **Loading:** Names of the cards show, numbers are grey.
- **Error:** Message and Try again.
- **Permission denied:** Not possible. Everyone has a home.
- **Role difference:** Prices of goods are not shown to staff. Amounts to collect are.

## The four variations
1. **Do this next** — One large task with a button. The four counts at the side, what comes after below.
2. **Four doors** — Receive, put on shelf, pick, deliver. Large enough to hit with a glove, each with its number.
3. **The day as a line** — Everything in one order: what is late, now, next. Jamal works from top to bottom.
4. **Inside and outside** — Warehouse work at the left, shops to visit at the right, with the money to collect.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Do this next** — The task fills the top. Counts as four small tiles.
2. **Four doors** — Four doors fill the screen.
3. **The day as a line** — A line to work down, with Start on the current step.
4. **Inside and outside** — A switch between warehouse and road.

## Open questions
- The contract has no order of importance for tasks. **Taken:** late first, then deliveries expected today, then orders by wanted day.
- “Cash you carry” (variation 4) is P1, PAY-7. **Taken:** ⚠ no endpoint for the total a staff member holds. It could be added up from payments.
