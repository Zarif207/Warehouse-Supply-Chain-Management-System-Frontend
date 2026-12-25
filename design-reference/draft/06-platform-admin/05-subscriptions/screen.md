# PA-05 — Subscriptions and trials
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** F19, step 1
**Existing route:** new, no page exists yet

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See whose trial ends soon, who pays, and who should be called.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/platform/companies` | `subscriptionStatus`, `plan`, `trialEndsAt`, `createdAt`, `status`, warehouses and people used. |

## On this screen
- Company → PA-03
- Plan → PA-04
- Days left = `trialEndsAt` − today
- Trial length 30 days, from PA-08

## States
- **Empty:** “Nobody has a subscription yet.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only.

## The four variations
1. **Table** — Plan, price, trial and the next step for each company.
2. **Time line** — The free month and the plan after it, for each company, since August.
3. **Trials that end** — A calendar of four weeks, and which plan fits each company on trial.
4. **Money and states** — What comes in each month, and four columns from trial to stopped.

## Open questions
- The state of a subscription as a filter. **Taken:** ⚠ the contract filters only by plan and company status. The tabs count on the loaded list.
- Prices and the sum each month (variations 1 and 4). **Taken:** ⚠ no endpoint gives a price. The sum uses the two prices of the setup script.
- When a paid month ends. **Taken:** ⚠ `currentPeriodEnd` is only in the answer of `POST /companies`, not in this list.
- Giving a company a longer trial. **Taken:** ⚠ no endpoint and not in the flow. No button is drawn.
- Does a trial count as a plan? **Taken:** no. During the trial `plan` is empty and the limits are those of Business.
