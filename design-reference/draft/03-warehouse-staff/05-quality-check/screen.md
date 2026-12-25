# WS-05 — Quality check: batch, expiry, damage
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F10, steps 3–4
**Existing route:** src/app/(company)/workspace/[companySlug]/receiving/quality-inspection

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Part the good pieces from the damaged ones and save the receipt.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/purchase-orders/{id}/receipts` | `lines[]` with `quantityGood` 90, `quantityDamaged` 10, `batchNumber`, `expiryDate`, and `damageNote`. The answer carries the GRN number. |

## On this screen
- Save the receipt → WS-06
- Back keeps the numbers
- The button waits while the receipt is being saved, so it cannot be sent twice

## States
- **Empty:** All pieces count as good until something is marked.
- **Loading:** Not needed. The numbers come from WS-04.
- **Error:** Message above the button. Nothing is lost.
- **Permission denied:** Only staff of this warehouse.
- **Role difference:** Same for staff and manager.

## The four variations
1. **Split the bar** — One bar for all pieces. Pull the handle to part good from damaged, and read what will happen.
2. **Four questions** — Packaging, labels, expiry and seals with Yes or No. A No opens the count of damaged pieces.
3. **Mark the pieces** — A square for each piece. Tap the damaged ones.
4. **Two bins** — Good goes to a shelf, damaged goes to quarantine. Each bin has a large counter.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Split the bar** — The bar and the note.
2. **Four questions** — Yes and No sized for a thumb.
3. **Mark the pieces** — 100 small squares.
4. **Two bins** — Two bins above each other.

## Open questions
- Photos of the damage. **Taken:** ⚠ no endpoint. `damageNote` is text only.
- The four questions of variation 2. **Taken:** the answer of a receipt has a `checklist`, but the request has no field for it. ⚠ cannot be saved today.
- Do damaged pieces count as received? (D2) **Taken:** no. Fresh Foods still has to bring 10.
- Everything is damaged (D17). **Taken:** allowed: 0 good and 100 damaged. All go to quarantine.
