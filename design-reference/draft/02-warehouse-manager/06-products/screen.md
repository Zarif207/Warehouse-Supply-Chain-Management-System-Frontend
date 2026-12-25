# WM-06 — Product catalog
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F7, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/products

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find a product and see its price and what is free to sell.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/products` | `name`, `sku`, `barcode`, `category`, `mainSupplier`, `cartonSize`, both prices, `reorderPoint`, `isActive`, `stock`. Filters `search`, `stock=low|out`, `status`, sort by name or SKU. |
| GET | `/api/v1/categories` | `name` and `productCount` for the chips and the menu. |

## On this screen
- Available = `stock.available`, in the warehouse chosen at the top
- Low = available is at or below `reorderPoint`
- The picture is a drawing chosen by category. `imagePath` is always null today
- Order more → WM-10 with the product filled in

## States
- **Empty:** “Add your first product” with one button.
- **Loading:** Six grey rows or cards.
- **Error:** Retry line over the last known list.
- **Permission denied:** Staff do not open the catalog. They see products in Inventory.
- **Role difference:** Owner and manager may both add. Only the owner may stop selling a product (P1).

## The four variations
1. **Table with categories** — Name, supplier, both prices and what is free. Low stock is marked at the end of the row.
2. **Picture grid** — Large pack pictures. Fast for people who know the box but not the code.
3. **Category menu and stock bars** — Categories on the left. Each bar has a pink line at the reorder point, so “low” is something you see.
4. **List with a preview** — The list stays while the chosen product opens on the right, with an order button.

## Open questions
- The list cannot be filtered by category. `GET /products` has no such query. **Taken:** chips and menu are drawn; the filter would run on the loaded list until the API has it.
- No upload exists for product pictures. ⚠ no endpoint. **Taken:** simple pack drawings are used, one for each kind of product.
