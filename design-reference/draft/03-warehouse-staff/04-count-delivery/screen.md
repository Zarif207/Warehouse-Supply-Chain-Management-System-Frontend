# WS-04 — Count a delivery
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F10, step 2
**Existing route:** src/app/(company)/workspace/[companySlug]/receiving

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Record how many pieces really came, with batch and expiry date.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/receiving` | The lines of the order: product, `cartonSize`, `quantityOutstanding`, whether a batch is needed, `suggestedShelf`. |
| POST | `/api/v1/purchase-orders/{id}/receipts` | This page prepares `batchNumber` and `expiryDate`. The receipt is sent after the quality check (WS-05). |

## On this screen
- Next → WS-05
- With more than one product the same block repeats for each
- Scan the carton to fill the batch

## States
- **Empty:** Every counter starts at 0, not at the expected number.
- **Loading:** The product shows first.
- **Error:** “More than is still expected.” when the good pieces are above 100 (RCV-8).
- **Permission denied:** Only staff of this warehouse.
- **Role difference:** Staff and manager see the same.

## The four variations
1. **Cartons and loose** — Count full cartons and loose pieces. The page adds them up and compares with the order.
2. **Number pad** — One large number with a pad for the thumb or a touch screen at the gate.
3. **Tap the cartons** — Every carton is a picture. Tap it when it is checked, and the total grows.
4. **Paper against eyes** — What the delivery note says beside what is really there, line by line.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Cartons and loose** — Two steppers and the sum.
2. **Number pad** — Number and pad. Batch follows on the next page.
3. **Tap the cartons** — Six tiles, then batch and expiry.
4. **Paper against eyes** — Two columns for each line.

## Open questions
- Should the expected number be visible while counting? **Taken:** yes in these drawings. Hiding it gives an honest count but slows the work.
- Save for later. **Taken:** ⚠ no endpoint for a half-finished count. It can be kept on the phone.
- Same batch number with a different expiry date. **Taken:** the backend refuses it. The message stands under the date.
