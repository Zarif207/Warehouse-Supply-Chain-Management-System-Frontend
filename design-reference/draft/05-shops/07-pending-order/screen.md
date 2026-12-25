# SH-07 — Pending sales order
**Group:** 05-shops · **Role:** Staff, Manager · **Flow:** F13, outcome and its alternatives
**Existing route:** src/app/(company)/workspace/[companySlug]/sales-orders/[salesOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See that the order is saved, know that nothing is held yet, and cancel it if the shop changes its mind.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/sales-orders/{id}` | `soNumber`, `status`, `shop`, `deliveryAddress`, `items[]` with `available` and `quantityShort`, `totalAmount`, `requestedDeliveryDate`, `enteredBy`, `statusHistory`. |
| POST | `/api/v1/sales-orders/{id}/cancel` | `reason`, required. |

## On this screen
- Confirm → SH-08 (owner and manager)
- Cancel → state CANCELLED, back to SH-05
- The four reasons fill the text; “Something else” opens a text field

## States
- **Empty:** Not used.
- **Loading:** Number first, grey lines below.
- **Error:** 409: “Sadia has just confirmed this order. Ask them to cancel it.”
- **Permission denied:** Staff who neither entered nor handle the order get “You cannot open this order.”
- **Role difference:** Staff cancel only their own pending order (default Q4). Owner and manager also cancel later, until the goods leave, and they see the Confirm button.

## The four variations
1. **Order page** — The warning first, then the lines, what happened and the shop.
2. **Where it stands** — Five steps with the open one in pink. The facts stay small below.
3. **Slip and cancel** — The order as a slip with a stamp. The reasons to cancel are one tap away.
4. **My orders** — Jamal keeps all their orders at the left and reads the answer of Sadia like a message.

## Open questions
- Changing a pending order. **Taken:** ⚠ no endpoint. To change the pieces, staff cancel and enter it again. No Edit button is drawn.
- A message to staff after the answer (variation 4). **Taken:** ⚠ no endpoint for messages in the app. The page reads the order again when it is opened.
- Phone number of Sadia. **Taken:** ⚠ not in the answer. Call Sadia needs `GET /members`, which staff cannot read.
