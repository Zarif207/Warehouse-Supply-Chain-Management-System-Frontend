# Module 12. Stock, batches and reorder

Screens in this change: 12.4, 12.5, 12.6. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 12.4 Batches and expiry

| | |
|---|---|
| Chosen option | 4. Money at risk |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/20-batches/sheet.png) `design-reference/draft/02-warehouse-manager/20-batches/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/batches` (existing) |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-12-2 |

**Layout, top to bottom**

1. Header panel: "Batches and expiry"
2. Three cards: "Lost already" with the value of expired batches, "At risk" within the warning days, "Safe"
3. Left panel "Most money at risk": batches by value with pieces and days left
4. Right panel for the chosen batch: name, pill, free pieces, shelf, supplier, and "What you can do": offer it to shops, move it, stop selling it

**Phone:** Cards in a sideways row; the chosen batch opens as a drawer.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /warehouses` | `id`, `name` | warehouse filter |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-12-2 List batches by expiry: cards and list

**States**

- Loading: Three number skeletons and six rows
- Empty: "No batches. Products without an expiry date are not listed here."
- Error: ErrorState in the list
- No permission: Staff: AccessDenied

**Patterns:** UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-14 List beside detail, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `ShoppingCart`, `ArrowLeftRight`, `Ban`, `CalendarClock`

**Added by plan**

- Search and the chips Expired, Soon, Safe, Blocked (from option 1), because the PRD starts a recall with a search

## 12.5 Batch detail and recall

| | |
|---|---|
| Chosen option | 1. Where it is now and 4. The moment before |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/21-batch-recall/sheet.png) `design-reference/draft/02-warehouse-manager/21-batch-recall/sheet.png` |
| Owner's instruction | Option 1 is the page. Option 4 is the dialog that opens on it before a batch is blocked. |
| Route | `/workspace/[companySlug]/batches/[batchId]` (existing) |
| Opens as | page with a dialog |
| Who | Owner, Manager |
| Missing APIs | API-12-3, API-12-4 |

**Layout, top to bottom**

1. Page (option 1): header with batch number, pill Good or Blocked, "Print the list", "Block this batch" or "Allow it again"
2. When blocked: a red line with who, when and why
3. Panel: product, receipt, expiry; one bar in three parts: on the shelf, with shops, back at the supplier
4. Panel "Shops that got it": shop, order, pieces, phone as a call link, "Email sent"
5. Side panel History
6. Dialog (option 4): "Block batch MJ-2412?", reason cards Quality problem, Wrong label or date, Something else; "What happened?"; two lines with what will happen; Cancel, "Block 70 pieces"
7. After blocking: the recall email to check and send, and the orders that are now short

**Phone:** Bar, then shops as cards with a call button; Block in the bottom bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /stock-movements` | `search`, `movementType`, `quantityDelta`, `referenceNumber`, `createdBy.name`, `createdAt` | History |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-12-3 One batch: where it is and who got it: page
- API-12-4 Block, unblock and recall a batch: block, allow again, recall email

**States**

- Loading: Number first, bar and shops as skeletons
- Empty: "All pieces are still here. No shop got this batch."
- Error: 409: someone already blocked it; the page is read again
- No permission: Staff: AccessDenied

**Patterns:** UI-03 Table in a card, UI-06 Buttons, UI-10 Short question, UI-11 Steps and result page, UI-17 Choice cards and toggles, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Ban`, `RotateCcw`, `Phone`, `Mail`, `Printer`

**Added by plan**

- The page around the dialog (option 1, chosen by the owner)
- Recall email page after blocking (PRD, 3. Batch, expiry and recall)

**Left out of the drawing**

- "Mark as called"

## 12.6 Reorder planner

| | |
|---|---|
| Chosen option | 3. Days left as bars |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/23-reorder-planner/sheet.png) `design-reference/draft/02-warehouse-manager/23-reorder-planner/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/reorder-planner` (existing) |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-12-5 |

**Layout, top to bottom**

1. Header panel: "Reorder planner", one line, "Make 2 purchase orders"
2. Panel with a scale from today to 40 days
3. One row per product: name, sales a day, a bar for the days left, a mark where a new delivery would arrive, and the amount to order or "Enough"; bars that end too early are in primary
4. Rows with an amount have a checkbox and the amount can be changed in cartons
5. Legend below

**Phone:** Each product is a card: days left as a number, a short bar, the amount below.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /purchase-orders` | `supplierId`, `warehouseId`, `lines.productId`, `lines.quantityOrdered`, `lines.unitBuyingPrice`, `id`, `poNumber` | one draft per supplier |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-12-5 What to order now: all rows

**States**

- Loading: Scale stays, eight bar skeletons
- Empty: "Nothing to order. Everything lasts long enough."
- Error: ErrorState; when one of two drafts fails, the page says which one was made
- No permission: Staff: AccessDenied

**Patterns:** UI-06 Buttons, UI-09 Pick from a list with a quantity, UI-11 Steps and result page, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-27 Motion

**Icons (lucide-react):** `ShoppingCart`, `Info`

**Added by plan**

- Result page with links to the drafts that were made
