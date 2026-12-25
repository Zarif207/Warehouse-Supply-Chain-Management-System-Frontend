# SH-08 — Confirm and reserve stock
**Group:** 05-shops · **Role:** Owner, Manager · **Flow:** F14, steps 1–5
**Existing route:** src/app/(company)/workspace/[companySlug]/sales-orders/[salesOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Say yes to an order, so that the goods are held for this shop.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/sales-orders/{id}` | `items[]` with `available` and `quantityShort`; `shop.creditLimit` and `shop.due`; after confirming `reservations[]` with `shelf`, `batch` and `quantity`. |
| POST | `/api/v1/sales-orders/{id}/confirm` | `creditOverrideReason`, needed only above the limit. |

## On this screen
- After confirming → state CONFIRMED, the order appears in WS-10
- Credit used = `due` + confirmed orders not yet delivered + this order (default Q5)
- Earliest expiry first, normal shelves only
- Cancel → the same reasons as SH-07

## States
- **Empty:** No order waits: “All done.”
- **Loading:** The button stays grey until both checks are there.
- **Error:** Not enough stock (409): “Only 14 mango juice are free. This order needs 20.” The order stays pending. Buttons: Wait, or Cancel order. Two people at once: the second one gets this message.
- **Permission denied:** Staff do not see the button, only “Waits for Sadia”.
- **Role difference:** Owner and manager see the same.

## The four variations
1. **Two checks** — Stock with shelf and batch, then credit. One button at the right.
2. **On the shelf** — The 90 pieces of shelf A-01-03, and the 20 that this order takes.
3. **Now and after** — A window with four numbers that change. Quick for somebody who knows the shop.
4. **All waiting orders** — Confirm one after the other. For a shop above its limit the reason opens in the row.

## Open questions
- Shelf and batch before confirming (variations 1 and 2). **Taken:** ⚠ the contract gives `reservations` only after confirming. Before that the page can guess it from `GET /inventory/products/{productId}`: `locations[]` has shelf, batch, `expiryDate`, `onHand` and `reserved`. Earliest expiry first.
- The credit already in use. **Taken:** ⚠ `shop.due` holds only delivered orders. The sum of confirmed orders comes from `GET /sales-orders`, or from the refusal of the server.
- “Reduce to available” (Open D4). **Taken:** ⚠ no endpoint changes a line. Not drawn; the order can only wait or be cancelled.
- A held batch that expires before it leaves (Open D10). **Taken:** no answer in the flow. Not drawn.
