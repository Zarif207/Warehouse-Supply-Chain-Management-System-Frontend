# Module 6. Warehouses and shelves

Screens in this change: 6.1, 6.2, 6.3, 6.4. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 6.1 Warehouses

| | |
|---|---|
| Chosen option | 1. Two large cards |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/01-warehouses/sheet.png) `design-reference/draft/02-warehouse-manager/01-warehouses/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/warehouses` (existing) |
| Opens as | page |
| Who | Owner; Manager for their own warehouses |
| Missing APIs | API-5-2 |

**Layout, top to bottom**

1. Header panel: "Warehouses" and "New warehouse"
2. Two large cards in a row: house mark, name, address, code
3. "Shelves in use 44 of 48" with a bar
4. Stock value and manager with avatar
5. Buttons "Open" and "See the map"
6. Last card with a dashed line: "Add another warehouse" with the limit of the plan

**Phone:** One card per row; New warehouse at the bottom.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /warehouses` | `id`, `name`, `code`, `city`, `address`, `isActive`, `managers.name`, `shelvesTotal`, `shelvesUsed`, `stockValue` | cards |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-2 Read the subscription: "Your trial allows 5"

**States**

- Loading: Two card skeletons
- Empty: "Add your first warehouse", opens 6.2
- Error: ErrorState in place of the cards
- No permission: Staff: AccessDenied, with a way to the map

**Patterns:** UI-01 Page header panel, UI-04 Number card, UI-06 Buttons, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Warehouse`, `Map`, `Plus`

## 6.2 New warehouse

| | |
|---|---|
| Chosen option | 3. Side panel with what comes next |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/02-new-warehouse/sheet.png) `design-reference/draft/02-warehouse-manager/02-new-warehouse/sheet.png` |
| Owner's instruction | Opens as a drawer. |
| Route | `/workspace/[companySlug]/warehouses` |
| Opens as | drawer |
| Who | Owner |
| Missing APIs | API-5-2 |

**Layout, top to bottom**

1. Title "New warehouse"
2. Name, Code with "Short, on every label. Cannot repeat.", City, Address
3. Time line with what comes next: the warehouse exists with RCV and Q-01; add shelves; invite a manager
4. Footer: Cancel, Create warehouse
5. After saving, the drawer page says "Chattogram is ready" with "Add shelves" and "Invite a manager"

**Phone:** Full width, footer above the keyboard.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /warehouses` | `name`, `code`, `city`, `address`, `id` | create |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-2 Read the subscription: limit of the plan before saving

**States**

- Loading: The button shows progress
- Empty: Cursor in Name
- Error: 409 under Code; 403 or 422 for the plan limit on top, with a link to 5.2
- No permission: The button is not shown to managers

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-08 Drawer, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Warehouse`, `Grid3x3`, `UserPlus`

## 6.3 Warehouse detail

| | |
|---|---|
| Chosen option | 2. The whole floor in numbers |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/03-warehouse-detail/sheet.png) `design-reference/draft/02-warehouse-manager/03-warehouse-detail/sheet.png` |
| Owner's instruction | Combine two options: the banner at the top comes from option 4 (What needs you here), the data below it from option 2. |
| Route | `/workspace/[companySlug]/warehouses/[warehouseId]` (existing) |
| Opens as | page |
| Who | Owner, Manager of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Dark banner with dots (from option 4): name, code, address, manager; "Open the map" and "Add shelves"; shelves in use and stock value at the right
2. Panel "What needs you in Dhaka" with four cards: pieces at RCV (Put on shelf), shelves that expire soon (See batches), pieces in Q-01 (Decide), empty shelves (See the map)
3. Panel "Pieces on each shelf, from the floor up" with the legend In use, Expires soon, Blocked, Empty
4. One panel per zone: "14 of 16 in use" and a grid with one column per rack and one cell per shelf with its pieces

**Phone:** Cards two by two; zones under each other; a zone scrolls sideways when it has more than four racks.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /warehouses/{id}` | `name`, `code`, `address`, `managers.name`, `shelvesUsed`, `shelvesTotal`, `stockValue` | banner |
| `GET /warehouses/{id}/map` | `zones.name`, `zones.racks.code`, `zones.racks.shelves.code`, `zones.racks.shelves.state`, `zones.racks.shelves.pieces`, `specialLocations.code`, `specialLocations.pieces` | cards and zones; totals are added from it |

**States**

- Loading: Name from the list, numbers and cells as skeletons
- Empty: Only RCV and Q-01: "Add your first zone", opens 6.4
- Error: Banner and zones fail apart, each with its own ErrorState
- No permission: 404 for a warehouse the person does not work in; staff are led to the map

**Patterns:** UI-01 Page header panel, UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Map`, `Plus`, `PackageOpen`, `CalendarClock`, `ShieldAlert`, `Grid3x3`

**Left out of the drawing**

- RCV, Q-01 and stock value cards at the bottom (they are in the banner and the four cards)
- The dark header repeats nothing from the page title: the banner is the title

## 6.4 Zones, racks and shelves

| | |
|---|---|
| Chosen option | 2. Placed on the floor |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/04-zones-racks-shelves/sheet.png) `design-reference/draft/02-warehouse-manager/04-zones-racks-shelves/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/warehouses/[warehouseId]/map?mode=edit` |
| Opens as | page with a side panel |
| Who | Owner, Manager of the warehouse |
| Missing APIs | API-6-2 |

**Layout, top to bottom**

1. Header panel: "Zones and shelves", "Tap a free place on the floor to put a rack there.", "Add a zone", "Save changes"
2. Left panel: the floor as a grid; each rack is a dark block with code and shelf lines, zone names above; free places are dashed; the new rack is drawn in primary
3. Right panel "New rack": rack code, zone, number of shelves as a slider with the codes that will be made, Remove

**Phone:** The floor scrolls in both directions; the panel opens as a drawer from below the grid.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /warehouses/{id}/map` | `zones.id`, `zones.name`, `zones.racks.code`, `zones.racks.gridX`, `zones.racks.gridY`, `zones.racks.shelves.code`, `zones.racks.shelves.pieces`, `specialLocations.code` | floor |
| `POST /warehouses/{id}/zones` | `name`, `id` | new zone |
| `POST /zones/{id}/racks` | `code`, `gridX`, `gridY`, `id` | new rack |
| `POST /racks/{id}/shelves` | `count` | shelves of a new or existing rack |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-6-2 Delete an empty shelf: delete an empty shelf

**States**

- Loading: Blocks as skeletons in the grid
- Empty: Only RCV and Q-01: the first free place is marked
- Error: 409 under the code; a part that was saved stays, the rest can be sent again
- No permission: Staff: the page shows the map without editing

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-08 Drawer, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Trash2`, `Grid3x3`

**Added by plan**

- "Add shelves" on an existing rack (same call)
