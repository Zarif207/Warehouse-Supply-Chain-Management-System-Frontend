# SU-10 — Portal: money owed and payments
**Group:** 04-suppliers · **Role:** Supplier · **Flow:** 2.20, supplier payments (P1, RCV-11)
**Existing route:** src/app/(portal)/portal/payments

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Know how much the company owes and why.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/portal/dashboard` | `due` is the total. |
| GET | `/api/v1/portal/purchase-orders` | Good pieces and prices, to explain the total order by order. |

⚠ The total due is backed. The payment list has no endpoint.

## On this screen
- Order → SU-09
- Amounts of orders on the way use the full price until the goods are counted

## States
- **Empty:** “City Traders owes you nothing.”
- **Loading:** Total first.
- **Error:** Message and Try again.
- **Permission denied:** Suppliers only.
- **Role difference:** The owner sees the same debt in SU-03.

## The four variations
1. **Orders with money open** — Three numbers and one row for each order that is not paid.
2. **One large number** — What is owed fills the page. What can come on top stands under it.
3. **Account book** — Every event in order with the open amount after it.
4. **Now and next** — Three bars: yours now, after counting, and if you say yes.

## Open questions
- List of payments (RCV-11, P1). **Taken:** ⚠ no endpoint. All four variations show the empty place where payments will stand, because no payment to a supplier exists in the worked example.
- Paid amount for each order. **Taken:** ⚠ not in the portal answer.
- Phone number of City Traders (variation 4). **Taken:** ⚠ not in the portal answer.
