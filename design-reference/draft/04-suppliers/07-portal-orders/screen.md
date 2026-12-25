# SU-07 — Portal: purchase orders
**Group:** 04-suppliers · **Role:** Supplier · **Flow:** F9, step 1
**Existing route:** src/app/(portal)/portal/purchase-orders

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find an order and see which one needs an answer.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/portal/purchase-orders` | `poNumber`, `status`, `totalAmount`, `requestedDeliveryDate`, `promisedDeliveryDate`, `sentAt`, `items[]`, `receipts[]`. Filter `status`, `search` by number. |

## On this screen
- Answer → SU-08
- Open → SU-08 or SU-09
- Only approved orders sent to this supplier are in the list

## States
- **Empty:** “No orders from City Traders yet.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Orders of other suppliers do not exist for this person.
- **Role difference:** Suppliers only.

## The four variations
1. **Table** — Wanted day and promised day stand next to each other. The open order is on top.
2. **Where each order is** — Four steps on every row: sent, answered, on the way, arrived.
3. **Calendar** — Orders on the days they are wanted or promised, with the open one beside it.
4. **Inbox** — Orders at the left like messages, the open one with its goods at the right.

## Open questions
- “On the way” (variation 2). **Taken:** the contract has no status for it. It means accepted and not received.
- Changing the promised day later (PO-9, P1). **Taken:** ⚠ no endpoint.
