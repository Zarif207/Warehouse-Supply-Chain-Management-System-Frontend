# WM-11 — Purchase order draft: send for approval
**Group:** 02-warehouse-manager · **Role:** Manager · **Flow:** F8, step 3
**Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Look over a draft once more and send it to the person who may approve it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/purchase-orders/{id}` | Everything on the page: `supplier`, `warehouse`, `items[]`, `totalAmount`, `notes`, `statusHistory[]`. |
| POST | `/api/v1/purchase-orders/{id}/submit` | The Send button. No body. DRAFT becomes WAITING_FOR_APPROVAL. |
| POST | `/api/v1/purchase-orders/{id}/cancel` | “Cancel this order”, with an optional `reason`. Only from DRAFT here. |

## On this screen
- Who approves: from the person’s own `canApprovePo` and `approvalLimitAmount` in `GET /me`
- The name Shakil ⚠ no endpoint tells a manager who the approver is
- Edit → WM-10 with the draft filled in
- After sending: WM-12 for the approver, and no more editing

## States
- **Empty:** Not possible.
- **Loading:** Number and status show from the list, the rest is grey.
- **Error:** 409: “This order was already sent”, then the page loads again.
- **Permission denied:** 404 for an order of another warehouse.
- **Role difference:** A manager within the limit sees “Approve” instead (PO-3). The owner sends and approves in two steps (D22).

## The four variations
1. **Route on top** — Three people in a row show where the order goes next and why. Lines and facts below.
2. **Short question** — A dialog names the person who will decide and repeats the total. One tap, no surprise.
3. **The paper and a check** — The order as the supplier will see it, beside four checks. The one that needs Shakil is amber.
4. **Steps and a fixed bar** — Five steps show the whole life of the order. The total and the button stay at the bottom while scrolling.

## Open questions
- ⚠ no endpoint tells a manager who will approve. **Taken:** the owner’s name is drawn. “The owner” is the fallback.
- D22: should the owner get “Create and approve” in one step? **Taken:** two steps, as the flow says.
