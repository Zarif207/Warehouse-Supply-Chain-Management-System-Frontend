# Module 6. Warehouses and shelves

Screens in this change: 6.5. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 6.5 Warehouse map

| | |
|---|---|
| Chosen option | 4. How full, as a heat map |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/05-warehouse-map/sheet.png) `design-reference/draft/02-warehouse-manager/05-warehouse-map/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/warehouses/[warehouseId]/map` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | API-6-1 |

**Layout, top to bottom**

1. Header panel: warehouse name, product search, switch "State" and "How full"
2. Main panel "How full": zones side by side, one column per rack, rows Top, Shelf 3, Shelf 2, Floor; every square has its pieces and a shade from Empty to "1,500 and more"
3. Boxes RCV (receiving) and Q-01 (quarantine) beside the racks
4. Legend and the list of empty shelves below
5. Side panel: the five fullest shelves with bars, then a card for the chosen shelf with its products and batches
6. View "State": the same squares in four labelled states: empty, in use, expires soon, blocked or expired

**Phone:** A list instead of the grid: one row per shelf with bar and pieces, grouped by rack; search on top.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /warehouses/{id}/map` | `warehouse.name`, `zones.name`, `zones.racks.code`, `zones.racks.shelves.id`, `zones.racks.shelves.code`, `zones.racks.shelves.pieces` | squares, fullest and empty shelves |
| `GET /products/lookup` | `id`, `name`, `sku`, `search`, `warehouseId` | product search |
| `GET /inventory/products/{productId}` | `warehouses.locations.shelf.code`, `warehouses.locations.onHand`, `warehouses.locations.batch.batchNumber` | ring around the shelves that hold the product |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-6-1 What stands on one shelf: products and batches of the chosen shelf

**States**

- Loading: The grid frame with rack names, squares as skeletons
- Empty: "This warehouse has no shelves yet." with "Set up the layout" (6.4) for the owner and manager
- Error: ErrorState with Try again
- No permission: 403: "You do not work in this warehouse"

**Patterns:** UI-06 Buttons, UI-15 Facts, UI-16 Switch between views, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Search`, `Warehouse`, `PackageOpen`

**Added by plan**

- The view "State" and the product search (PRD, 9. Warehouse map)
- A number in every square, so that the shade is never the only sign
