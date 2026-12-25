# WM-19 — Stock movements
**Group:** 02-warehouse-manager · **Role:** Owner, Manager, Staff · **Flow:** F18, step 3
**Existing route:** src/app/(company)/workspace/[companySlug]/inventory/movements

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Answer “why is this number what it is?” with the full, unchangeable history.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/stock-movements` | `movementType`, `productId`, `warehouseId`, `search`, and `cursor` for older rows. `movementGroupId` ties the minus and the plus of one move together. |

## On this screen
- Document → the receipt, sales order, transfer or count
- Older → next cursor. There are no page numbers
- A movement can never be edited or deleted

## States
- **Empty:** “Nothing moved yet.”
- **Loading:** Rows with grey bars.
- **Error:** Message and Try again. Loaded rows stay.
- **Permission denied:** A supplier has no movements.
- **Role difference:** Managers and staff see their own warehouses. Buying price and value: owner and manager.

## The four variations
1. **By day** — Two days, each a table of its own with a total in the header. Filters by kind on top.
2. **As events** — Movements that belong together are one sentence: “Jamal received 100 pieces from Fresh Foods”.
3. **From and to** — Each row is a route with an arrow. The colour of the arrow tells what kind of move it was.
4. **Kinds, list, detail** — Three columns. Built to look something up: choose a kind, choose a row, read everything about it.

## Open questions
- There is no date filter and no filter by person or shelf. **Taken:** the buttons are drawn; they need three more query fields.
- ⚠ no endpoint for a download. **Taken:** the Download button waits for one.
- There are no day totals in the answer. **Taken:** they are added up from the loaded rows and hidden while the day is not fully loaded.
