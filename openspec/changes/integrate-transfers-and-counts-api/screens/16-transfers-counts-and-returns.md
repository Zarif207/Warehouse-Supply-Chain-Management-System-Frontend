# Module 16. Transfers, counts and returns

Screens in this change: 16.1, 16.2. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 16.1 Transfers between warehouses

| | |
|---|---|
| Chosen option | 4. A good idea first |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/22-transfers/sheet.png) `design-reference/draft/02-warehouse-manager/22-transfers/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/transfers` (existing) |
| Opens as | page; new and receive as multi-page modals; detail as a drawer |
| Who | Owner, Manager; Staff receive |
| Missing APIs | API-16-1, API-16-2 |

**Layout, top to bottom**

1. Header panel: "Transfers", "New transfer"
2. Card "A better place for these goods": pack, "Move 222 milk powder to Dhaka", why, "Make this transfer", "Not now"; at the right how fast it sells in both places
3. Two panels: "On the way" with a drawn route, pieces and products; "Before" with the last five and "See all"
4. "See all" opens the table (option 1) with tabs All, Not sent, On the way, Arrived, With a difference

**Phone:** Suggestion, on the way, list as cards; receiving is full screen.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /warehouses` | `id`, `name`, `code` | from and to |
| `GET /inventory` | `warehouseId`, `product.name`, `available`, `search` | what can be sent |
| `GET /inventory/products/{productId}` | `warehouses.locations.batch.batchNumber`, `warehouses.locations.batch.expiryDate`, `warehouses.locations.onHand` | batches |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-16-1 Transfers between warehouses: list, new, send, receive, cancel
- API-16-2 Suggested transfers: the suggestion

**States**

- Loading: One wide and two panel skeletons
- Empty: One warehouse: "Transfers need two warehouses"; none yet: "Nothing was moved yet"
- Error: Suggestion and list fail apart; without a suggestion the card is left out
- No permission: Staff come from My tasks and see only receiving

**Patterns:** UI-03 Table in a card, UI-04 Number card, UI-06 Buttons, UI-08 Drawer, UI-09 Pick from a list with a quantity, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Truck`, `ArrowRight`, `Clock`

**Added by plan**

- New transfer (from, to, products and batches, check), receiving with good, damaged and missing, the detail with Send and Cancel
- "See all" (option 1)

## 16.2 Stock counts and adjustments

| | |
|---|---|
| Chosen option | 2. Shelf by shelf |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/18-stock-counts/sheet.png) `design-reference/draft/03-warehouse-staff/18-stock-counts/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/18-stock-counts/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/18-stock-counts/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/stock-adjustments` (existing) |
| Opens as | page; the count is full screen on a phone |
| Who | Staff count; Owner and Manager start and decide |
| Missing APIs | API-16-3 |

**Layout, top to bottom**

1. List: header panel "Stock counts", "Start a count" (manager), table with count, place, person, state
2. Count: header with the place and number; left the rack with the shelf to count now, done shelves ticked; right "Shelf 4 of 4" with one row per product and batch and a quantity box
3. Bar: how many lines are counted, Save for later, "Send to Sadia"
4. Review (manager): expected, counted, difference; for a difference the reason Broken, Lost, Found, Expired, Entry mistake; Approve or Count again

**Phone:** As drawn: rack, rows, "Send to Sadia"; without the expected number.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /warehouses/{id}/map` | `zones.racks.code`, `zones.racks.shelves.id`, `zones.racks.shelves.code`, `zones.racks.shelves.lastCountedAt` | what to count |
| `GET /members` | `id`, `name`, `warehouses` | who counts, owner and manager only |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-16-3 Stock counts: everything else

**States**

- Loading: Shelves first, lines after
- Empty: "No counts yet." with Start a count
- Error: Numbers stay on the phone; 409: goods moved, the shelf must be counted again
- No permission: Suppliers have no access; staff see no review

**Patterns:** UI-03 Table in a card, UI-06 Buttons, UI-09 Pick from a list with a quantity, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Plus`, `ClipboardCheck`, `Check`, `ScanBarcode`, `RotateCcw`

**Added by plan**

- List, Start a count and the review of the manager (PRD, 7. Stock counts)

**Left out of the drawing**

- "should be 228", the pieces on the other shelves and "2 are missing" while counting: the PRD says that staff do not see the system’s figure
- The reason chosen by the counter: the manager chooses it when approving
