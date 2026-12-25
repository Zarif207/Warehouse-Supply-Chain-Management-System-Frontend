# WM-12 — Approve or send back
**Group:** 02-warehouse-manager · **Role:** Owner, Manager with a limit · **Flow:** F8, steps 4–5
**Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Say yes to spending money, or send the order back with a reason.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/purchase-orders/{id}` | The whole order with `items[]`, `createdBy`, `notes`, `statusHistory[]`. |
| POST | `/api/v1/purchase-orders/{id}/approve` | The Approve button. No body. The supplier can see it from then on. |
| POST | `/api/v1/purchase-orders/{id}/send-back` | Sends `reason`, required. The order is DRAFT again. |

## On this screen
- The queue: `GET /purchase-orders` with `status=WAITING_FOR_APPROVAL`
- In stock and reorder point: `GET /products/{id}`
- Who asked: `createdBy.name`. When: the last `statusHistory` row
- An order cannot be changed here. Only yes, or back with a reason

## States
- **Empty:** Queue empty: “Nothing waits for you”.
- **Loading:** The buttons are grey until the order is loaded.
- **Error:** 409: “Someone already decided”, and the page loads again.
- **Permission denied:** A manager above their limit sees the order without buttons and “Shakil decides”.
- **Role difference:** A manager with permission approves up to their limit, including their own orders (PO-3).

## The four variations
1. **The order with a fixed bar** — The whole order with three facts that help to decide. Approve and Send back stay at the bottom.
2. **Queue** — Everything that waits on the left, the open order on the right. Approve one and the next one opens.
3. **One question** — The request as a sentence in large type, answered with need, price and debt. Made for ten seconds of attention.
4. **A decision with a reason** — Both answers as choices. Sending back opens the reason, which Sadia reads in the draft.

## Open questions
- Quick reasons such as “Too many” are not in the contract. **Taken:** they only fill the text of `reason`.
- Can the owner change the number of pieces while approving? **Taken:** no. Send back and let Sadia change it, as the flow says.
