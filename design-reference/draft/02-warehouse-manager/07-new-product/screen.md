# WM-07 — New product
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F7, steps 1–3
**Existing route:** src/app/(company)/workspace/[companySlug]/products

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Describe a product once, so it can be ordered and sold.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/products` | Sends `name`, `sku`, `barcode`, `categoryId`, `mainSupplierId`, `cartonSize`, `buyingPrice`, `sellingPrice`, `tracksBatch`, `reorderPoint`. Only name and the prices are required. |
| GET | `/api/v1/categories` | The category list. |
| POST | `/api/v1/categories` | “New category” inside the list. Sends `name`. |
| GET | `/api/v1/suppliers` | The main supplier list. |

## On this screen
- All fields above. `cartonLabel` stays “carton”
- Earned on each piece = selling minus buying, worked out on the page
- Saving never adds stock

## States
- **Empty:** The form with the cursor in Name, batch tracking on.
- **Loading:** The button shows progress.
- **Error:** 409 under SKU or Barcode: “MJ-250 is already used by Mango juice”. 422 when a price is below zero.
- **Permission denied:** Staff have no Add button.
- **Role difference:** Same for owner and manager.

## The four variations
1. **Three sections with a preview** — What it is, buying and selling, in the warehouse. The finished product card grows on the right.
2. **Three columns** — Everything visible at once, with the money column working out what each piece and carton earns.
3. **Start with the barcode** — Scan the pack first, then fill in the rest. Made for adding many products while standing at the shelf.
4. **Side panel** — All fields in a narrow panel over the catalog, with “Save and add another”.

## Open questions
- D15: the flow says the form cannot make a category, but the contract has `POST /categories`. **Taken:** a small “New category” choice is drawn.
- Is a selling price below the buying price refused? **Taken:** no, the page only shows the loss in red.
- A product cannot be changed after saving. ⚠ no endpoint updates a product. **Taken:** no edit screen exists in this set. WM-08 shows the facts as read-only.
