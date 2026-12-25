# SU-08 — Portal: accept or decline an order
**Group:** 04-suppliers · **Role:** Supplier · **Flow:** F9, steps 1–3
**Existing route:** src/app/(portal)/portal/purchase-orders/[purchaseOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Say yes with a day, or no with a reason.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/portal/purchase-orders/{id}` | `items[]`, `totalAmount`, `requestedDeliveryDate`, `deliverTo` and `notes`. |
| POST | `/api/v1/portal/purchase-orders/{id}/accept` | `promisedDeliveryDate`. Stored as answered in the PORTAL. |
| POST | `/api/v1/portal/purchase-orders/{id}/decline` | `reason`, free text. |

## On this screen
- After yes the order is in the receiving list of Dhaka (WS-03)
- After no the order ends and City Traders may order elsewhere
- “No, we cannot” in variations 1 and 4 opens the reasons of variation 2

## States
- **Empty:** Does not apply.
- **Loading:** Goods first, buttons after.
- **Error:** 409: “City Traders cancelled this order.”
- **Permission denied:** 404 for an order of another supplier.
- **Role difference:** Once answered, the page shows the answer without buttons.

## The four variations
1. **Order and calendar** — The order at the left, the day at the right, one button that repeats the day.
2. **Yes or no** — Two halves of equal size. Yes asks for the day, no asks for the reason.
3. **On the order paper** — The answer is one sentence at the bottom of the order, filled in like a form.
4. **One question** — The product large at the left, the next days as a list at the right.

## Open questions
- A supplier can bring only a part. **Taken:** there is no partial yes. They say yes, and the rest is closed later (WM-14).
- The four reasons. **Taken:** the contract takes free text. The page sends the chosen sentence.
- Changing the day after saying yes (PO-9, P1). **Taken:** ⚠ no endpoint.
