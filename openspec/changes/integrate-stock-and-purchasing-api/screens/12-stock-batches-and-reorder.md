# Module 12. Stock, batches and reorder

Screens in this change: 12.1, 12.2, 12.3. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 12.1 Inventory

| | |
|---|---|
| Chosen option | 3. List and detail |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/17-inventory/sheet.png) `design-reference/draft/02-warehouse-manager/17-inventory/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/inventory` (existing), `?productId=` |
| Opens as | page |
| Who | Owner, Manager, Staff |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "Inventory"
2. Left panel: search, chips All, Low, Expires soon; rows with product, SKU, free pieces and "low" or "expires soon"
3. Right: name, SKU, category; buttons Movements and Order more
4. Ring with free, held and quarantine, each with one line
5. Table: shelf, batch, expires, on hand, held, free
6. Facts: order again at, stock in other warehouses, supplier

**Phone:** List first, product as its own view; the ring is above the shelf cards.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /inventory` | `product.id`, `product.name`, `product.sku`, `warehouse.name`, `onHand`, `reserved`, `available`, `quarantined`, `nextExpiryDate`, `isExpiringSoon`, `isLow`, `attention`, `warehouseId`, `search`, `sortBy`, `page` | list and ring; Low and Expires soon split the rows of `attention=true` |
| `GET /inventory/products/{productId}` | `warehouses.locations.shelf.code`, `warehouses.locations.batch.batchNumber`, `warehouses.locations.batch.expiryDate`, `warehouses.locations.onHand`, `warehouses.locations.reserved` | table |
| `GET /products/{id}` | `cartonSize`, `category.name`, `reorderPoint`, `mainSupplier.name`, `stockByWarehouse.available` | facts |

**States**

- Loading: Row skeletons; the detail loads apart
- Empty: "No stock yet." with a button to 10.2 for owner and manager
- Error: List and detail fail apart
- No permission: Suppliers have no access; staff see no buying price and no Order more

**Patterns:** UI-02 Toolbar strip, UI-03 Table in a card, UI-05 Status pill, UI-06 Buttons, UI-14 List beside detail, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `ArrowRightLeft`, `ShoppingCart`, `Search`

**Left out of the drawing**

- Which order holds the pieces: the answer does not say it

## 12.2 Stock of one product by shelf and batch

| | |
|---|---|
| Chosen option | 2. On the floor plan |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/18-stock-by-shelf/sheet.png) `design-reference/draft/02-warehouse-manager/18-stock-by-shelf/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/inventory/[productId]` (new route), `?warehouseId=` |
| Opens as | page |
| Who | Owner, Manager, Staff |
| Missing APIs | API-6-1 |

**Layout, top to bottom**

1. Header panel: breadcrumb, product name, Movements
2. Panel "Where it is in Dhaka": all racks as small grey blocks by zone, the shelves with this product in primary with the pieces
3. Boxes for the receiving area and quarantine
4. Side panel for the chosen shelf: code and place, on hand, held, free, batch, expiry, "Count this shelf"

**Phone:** A list of shelves first, the plan behind a switch.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /inventory/products/{productId}` | `product.name`, `warehouses.warehouse`, `warehouses.onHand`, `warehouses.reserved`, `warehouses.available`, `warehouses.quarantined`, `warehouses.locations.shelf.id`, `warehouses.locations.shelf.code`, `warehouses.locations.shelf.type`, `warehouses.locations.batch.batchNumber`, `warehouses.locations.batch.expiryDate`, `warehouses.locations.onHand`, `warehouses.locations.reserved` | pink shelves and side panel |
| `GET /warehouses/{id}/map` | `zones.name`, `zones.racks.code`, `zones.racks.shelves.id`, `zones.racks.shelves.code`, `specialLocations.code` | the grey plan |
| `GET /stock-movements` | `productId`, `warehouseId`, `createdAt`, `createdBy.name`, `movementType` | "Put here by" |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-6-1 What stands on one shelf: what else stands on the shelf

**States**

- Loading: Name first, plan and panel as skeletons
- Empty: "Nothing in Dhaka." The link to the movements stays
- Error: Plan and panel fail apart
- No permission: 404 for an unknown product

**Patterns:** UI-06 Buttons, UI-14 List beside detail, UI-15 Facts, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `ArrowRightLeft`, `ClipboardCheck`, `MapPin`

**Left out of the drawing**

- "Move to another shelf"
- "Count this shelf" until 16.2 works (API-16-3 belongs to that screen)

## 12.3 Stock movements

| | |
|---|---|
| Chosen option | 3. From and to |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/19-stock-movements/sheet.png) `design-reference/draft/02-warehouse-manager/19-stock-movements/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/inventory/movements` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff |
| Missing APIs | API-12-1 |

**Layout, top to bottom**

1. Header panel: "Stock movements", "From where, to where"
2. Strip: search product or batch, any type, any place, any person, last 7 days
3. Rows as routes: time, product, from, an arrow with the pieces in the tone of its kind, to, person
4. "Show older" at the end

**Phone:** Each route is a card: product and pieces on top, from and to below with an arrow.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /stock-movements` | `id`, `createdAt`, `movementType`, `movementGroupId`, `product.name`, `batch.batchNumber`, `warehouse.name`, `shelf.code`, `shelf.type`, `quantityDelta`, `referenceType`, `referenceNumber`, `reason`, `createdBy.name`, `productId`, `warehouseId`, `search`, `cursor`, `limit`, `nextCursor`, `hasMore` | rows; minus and plus with one `movementGroupId` become one route; without a partner the other end is the document |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-12-1 Filter stock movements: place, person and date filters

**States**

- Loading: Eight route skeletons
- Empty: "Nothing moved yet."
- Error: Loaded rows stay; "Show older" turns into Try again
- No permission: Suppliers have no access; staff see no cost

**Patterns:** UI-02 Toolbar strip, UI-03 Table in a card, UI-05 Status pill, UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `ArrowRight`, `ArrowRightLeft`, `Search`

**Left out of the drawing**

- "Download"
