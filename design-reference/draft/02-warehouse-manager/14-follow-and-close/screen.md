# WM-14 — Follow a purchase order and close it
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F9, step 4 → F10, alternative: the rest never comes
**Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See how much of an order came, what is owed, and end the wait when the rest will not come.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/purchase-orders/{id}` | `items[]` with `quantityGood`, `quantityDamaged`, `quantityOutstanding`; `receipts[]`; `paidAmount`; `statusHistory[]`. |
| POST | `/api/v1/purchase-orders/{id}/close` | Close the order, with an optional `reason`. Only from PARTLY_RECEIVED. |

## On this screen
- You owe = good pieces × `unitBuyingPrice`, minus `paidAmount`
- Still to come: `quantityOutstanding`
- Receipt: `receipts[].grnNumber`, `receivedBy`, batch and expiry
- Paying the supplier ⚠ no endpoint; it can only be read

## States
- **Empty:** Before the first delivery, the numbers for good and damaged show a line.
- **Loading:** Grey numbers.
- **Error:** 409 when the last pieces were received a moment ago.
- **Permission denied:** 404 for an order of another warehouse.
- **Role difference:** Owner and manager may close. The supplier sees the result in SU-09.

## The four variations
1. **Four numbers and a history** — Ordered, good, damaged and owed on top. The line, the receipt and everything that happened below.
2. **What now?** — The page explains the situation in one sentence and offers the two ways out: wait, or close.
3. **Ordered, arrived, pay** — Three cards from left to right that must agree with each other. Explains why the amount is not 5,000.
4. **Closing it** — The dialog for “Stop waiting” with what is kept, what is paid and what the supplier will see.

## Open questions
- D2: do the 10 damaged pieces still count as “to come”? The contract keeps them in `quantityOutstanding`. **Taken:** yes, the order stays PARTLY_RECEIVED until 10 good ones come or it is closed.
- ⚠ no endpoint records a payment to a supplier. **Taken:** the page shows what is owed and no Pay button.
