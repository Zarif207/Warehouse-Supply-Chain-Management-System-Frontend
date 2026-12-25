# WS-12 — Pack an order
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F15, steps 4–5
**Existing route:** src/app/(company)/workspace/[companySlug]/packing

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Check that the box is right and make the invoice.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/sales-orders/{id}/packing` | Shop with address and phone, and lines with `quantity`, `picked` and the barcode to scan. |
| POST | `/api/v1/sales-orders/{id}/pack` | The pink button. Optional `lines[]` with `scanned`. The order becomes PACKED and the invoice INV-5531 is made. |

## On this screen
- The button stays grey until everything is picked (DEL-2)
- After packing → invoice (SH-10) and WS-13
- Print uses the browser

## States
- **Empty:** “Nothing is picked yet.” with a link to WS-11.
- **Loading:** Shop first, then lines.
- **Error:** “2 pieces are not picked yet.” with the product.
- **Permission denied:** Only staff of this warehouse.
- **Role difference:** Staff see the amount because they hand over the invoice.

## The four variations
1. **Fill the box** — The box on the page fills up with every piece. The total is confirmed in one step.
2. **Invoice beside it** — What was packed at the left, the invoice it will become at the right.
3. **Scan every piece** — 20 squares turn green one by one. For orders where a mistake is expensive.
4. **Label for the box** — The page ends with a label to print and three small checks.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Fill the box** — Box, number, shop.
2. **Invoice beside it** — Packed line above the invoice.
3. **Scan every piece** — Counter and 20 squares.
4. **Label for the box** — Label, contents, number of boxes.

## Open questions
- Number of boxes and labels (variation 4). **Taken:** ⚠ no field in the contract. The label can be printed but the number is not saved.
- Is scanning every piece required? (D3) **Taken:** no. `lines` is optional.
- The order is cancelled after packing (D9). **Taken:** the invoice exists already. The page does not offer Cancel.
