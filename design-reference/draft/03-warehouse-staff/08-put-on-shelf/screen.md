# WS-08 — Put goods on a shelf
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F11, steps 2–3
**Existing route:** src/app/(company)/workspace/[companySlug]/receiving/putaway

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Move goods from the receiving area to a shelf, so shops can buy them.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/putaways` | `lines[]` with `stockBalanceId`, `shelfId` and `quantity`. The answer says `stillWaiting`. Variation 4 sends two lines. |
| GET | `/api/v1/warehouses/{id}/map` | Racks and shelves with what lies on them, for the picture of the rack and the list of other shelves. |

## On this screen
- The button → next line of WS-07
- Another shelf → list of shelves
- Wrong shelf scanned: red step two with “This is A-02-03”

## States
- **Empty:** Does not apply.
- **Loading:** The product shows first, the rack follows.
- **Error:** “This shelf is blocked.” or “Only 90 are waiting.”
- **Permission denied:** Only staff of this warehouse.
- **Role difference:** Same for staff and manager.

## The four variations
1. **Three steps** — Scan the product, scan the shelf, say how many. A wrong shelf stops at step two.
2. **Rack from the front** — The rack as it looks when Jamal stands in front of it. The right level is marked.
3. **One giant sign** — The shelf code can be read from the other side of the hall. One button when it is done.
4. **Split over shelves** — One batch on more than one shelf, with a count for each and what is left.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Three steps** — Two scans and a number.
2. **Rack from the front** — Four levels.
3. **One giant sign** — The page is the sign.
4. **Split over shelves** — One card for each shelf.

## Open questions
- How much room does a shelf have? **Taken:** ⚠ no field in the contract. The page shows how many pieces lie there, not how many fit.
- Scanning a shelf code. **Taken:** ⚠ no endpoint finds a shelf by code. The page can compare with the codes from the map.
- Can quarantine goods be put on a normal shelf? **Taken:** no. Only a manager can release them (WS-19).
