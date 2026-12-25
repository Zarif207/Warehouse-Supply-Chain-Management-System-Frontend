# WM-01 — Warehouses
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F4, step 1
**Existing route:** src/app/(company)/workspace/[companySlug]/warehouses

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See every warehouse at a glance: how full it is, what it holds and who runs it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/warehouses` | `name`, `code`, `city`, `address`, `managers[]`, `shelvesTotal`, `shelvesUsed`, `stockValue`, `isActive`. The two totals are added from the rows. |

## On this screen
- Name, code, address
- Shelves in use: `shelvesUsed` of `shelvesTotal`
- Stock value: `stockValue`
- Manager: `managers[].name`
- New warehouse → WM-02, open → WM-03, map → WM-05
- Variation 3 needs `GET /warehouses/{id}/map` once for each warehouse

## States
- **Empty:** No warehouse yet: “Add your first warehouse”, which opens WM-02.
- **Loading:** Two grey cards or rows.
- **Error:** Retry line in place of the list.
- **Permission denied:** Staff do not see the page. Their warehouse is set for them.
- **Role difference:** A manager sees only the warehouses they work in, and no New warehouse button.

## The four variations
1. **Two large cards** — Each warehouse is a card with its fill bar, value and manager, and two doors: open it, or see the map. The next free slot is a dashed card.
2. **Totals and a table** — Three totals on top and one row for each warehouse. Stays readable with twenty warehouses.
3. **Small floor plans** — Every rack and shelf drawn as coloured lines. Shows where it is full and where goods expire before opening anything.
4. **Dark summary and rows** — A sentence says how much is stored and where there is room, over wide rows with coloured codes.

## Open questions
- Does a manager see the stock value? The contract returns it to both. **Taken:** yes, for their own warehouse.
- The number of warehouses the plan allows has no endpoint for the owner. ⚠ no endpoint. **Taken:** shown in variations 1 and 2, logged with CO-16.
