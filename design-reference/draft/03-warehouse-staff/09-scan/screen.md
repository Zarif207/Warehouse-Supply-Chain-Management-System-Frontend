# WS-09 — Scan
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** 2.20, barcode scanning (P1, DEL-10); helps F10, F11, F15
**Existing route:** src/app/(company)/workspace/[companySlug]/scan

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find a product by its barcode and do something with it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/products/lookup` | Looks up a barcode or SKU and answers with name, `sku`, `barcode`, `cartonSize`, `sellingPrice` and `available`. |

⚠ A product barcode can be looked up. Shelf and batch codes have no endpoint.

## On this screen
- Open → product page
- Put on a shelf → WS-08
- Pick for an order → WS-11
- Type the number when the label is torn

## States
- **Empty:** Camera with a frame and “Point at a barcode”.
- **Loading:** The frame turns green at once, the card follows.
- **Error:** “No product has this barcode.” with the number, Try again and Search by name.
- **Permission denied:** Without camera permission the page opens on “Type the number”.
- **Role difference:** Staff do not see the buying price.

## The four variations
1. **Camera first** — The camera fills the page. The result rises from the bottom.
2. **Camera and card** — A small camera with everything scanned today, and a full product card beside it.
3. **Scan, then choose** — After the scan the page asks what to do. Six large choices.
4. **Scan many** — Scan without stopping. The list counts, then becomes a sales order.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Camera first** — Result as a sheet.
2. **Camera and card** — Camera, card and today’s scans.
3. **Scan, then choose** — Six tiles.
4. **Scan many** — Camera on top, list below.

## Open questions
- Scanning a shelf code or a batch code. **Taken:** ⚠ no endpoint. Only products can be looked up today.
- “On shelf” and “held” numbers. **Taken:** the lookup has only `available`. The rest comes from `GET /inventory/products/{productId}`.
- Scan many (variation 4). **Taken:** ⚠ no endpoint for a list of scans. It stays on the phone until a sales order is made.
- Report damage. **Taken:** ⚠ no endpoint for staff.
