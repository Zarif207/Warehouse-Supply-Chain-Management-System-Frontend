# WS-18 — Stock counts and adjustments
**Group:** 03-warehouse-staff · **Role:** Staff, Manager · **Flow:** 2.20, stock counts (P1, INV-8)
**Existing route:** src/app/(company)/workspace/[companySlug]/stock-adjustments

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Compare what lies on the shelf with what StockFlow thinks.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/warehouses/{id}/map` | Zones, racks and shelves with the pieces on each, to choose what to count. |
| GET | `/api/v1/inventory/products/{productId}` | Expected pieces for each shelf and batch. |

⚠ The expected quantity can be read. Saving and approving a count has no endpoint.

## On this screen
- Differences need a reason: DAMAGED, LOST, FOUND, ENTRY_MISTAKE
- Sadia approves, sends back or asks for a second count
- Expected number is taken at the start of the count

## States
- **Empty:** “No counts yet.” with Start a count.
- **Loading:** Shelves first, lines after.
- **Error:** Message and Try again. Numbers stay on the phone.
- **Permission denied:** A supplier cannot open it.
- **Role difference:** Staff count. Only a manager or the owner approves a difference.

## The four variations
1. **Count sheet** — All lines in one table: what StockFlow says, what was counted, the difference and the reason.
2. **Shelf by shelf** — The rack at the left shows where to stand. Only the lines of this shelf are open.
3. **Only what differs** — Ten lines match and step back. The page is about the two missing tins.
4. **Blind count** — One line at a time with a number pad. The expected number stays hidden.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Count sheet** — Lines with a field for each.
2. **Shelf by shelf** — Small rack, large counters.
3. **Only what differs** — One card.
4. **Blind count** — Number and pad.

## Open questions
- Saving a count, sending it and approving it (INV-8, P1). **Taken:** ⚠ no endpoint at all. The four drawings show the screen as it should be when the endpoints exist.
- Should the expected number be hidden? **Taken:** variation 4 hides it, the others show it.
- Goods move during a count. **Taken:** the difference is measured against the number at the start.
