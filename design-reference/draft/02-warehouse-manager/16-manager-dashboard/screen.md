# WM-16 — Manager dashboard
**Group:** 02-warehouse-manager · **Role:** Manager · **Flow:** F18, steps 1–2
**Existing route:** src/app/(company)/workspace/[companySlug]/dashboard

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Start the day in one warehouse: what must be confirmed, what is late, what is running out.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/dashboard` | The same answer as for the owner, limited to the manager’s warehouses. `supplierDue` is null. |
| GET | `/api/v1/sales-orders` | Orders to confirm, `status=PENDING`, with shop, amount and pieces. Credit comes from `GET /shops/{id}`, stock from `GET /inventory`. |
| GET | `/api/v1/inventory` | Low stock, with `attention=true`. |

## On this screen
- Confirm → SH-08, which checks stock and credit again
- Being picked and packed: counted from `GET /sales-orders` by status
- 923 at receiving: `GET /warehouses/{id}/map`, special location RCV
- Counts and returns that wait: read with WS-18 and WS-19

## States
- **Empty:** Nothing waits: “All done. 0 orders to confirm.”
- **Loading:** Labels show, numbers are grey.
- **Error:** Each card fails alone.
- **Permission denied:** Not possible. Everyone has a dashboard.
- **Role difference:** With two warehouses, the choice at the top switches between them.

## The four variations
1. **Orders to confirm first** — Counts on top, then the orders with a Confirm button on each row, and low stock beside them.
2. **From gate to shop** — Six stages from left to right with a count and one button each. Shows where work is stuck.
3. **Next order, ready to decide** — The next order is opened with stock and credit already checked. Everything else is a short list.
4. **The floor and a queue** — All racks as a small picture, and one mixed list of everything that waits for Sadia.

## Open questions
- The dashboard has no counts for picking, packed or receiving. **Taken:** they are counted from the lists. One call for all of them would be better.
- Can an order be confirmed from the list without opening it? **Taken:** yes, in variation 1, and it opens when stock or credit is a problem.
