# Module 7. Products

Screens in this change: 7.1, 7.2, 7.3. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 7.1 Product catalog

| | |
|---|---|
| Chosen option | 2. Picture grid |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/06-products/sheet.png) `design-reference/draft/02-warehouse-manager/06-products/sheet.png` |
| Owner's instruction | No "Show more" button. The next products load by themselves while scrolling (infinite scroll). |
| Route | `/workspace/[companySlug]/products` (existing) |
| Opens as | page |
| Who | Owner, Manager; Staff read without buying prices |
| Missing APIs | API-7-1 |

**Layout, top to bottom**

1. Header panel: "Products", search "Name, SKU or barcode", "Add a product"
2. Category chips with counts, and Low, Out and Inactive in the same strip
3. Cards in five columns: pack drawing on a soft ground, pill Low or Out, name, SKU and carton size, price left, free pieces right
4. More cards load by themselves near the end of the page

**Phone:** Two cards in a row; search stays on top; Add in the bottom bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /products` | `id`, `name`, `sku`, `barcode`, `category.name`, `cartonSize`, `sellingPrice`, `reorderPoint`, `isActive`, `stock.available`, `search`, `stock`, `status`, `sortBy`, `page`, `limit`, `totalPages` | cards, 30 at a time |
| `GET /categories` | `id`, `name`, `productCount` | chips |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-7-1 Products of one category: category chips

**States**

- Loading: Ten card skeletons; five more at the end while the next page loads
- Empty: "Add your first product"
- Error: First page: ErrorState. A later page: "Could not load more" with Try again under the cards
- No permission: Staff see no Add button

**Patterns:** UI-01 Page header panel, UI-02 Toolbar strip, UI-05 Status pill, UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Search`, `Plus`

**Left out of the drawing**

- "Show 10 more"
- Product photos: the pack drawing follows the category

## 7.2 New product

| | |
|---|---|
| Chosen option | 4. Side panel |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/07-new-product/sheet.png) `design-reference/draft/02-warehouse-manager/07-new-product/sheet.png` |
| Owner's instruction | Opens as a drawer from the right side |
| Route | `/workspace/[companySlug]/products` |
| Opens as | drawer from the right |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Title "Add a product"
2. Pack drawing that follows the category, and the name
3. SKU and pieces in a carton; buying and selling price; category (with "New category") and main supplier; barcode and "Order again at"
4. Switch "Has a batch and an expiry date" with its explanation
5. Line "You earn on each piece BDT 20", in error colour when it is a loss
6. Footer: "Save and add another", "Save product"

**Phone:** Full width, one field per row, prices side by side.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /products` | `name`, `sku`, `barcode`, `categoryId`, `mainSupplierId`, `cartonSize`, `buyingPrice`, `sellingPrice`, `tracksBatch`, `reorderPoint` | save |
| `GET /categories` | `id`, `name` | list |
| `POST /categories` | `name`, `id` | New category |
| `GET /suppliers` | `id`, `name` | main supplier |

**States**

- Loading: Selects with skeleton rows; the button shows progress
- Empty: Cursor in Name, batch switch on
- Error: 409 under SKU or Barcode; 422 under the field
- No permission: The button is not shown to staff

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-08 Drawer, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Barcode`, `Plus`

## 7.3 Product detail

| | |
|---|---|
| Chosen option | 3. Stock over time |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/08-product-detail/sheet.png) `design-reference/draft/02-warehouse-manager/08-product-detail/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/products/[productId]` (existing) |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-7-2 |

**Layout, top to bottom**

1. Header panel: breadcrumb, name, pill Low; "Order more", and a menu with Edit and Stop selling
2. Left panel: chart "Stock in the last six days" with the reorder line
3. Right panel: pack drawing, SKU, carton size; bars for on hand, reserved, available; buying and selling price
4. Panel "Movements" with "See all": when, what, shelf, pieces, for, by

**Phone:** Numbers first, then chart, then movements as cards.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /products/{id}` | `name`, `sku`, `barcode`, `category.name`, `mainSupplier.name`, `cartonSize`, `buyingPrice`, `sellingPrice`, `reorderPoint`, `tracksBatch`, `isActive`, `stock.onHand`, `stock.reserved`, `stock.available`, `stock.quarantined`, `stockByWarehouse.warehouse` | facts |
| `GET /stock-movements` | `productId`, `createdAt`, `movementType`, `shelf.code`, `quantityDelta`, `referenceNumber`, `createdBy.name`, `warehouse`, `cursor` | list, and the chart counted back from today |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-7-2 Change a product or stop selling it: Edit and Stop selling

**States**

- Loading: Name from the catalogue; chart, numbers and rows load apart
- Empty: New product: zeros and "Order it for the first time"
- Error: Each panel has its own ErrorState
- No permission: 404 for an unknown product; staff are led to 12.2, which has no buying price

**Patterns:** UI-01 Page header panel, UI-03 Table in a card, UI-06 Buttons, UI-15 Facts, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `ShoppingCart`, `Ellipsis`, `Pencil`, `CircleOff`

**Added by plan**

- Edit (the drawer of 7.2, filled in) and Stop selling with a question that names the stock left; the PRD asks for the second one
