# SU-09 — Portal: what arrived
**Group:** 04-suppliers · **Role:** Supplier · **Flow:** F10, supplier sees the result of own orders
**Existing route:** src/app/(portal)/portal/purchase-orders/[purchaseOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See what the company took and what it will pay for.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/portal/purchase-orders/{id}` | `status` PARTLY_RECEIVED, `items[]` with `quantityGood`, `quantityDamaged` and `quantityOutstanding`, and `receipts[]` with `grnNumber`, `receivedAt`, good and damaged pieces. |

## On this screen
- See what they owe you → SU-10
- Pays for good pieces only

## States
- **Empty:** Before the goods arrive: “City Traders has not counted yet.”
- **Loading:** Numbers grey.
- **Error:** Message and Try again.
- **Permission denied:** 404 for an order of another supplier.
- **Role difference:** Suppliers only. They do not see who counted or where the goods are now.

## The four variations
1. **The sum** — 100 brought, 10 broken, 90 paid. Reads like a line of arithmetic.
2. **The story** — From sent to checked in four steps, with the money at the right.
3. **Every piece** — Shows all 100 pieces. The ten broken ones are easy to see.
4. **The receipt** — Looks like the paper receipt, with what was taken off. Ready to print.

## Open questions
- Why were they broken? **Taken:** ⚠ not in the portal answer. The damage note stays inside the company.
- The supplier does not agree. **Taken:** ⚠ no endpoint. They have to call.
- PDF of the receipt. **Taken:** ⚠ no endpoint. The browser can print the page.
