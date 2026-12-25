# WM-09 — Purchase orders
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F8, steps 2–4
**Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Follow every order to a supplier, and see which one needs something.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/purchase-orders` | `poNumber`, `supplier`, `status`, `promisedDeliveryDate`, `lateDays`, `piecesOrdered`, `totalAmount`. Filters `status`, `supplierId`, `warehouseId`, `search`; sort by date or amount. |

## On this screen
- Late: `lateDays` above 0
- Received so far: not in the list. `piecesOrdered` is, the received number needs `GET /purchase-orders/{id}`
- Tabs join statuses: On the way = ACCEPTED and PARTLY_RECEIVED. The API filters one status at a time
- New purchase order → WM-10, a row → WM-11 to WM-14 by status

## States
- **Empty:** “No orders yet. Order your first goods.”
- **Loading:** Eight grey rows or cards.
- **Error:** Retry line.
- **Permission denied:** Staff do not see purchase orders. They see arrivals (WS-03).
- **Role difference:** The owner sees all warehouses, with a warehouse column.

## The four variations
1. **Table with status tabs** — One row for each order: status, arrival, pieces received and amount. Late orders say so in red.
2. **Board** — Orders move from left to right as they progress. Good for seeing where work piles up.
3. **Who has to act** — Grouped by person instead of status: you, Shakil, the supplier, the warehouse. Finished orders are folded away.
4. **Week of arrivals** — The coming week as a calendar, with late deliveries in red, and orders without a date beside it.

## Open questions
- The list has no “pieces received”. **Taken:** drawn, because half-arrived orders are the ones people look for.
- The status filter takes one status. **Taken:** tabs that join two statuses need two calls.
