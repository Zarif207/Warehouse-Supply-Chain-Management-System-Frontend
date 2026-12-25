# WM-08 — Product detail
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F7, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/products/[productId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Answer “do we have it, where, and what does it cost?” for one product.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/products/{id}` | All facts, `stock` with four numbers, and `stockByWarehouse[]`. |
| GET | `/api/v1/stock-movements` | The list and the chart, with `productId`. Newest first. |

## On this screen
- On hand 90, reserved 20, available 70, quarantine 0
- Shelf and batch come from `GET /inventory/products/{productId}`
- The chart is worked out backwards from today’s stock and the movements
- Coming and going in variation 4 ⚠ no endpoint finds purchase or sales orders by product
- Order more → WM-10 with the product filled in

## States
- **Empty:** A new product shows 0 and “Order it for the first time”.
- **Loading:** The name shows from the list, numbers are grey.
- **Error:** Retry in the part that failed. The facts and the movements load apart.
- **Permission denied:** 404 for another company’s product.
- **Role difference:** Staff open WM-18 instead, without the buying price.

## The four variations
1. **Totals, then movements** — Picture, four stock numbers and the list of every movement in tabs below.
2. **Where the bottles are** — One bar splits 90 into free and reserved. Below it, how the stock got here, step by step.
3. **Stock over time** — A chart of the last six days with the reorder line, beside the three numbers as bars.
4. **Product sheet** — Large picture and all facts on the left, stock by warehouse and what is coming and going on the right.

## Open questions
- ⚠ no endpoint changes a price, a reorder point or stops a product. **Taken:** no Edit button is drawn. It would sit beside “Order more”.
- ⚠ no endpoint finds orders by product. **Taken:** drawn in variation 4 only.
- After the 10 damaged bottles go back, the order stays PARTLY_RECEIVED (D2). **Taken:** shown as such.
