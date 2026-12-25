# WS-11 — Pick an order
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F15, steps 2–3
**Existing route:** src/app/(company)/workspace/[companySlug]/picking

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Take the right pieces from the right shelves for one order.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/pick-lists` | The pick lines of this order: shelf, product, batch, `quantity`, `pickedQuantity`. |
| POST | `/api/v1/pick-lines/{id}/pick` | Sent for each line: `quantity`, and `code` with `clientScanId` when it was scanned. |

## On this screen
- After the last product → WS-12
- Lines are in walking order: zone, rack, shelf
- A line that is done is greyed and keeps its place

## States
- **Empty:** “Everything is picked.” with Pack the order.
- **Loading:** The current product first, the list after.
- **Error:** “This is not atta flour.” in red after a wrong scan. The line stays open.
- **Permission denied:** Only staff of this warehouse.
- **Role difference:** Same for staff and manager.

## The four variations
1. **One product at a time** — Shelf, product and number, readable from an arm’s length. Nothing else to decide.
2. **Whole list** — All 17 products by zone with tick boxes, like the paper list.
3. **Walk on the map** — The floor from above with the next seven racks and the current product beside it.
4. **In front of the rack** — The rack from the front. The level to take from is marked, with the number beside it.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **One product at a time** — Sign, product, number, button.
2. **Whole list** — Zones with tick boxes.
3. **Walk on the map** — Map, current product, the next two.
4. **In front of the rack** — Four levels and the number.

## Open questions
- A piece is missing on the shelf (D11). **Taken:** “Less is there” saves a smaller number, but ⚠ no endpoint to tell the manager or to take another shelf.
- Taking back a pick. **Taken:** ⚠ no endpoint to lower a picked number.
- Does the phone work without network? **Taken:** `clientScanId` prevents double saving, so scans can wait on the phone.
