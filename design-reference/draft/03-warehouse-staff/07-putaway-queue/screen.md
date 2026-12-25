# WS-07 — Waiting for a shelf
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F11, step 1
**Existing route:** src/app/(company)/workspace/[companySlug]/receiving/putaway

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See what still lies in the receiving area and where it should go.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/putaways` | Waiting lines: `product`, `batch`, `onHand` as the pieces, the `shelf` where they stand and `suggestedShelf`. |

## On this screen
- Put away → WS-08
- Start the walk opens WS-08 for the first stop
- Scan → WS-09

## States
- **Empty:** “The receiving area is empty.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** A supplier cannot open it.
- **Role difference:** Same for staff and manager.

## The four variations
1. **Table** — Product, batch, pieces and the suggested shelf, with the delivery you just counted on top.
2. **Shelf signs** — Each card starts with the shelf code, painted as large as on the rack.
3. **One walk** — The warehouse from above with four numbered stops and the route from the gate.
4. **By zone** — Fill a trolley for one zone and take it there.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Table** — Five rows with pieces and shelf.
2. **Shelf signs** — Three signs on one screen.
3. **One walk** — Map on top, stops below.
4. **By zone** — Three zones below each other.

## Open questions
- “Waits since” and the receipt number (variation 1). **Taken:** ⚠ not in the answer of `GET /putaways`. They can be found in `GET /stock-movements`: the RECEIVE line of the batch has `createdAt` and `referenceNumber`. Or leave them out.
- Order of the walk. **Taken:** ⚠ no endpoint. It is drawn by zone and rack, from A to C.
- What is the suggested shelf based on? **Taken:** the shelf that already holds the product, else an empty one.
