# WM-18 — Stock of one product by shelf and batch
**Group:** 02-warehouse-manager · **Role:** Owner, Manager, Staff · **Flow:** F18, step 3
**Existing route:** new, no page exists yet

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Explain one stock number: on which shelf, in which batch, held for whom, and how it got there.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/inventory/products/{productId}` | `warehouses[].locations[]` with shelf, batch, `onHand` and `reserved`. |
| GET | `/api/v1/stock-movements` | `productId` and `warehouseId`. Every plus and minus with time, person, shelf and document. |

## On this screen
- Movements → WM-19 for this product
- Move to another shelf ⚠ no endpoint. `POST /putaways` is meant for goods that wait in the receiving area (WS-08)
- Order more → WM-10
- Shelf → WM-05

## States
- **Empty:** “Nothing in Dhaka.” The movements stay visible.
- **Loading:** Name and picture show, numbers are grey.
- **Error:** Shelves and movements fail separately.
- **Permission denied:** Another company’s product: not found.
- **Role difference:** Staff see no buying price.

## The four variations
1. **The sum on top** — 90 minus 20 is 70, in large numbers. Shelf, other warehouse and held orders below, movements beside them.
2. **On the floor plan** — The whole warehouse in grey and the one shelf in pink. Details of that shelf at the right.
3. **The path of 100 bottles** — One picture from the supplier to the shelf to the order. Widths are to scale.
4. **A bank statement** — In, out and what is left after every movement. The last line proves the number.

## Open questions
- Moving goods from shelf to shelf. **Taken:** ⚠ no endpoint. The contract knows the movement type RELOCATE, but nothing creates it.
- The answer does not say for which order pieces are held. **Taken:** the order is found through `GET /sales-orders`.
- The movement list has no running total. **Taken:** the page adds it up from the first movement, so all pages must be loaded for the statement.
- The Sankey picture works for one batch. **Taken:** with several batches the person picks one first.
