# WS-03 — Arrivals
**Group:** 03-warehouse-staff · **Role:** Staff, Manager · **Flow:** F9, step 4 → F10, step 1
**Existing route:** src/app/(company)/workspace/[companySlug]/receiving

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find the order that belongs to the truck at the gate and start counting.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/receiving` | Accepted and partly received orders, with `promisedDeliveryDate`, `lateDays` and lines: `quantityOutstanding`, `cartonSize`, `suggestedShelf`. |

## On this screen
- Count → WS-04
- Call → supplier phone from `GET /suppliers/{id}`
- Search by supplier or order number
- Sorted by promised day

## States
- **Empty:** “No trucks expected.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** A supplier cannot open it.
- **Role difference:** Buying prices are in the answer but not drawn for staff.

## The four variations
1. **Table** — Four accepted orders with pictures of the products, pieces still to come and a Count button.
2. **Whose truck is it?** — A card for each supplier with everything that should be on the truck.
3. **By day** — A week on top. Today’s trucks first, then those that should have come on Thursday, with a Call button.
4. **List and contents** — Choose an order and see products, barcodes, cartons and the shelf they will go to.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Table** — Rows with pictures and pieces.
2. **Whose truck is it?** — Large cards.
3. **By day** — The week, then today and the late ones.
4. **List and contents** — One order opened.

## Open questions
- Goods arrive without an order. **Taken:** not possible in the contract. The page has no button for it.
- May staff see `unitBuyingPrice`? **Taken:** the page leaves it out.
