# WS-06 — Goods receipt
**Group:** 03-warehouse-staff · **Role:** Staff, Manager · **Flow:** F10, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/receiving

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Confirm what was saved and lead to the shelf.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/purchase-orders/{id}/receipts` | The answer: `grnNumber` GRN-236, `receivedBy`, `receivedAt`, items with arrived, good and damaged. |
| GET | `/api/v1/purchase-orders/{id}` | The order after the receipt: status PARTLY_RECEIVED and how many are still to come. |

## On this screen
- Put it on the shelf → WS-08
- Next delivery → WS-03
- Print uses the browser

## States
- **Empty:** Does not apply.
- **Loading:** The button on WS-05 waits, then this page opens.
- **Error:** It stays on WS-05 with the message.
- **Permission denied:** Does not apply.
- **Role difference:** A manager also sees “Decide about the 10 damaged pieces”.

## The four variations
1. **Done** — A short confirmation with two numbers and one large next step.
2. **Paper receipt** — The receipt as a document to print and sign with the driver.
3. **What changed** — Three numbers before and after, and the lines written in the stock history.
4. **Journey of the goods** — Five steps from order to shop. Three are done, the fourth is Jamal’s.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Done** — Big tick and next step.
2. **Paper receipt** — The receipt on a small page.
3. **What changed** — Three lines, before and after.
4. **Journey of the goods** — Steps with the button inside the current one.

## Open questions
- The totals of the receiving area and of quarantine in variation 3. **Taken:** they come from `GET /dashboard` or `GET /inventory`, not from the receipt.
- Signature of the driver. **Taken:** ⚠ no field. It is only a line on the printed page.
- Can a wrong receipt be changed? **Taken:** ⚠ no endpoint. A manager would correct it with an adjustment.
