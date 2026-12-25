# WS-10 — Orders to pick
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F15, step 1
**Existing route:** src/app/(company)/workspace/[companySlug]/picking

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Choose which order to pick, and start it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/pick-lists` | Pick lines of confirmed orders: order, shop, shelf, product, batch, `quantity`, `pickedQuantity`. The page groups them by order, or by shelf in variation 4. |
| POST | `/api/v1/sales-orders/{id}/start-picking` | The Start button. The order becomes PICKING. |

## On this screen
- Start or Continue → WS-11
- Print opens the browser print
- The packed column of variation 2 needs `GET /sales-orders?status=PACKED`

## States
- **Empty:** “Nothing to pick. New orders appear when a manager confirms them.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** A supplier cannot open it.
- **Role difference:** Prices are not shown while picking.

## The four variations
1. **Table** — One row for each order with products, progress and the day the shop wants it.
2. **Three columns** — Not started, picking, packed. An order moves to the right as work goes on.
3. **One suggestion** — The page names the order to finish first. The other six are below.
4. **By shelf** — Several orders in one walk. Each shelf shows how many pieces go to which shop.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Table** — Seven rows with a ring for progress.
2. **Three columns** — One column at a time.
3. **One suggestion** — One large card and a short list.
4. **By shelf** — Shelves in walking order.

## Open questions
- Can two people pick the same order? **Taken:** the contract does not stop it. The page should show who started, but there is no field for that.
- Picking several orders in one walk (variation 4). **Taken:** works with the endpoints, one call for each pick line. The app has to keep the pieces of each shop apart.
