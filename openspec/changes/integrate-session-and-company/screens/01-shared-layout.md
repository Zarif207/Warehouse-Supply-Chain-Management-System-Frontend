# Module 1. Shared layout

Screens in this change: 1.1, 1.2, 1.3, 1.4. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 1.1 App shell

| | |
|---|---|
| Chosen option | 2. Dark rail and a section panel |
| Drawing | [sheet.png](../../../../design-reference/draft/_shell/00-app-shell/sheet.png) `design-reference/draft/_shell/00-app-shell/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | every page in the workspace, platform and portal groups (layout) |
| Opens as | page frame |
| Who | All signed-in roles; each sees only their own areas |
| Missing APIs | API-5-2, API-17-2 |

**Layout, top to bottom**

1. Dark rail at the left edge: StockFlow mark, then the areas Home, Buying, Selling, Stock, Company, Reports; the chosen area is a white tile; the avatar with a small menu (Log out) at the bottom
2. White section panel beside it: company name with a chevron on top (opens 2.6), the pages of the chosen area with counts for My tasks and Alerts, then the list "Warehouses"
3. At the bottom of the panel: card "Free trial, 22 days left" with a thin bar, link to 5.2 (owner only)
4. Top bar: warehouse select "All warehouses", help (opens 5.3), assistant (opens 17.8), bell with a dot (opens 17.5)
5. Content area: grey ground, panels centred, at most 1400px wide

**Phone:** The rail becomes the bottom navigation Home, Tasks, Scan, Stock, More. "More" is a full page with the remaining areas, the company menu and Log out. The top bar keeps title, help and bell.

**Shared components:** `ShowIf`, `BaseButton`, `CustomSuspense`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `user.name`, `user.imageUrl`, `user.isPlatformAdmin`, `memberships.company.name`, `memberships.company.slug`, `memberships.role`, `memberships.permissions`, `memberships.warehouses`, `activeCompanyId` | areas, company name, avatar |
| `GET /warehouses` | `id`, `name`, `code` | warehouse select and the list in the panel |
| `GET /tasks` | `receiving`, `picking`, `deliveries`, `counts` | count beside My tasks |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-2 Read the subscription: trial card
- API-17-2 Alerts: number at the bell

**States**

- Loading: Rail, panel and top bar are there at once; only names and counts are skeletons
- Empty: A person without a company goes to 3.1
- Error: If a count fails, it is left out; the menu keeps working
- No permission: Areas without any allowed page are not in the rail

**Patterns:** UI-06 Buttons, UI-13 Menu, UI-21 Empty, loading, error, not allowed, UI-26 Phone page for staff, UI-27 Motion, UI-28 App frame

**Icons (lucide-react):** `House`, `ShoppingCart`, `Store`, `Package`, `Building2`, `ChartColumn`, `ListChecks`, `Bell`, `CircleHelp`, `Sparkles`, `Warehouse`, `LogOut`

**Added by plan**

- Items for Staff follow the phone navigation of module 15: Home, Tasks, Scan, Stock, More

**Left out of the drawing**

- The search field "Search orders, products, shops" (no endpoint and not in the PRD)

## 1.2 Data table

| | |
|---|---|
| Chosen option | 1. Card table with chips |
| Drawing | [sheet.png](../../../../design-reference/draft/_shell/01-data-table/sheet.png) `design-reference/draft/_shell/01-data-table/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | shared component in `src/components/`, used by every list page |
| Opens as | part of a page |
| Who | As the page that uses it |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: title and main action at the right
2. Chips with counts for the statuses
3. List panel: search, filters and sort in one strip
4. Table rows of at least 64px: two-line first column, status pill, progress bar where goods arrive, right-aligned amount
5. Footer: "Showing 1 to 20 of 71" and page buttons

**Phone:** Each row becomes a card: name and pill on top, two facts, amount at the right. Chips scroll sideways, filters open in a drawer.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /purchase-orders` | `poNumber`, `supplier.name`, `warehouse.name`, `status`, `piecesOrdered`, `promisedDeliveryDate`, `lateDays`, `totalAmount`, `page`, `limit`, `total`, `totalPages` | the drawing uses purchase orders; each list page passes its own rows and columns |

**States**

- Loading: Header, chips and strip stay; eight skeleton rows
- Empty: Empty state of 1.4; with a filter on: "Nothing matches" and "Clear filters"
- Error: ErrorState in the list panel, header stays
- No permission: AccessDenied in place of the list panel

**Patterns:** UI-01 Page header panel, UI-02 Toolbar strip, UI-03 Table in a card, UI-05 Status pill, UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Search`, `ChevronLeft`, `ChevronRight`, `ArrowUpDown`, `Plus`

**Left out of the drawing**

- "Export" (not in the PRD)

## 1.3 Form

| | |
|---|---|
| Chosen option | 3. Dialog and 4. Side panel |
| Drawing | [sheet.png](../../../../design-reference/draft/_shell/02-form/sheet.png) `design-reference/draft/_shell/02-form/sheet.png` |
| Owner's instruction | A form opens over the page it came from, as a dialog or a side panel, never as a new page. |
| Route | shared parts in `src/components/`, used by every create and edit form |
| Opens as | dialog or drawer over the page it came from, never a new page |
| Who | As the form that uses it |
| Missing APIs | None |

**Layout, top to bottom**

1. Title and one muted line, close button at the right
2. Fields with the label above, at most two in a row, units inside the field
3. A switch with its own explanation for on and off choices
4. Footer: Cancel and the main action at equal width

**Phone:** The drawer covers the whole width; a short dialog keeps 16px at the sides. One field per row, footer above the keyboard.

**Shared components:** `Drawer`, `MultipageModal`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /products` | `name`, `sku`, `categoryId`, `barcode`, `buyingPrice`, `sellingPrice`, `cartonSize`, `reorderPoint`, `mainSupplierId`, `tracksBatch` | the drawing uses the product form; the real one is 7.2 |

**States**

- Loading: Selects show skeleton rows while their options load
- Empty: Fields empty, cursor in the first one
- Error: 422 and 409 stand under the field they belong to; everything else on top of the form; typed values stay
- No permission: The button that opens the form is not shown

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-08 Drawer, UI-10 Short question, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `X`, `ArrowLeft`

## 1.4 Empty, loading, error and not allowed

| | |
|---|---|
| Chosen option | 1. Centred and friendly |
| Drawing | [sheet.png](../../../../design-reference/draft/_shell/03-states/sheet.png) `design-reference/draft/_shell/03-states/sheet.png` |
| Owner's instruction | Use for empty, loading skeletons, error, not allowed and not found. |
| Route | shared states, used by every page |
| Opens as | part of a page |
| Who | All |
| Missing APIs | None |

**Layout, top to bottom**

1. Empty: drawing, one sentence, one line, the first action
2. Loading: blocks in the shape of the real rows
3. Error: icon, "Your data is safe", Try again, request number in small text
4. Not allowed: who can help, and a button to a page the person can use
5. Not found: the record does not exist, with the way back to the list

**Phone:** The same, with 16px at the sides and a full-width button.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `BaseButton`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /purchase-orders` | `success`, `statusCode`, `code`, `message`, `requestId` | every call uses the same envelope |

**States**

- Loading: Is this screen
- Empty: Is this screen
- Error: Is this screen
- No permission: Is this screen

**Patterns:** UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Inbox`, `CloudOff`, `Lock`, `SearchX`, `RotateCw`
