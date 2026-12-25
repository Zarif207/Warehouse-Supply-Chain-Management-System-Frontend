# WM-13 — Record the supplier’s answer
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F9, steps 2–3 (phone)
**Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Save what a supplier said on the phone, for those who do not log in.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/purchase-orders/{id}` | `supplier.phone`, `supplier.usesPortal`, the lines and the wanted date. |
| POST | `/api/v1/purchase-orders/{id}/phone-response` | Yes sends `accepted: true` and `promisedDeliveryDate`. No sends `accepted: false` and `reason`. |
| POST | `/api/v1/purchase-orders/{id}/cancel` | Cancel order, with an optional reason, when nobody answers. |

## On this screen
- The page later shows `acceptedVia: PHONE` and `responseRecordedBy`
- Other deliveries in variation 4: `GET /purchase-orders` with `status=ACCEPTED`
- “Not opened in the portal yet” ⚠ no endpoint tells whether the supplier opened it

## States
- **Empty:** Not possible.
- **Loading:** The save button shows progress.
- **Error:** 409 when the supplier answered in the portal a moment ago. The page shows that answer.
- **Permission denied:** Staff cannot open it.
- **Role difference:** Owner and manager may both record.

## The four variations
1. **Yes or no dialog** — Two large answers, then a date with quick choices. The dialog says who is recording it.
2. **Call sheet** — The number is large enough to dial, with the two questions to ask and a calendar to tap while talking.
3. **Both answers side by side** — No dialog. Yes has a calendar, no has the usual reasons. One tap finishes it.
4. **On the calendar** — The promised day is chosen between the other deliveries, so two trucks do not come on the same morning.

## Open questions
- The contact person’s name is on the supplier (`contactPerson`), not on the order. **Taken:** read from `GET /suppliers/{id}`.
- There is no partial yes (F9). **Taken:** every variation shows all 100 pieces and never asks for a number.
- The promised date cannot be changed later (PO-9 is P1). ⚠ no endpoint. **Taken:** no “change date” is drawn.
