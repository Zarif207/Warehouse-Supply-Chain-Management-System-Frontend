# WM-10 — New purchase order
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F8, steps 1–2
**Existing route:** src/app/(company)/workspace/[companySlug]/purchase-orders

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Order goods from one supplier for one warehouse.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/purchase-orders` | Sends `supplierId`, `warehouseId`, `requestedDeliveryDate`, `notes` and `lines[]` with `productId`, `quantityOrdered`, `unitBuyingPrice`. The answer has the number and status DRAFT. |
| PATCH | `/api/v1/purchase-orders/{id}` | The same body, when a draft is opened again. |
| GET | `/api/v1/suppliers` | The supplier list. |
| GET | `/api/v1/suppliers/{id}` | Phone, contact and usual delivery days. |
| GET | `/api/v1/warehouses` | The warehouses the person works in. |
| GET | `/api/v1/products/lookup` | Search by name, SKU or barcode with `available`. It has no buying price. |

## On this screen
- Total = pieces × price, worked out on the page and again by the system
- Above your limit: `approvalLimitAmount` from `GET /me`
- Products of one supplier: ⚠ no endpoint filters products by supplier
- Buying price: from `GET /products/{id}`, because the lookup does not have it

## States
- **Empty:** The supplier list is open, lines appear after a supplier is chosen.
- **Loading:** Lines keep their numbers while saving.
- **Error:** 422 under the line: “A product can appear once”. The typed lines are never lost.
- **Permission denied:** Staff cannot open it.
- **Role difference:** The owner sees no warning, because nothing is above the owner’s limit. D22: the owner still approves in a second step.

## The four variations
1. **Form with a running total** — Three choices on top, lines below, the total and the approval warning beside them. More from the same supplier is one tap away.
2. **Shop from the supplier** — The supplier’s products as pictures. Tap what is needed and the order fills on the right.
3. **Rows for the keyboard** — A grid for long orders: type or scan, Tab, Enter. Cartons and pieces side by side.
4. **Fill in the paper** — The order looks like the page the supplier will see. Parts with a pink line are changed in place.

## Open questions
- ⚠ no endpoint lists the products of one supplier. **Taken:** variations 1 and 2 need it. `GET /products` returns `mainSupplier`, so the page can filter what it has loaded.
- The product lookup has no buying price. **Taken:** the page reads it from the product after choosing.
- Orders are in pieces; people think in cartons. **Taken:** variation 3 shows both, the others only pieces.
