# SH-11 — Delivered order
**Group:** 05-shops · **Role:** Owner, Manager, Staff (own) · **Flow:** F16, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/sales-orders/[salesOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See that an order arrived, what the shop took, and what is still to pay.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/sales-orders/{id}` | `status`, `items[]` with `quantityOrdered` and `quantityAccepted`, `totalAmount`, `amountPaid`, `dueDate`, `deliveredAt`, `invoices[]`, `statusHistory[]` with person and time. |
| GET | `/api/v1/deliveries` | With `salesOrderId`: `assignedTo`, `attemptNo`, `dispatchedAt`, `completedAt`, `status`. |

## On this screen
- Record payment → SH-12
- Invoice → SH-10
- On the road = `completedAt` − `dispatchedAt`
- After a failed try the page shows each attempt with its reason

## States
- **Empty:** Not used.
- **Loading:** Number first, grey lines below.
- **Error:** Message and Try again.
- **Permission denied:** Staff who neither entered nor delivered the order get “You cannot open this order.”
- **Role difference:** Staff see their own orders. Only owner and manager see cash waiting with a person.

## The four variations
1. **Order page** — Five steps on top, then the goods, the money and the shop.
2. **On the map** — The road of Jamal at the left, the result and the payment at the right.
3. **The day of the order** — One line from 9 AM to 6 PM. The colours show where the time went.
4. **What changed** — The shop with its goods, and three numbers that moved: stock, debt and cash.

## Open questions
- The shop takes only a part (PARTLY_DELIVERED). **Taken:** P1 in the flow, but the contract has it. The table then shows 18 of 20 and the pieces that came back.
- Position on the map (variation 2). **Taken:** ⚠ no endpoint. The pin stands in the middle of the area.
- Stock before and after (variation 4). **Taken:** ⚠ not in these answers. It comes from `GET /stock-movements`.
- Handing over the cash (Open D19). **Taken:** ⚠ no endpoint confirms it. Only the state “With Jamal” is shown.
- Hours between the steps (variation 3). **Taken:** counted by the page from `statusHistory`.
