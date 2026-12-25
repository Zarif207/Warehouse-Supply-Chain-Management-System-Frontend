# SH-06 — New sales order
**Group:** 05-shops · **Role:** Staff, Manager · **Flow:** F13, steps 1–4
**Existing route:** src/app/(company)/workspace/[companySlug]/sales-orders

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Write down what a shop wants, with the right price and with a look at the stock.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/sales-orders` | `shopId`, `warehouseId`, `requestedDeliveryDate`, `notes` and `lines[]` with `productId` and `quantityOrdered`. Price and cost are copied by the server. |
| GET | `/api/v1/shops` | The shop, its `address`, `creditLimit`, `due` and `homeWarehouse`, which fills the warehouse. |
| GET | `/api/v1/products/lookup` | `name`, `sku`, `barcode`, `cartonSize`, `sellingPrice`, `available` for the chosen warehouse, by `search`. |
| GET | `/api/v1/warehouses` | The list for “From warehouse”. |

## On this screen
- After saving → SH-07 as SO-5531, state PENDING
- Total = Σ pieces × price
- More than the free stock can be saved, but it cannot be confirmed (F14)
- One key per form, so a double click makes one order

## States
- **Empty:** No lines yet: “Type or scan the first product.” Save is grey.
- **Loading:** The list of products shows grey tiles.
- **Error:** More than in stock: “Only 90 in stock. You can still save it.” in yellow under the line.
- **Permission denied:** Not used: every company role may enter orders.
- **Role difference:** Owner and manager may change the price on a line and give a discount (`discountType`, `discountValue`, P1). Staff see the price only.

## The four variations
1. **Form with quick search** — Shop, warehouse and day on top. Type three letters, press Enter, and the line is there.
2. **Shelf and basket** — Pictures of the products with the free stock. The basket stands at the right.
3. **Order pad** — It looks like the paper pad Jamal carries, but the sum is done for them.
4. **One product at a time** — Big picture, big numbers and a keypad, for a tablet on the shop counter.

## Open questions
- Product pictures and categories (variation 2). **Taken:** ⚠ `GET /products/lookup` gives neither a picture nor a category. The page reads them from `GET /products`.
- “Easy to add” (variation 3). **Taken:** ⚠ no endpoint suggests products. It shows other goods of the same supplier from the product list.
- Discounts. **Taken:** P1 in the flow (SO-10), although the contract has the fields. Not drawn.
- Cartons as unit (variation 4). **Taken:** the contract knows only pieces. The page multiplies by `cartonSize`.
