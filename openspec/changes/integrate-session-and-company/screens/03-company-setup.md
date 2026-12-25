# Module 3. Company setup

Screens in this change: 3.1, 3.2, 3.3, 3.4. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 3.1 Create company

| | |
|---|---|
| Chosen option | 3. The trial on a dark panel |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/06-create-company/sheet.png) `design-reference/draft/01-company/06-create-company/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/register-company,` step for signed-in people without a company |
| Opens as | page |
| Who | Signed-in person without a company, or "Start your own company" |
| Missing APIs | None |

**Layout, top to bottom**

1. Left half dark with dots: "30 days to try everything" and four lines with icons
2. Right half white: "Step 1 of 4", "Name your company"
3. Company name; Address, City and Phone are optional
4. Button "Create company and start trial"

**Phone:** The dark half becomes one line above the form: "30 days free".

**Shared components:** `BaseButton`, `SmoothResizeWrapper`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /companies` | `name`, `address`, `city`, `phone`, `company.slug`, `subscription.trialEndsAt` | creates the company and starts the trial |
| `GET /me` | `memberships`, `activeCompanyId` | read again after creation |

**States**

- Loading: The button stays locked, so only one company is made
- Empty: Cursor in the name
- Error: 409 or 422 under the name; 503: "Nothing was saved, try again"
- No permission: Without a session the person goes to 2.3

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `Warehouse`, `ClipboardCheck`, `Truck`, `ReceiptText`

## 3.2 Set up the first warehouse

| | |
|---|---|
| Chosen option | 3. Pick a size |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/07-first-warehouse/sheet.png) `design-reference/draft/01-company/07-first-warehouse/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/onboarding` (existing), step 2 |
| Opens as | page |
| Who | Owner |
| Missing APIs | None |

**Layout, top to bottom**

1. Top bar with logo, the steps Company, Warehouse, Team, Opening stock, and Log out
2. White panel: "How big is your warehouse?" and one line
3. Four cards with a rack drawing and a radio: Shop store (1 rack, 3 shelves), Small (2 racks, 8 shelves), Medium (12 racks, 48 shelves), I will do it myself
4. White panel "Where is it?": name, short code, city, address
5. Action bar: "Next: invite your team", "Skip for now", "Create warehouse"

**Phone:** Size cards two by two; the steps become "Step 2 of 4"; the action stays at the bottom.

**Shared components:** `BaseButton`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /warehouses` | `name`, `code`, `city`, `address`, `id` | the warehouse with RCV and Q-01 |
| `POST /warehouses/{id}/zones` | `name`, `id` | zones of the chosen size |
| `POST /zones/{id}/racks` | `code`, `gridX`, `gridY`, `id` | one call per rack |
| `POST /racks/{id}/shelves` | `count`, `code` | one call per rack; the server makes the shelf codes |

**States**

- Loading: The button says "Making 8 shelves"; a list ticks off each finished rack
- Empty: City comes from the company, Small is chosen
- Error: 409 under Short code; if a rack fails, the finished part stays and "Finish the rest" goes on from there
- No permission: Managers and staff go to their dashboard

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Check`, `MapPin`

## 3.3 Trial started and setup checklist

| | |
|---|---|
| Chosen option | 1. Five-step checklist |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/08-trial-started/sheet.png) `design-reference/draft/01-company/08-trial-started/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/dashboard` while the setup is not finished |
| Opens as | page |
| Who | Owner |
| Missing APIs | API-5-2 |

**Layout, top to bottom**

1. White panel: "Welcome to StockFlow, Shakil" and "City Traders is ready. Your free trial runs until 10 January 2027."
2. Panel "Get ready for your first order" with "1 of 5 done" and a bar
3. Five rows: warehouse, team, supplier, products, shop; done rows are ticked, the next row has the primary button, the others a white one
4. Side panel "Your first day" with the worker drawing and one line, and a link "Enter opening stock"

**Phone:** One column; the button of a row goes under its text.

**Shared components:** `BaseButton`, `CustomSuspense`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `user.name`, `memberships.company.name` | greeting |
| `GET /warehouses` | `total`, `shelvesTotal` | step 1 |
| `GET /members` | `total` | step 2: more than one |
| `GET /suppliers` | `total` | step 3 |
| `GET /products` | `total` | step 4 |
| `GET /shops` | `total` | step 5 |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-2 Read the subscription: "Your free trial runs until…"

**States**

- Loading: All five rows are skeletons until every count is there, so no tick jumps
- Empty: This page is the empty state of 17.1
- Error: A failed count leaves its row without a tick; the others work
- No permission: Managers and staff get their own start page

**Patterns:** UI-01 Page header panel, UI-06 Buttons, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Check`, `ArrowRight`

**Added by plan**

- Link "Enter opening stock" to 3.4 (from option 2 of the same sheet)

## 3.4 Opening stock and dues

| | |
|---|---|
| Chosen option | 4. Three lists, three totals |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/17-opening-balances/sheet.png) `design-reference/draft/01-company/17-opening-balances/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/opening-balances` (existing) |
| Opens as | page; "Add" opens a drawer |
| Who | Owner, Manager |
| Missing APIs | API-3-1 |

**Layout, top to bottom**

1. White panel: "Your business on the first day", one line, "Save and finish"
2. Three panels side by side with a total each: "On your shelves", "Shops owe you", "You owe suppliers"
3. Rows with drawing or avatar, name, place, amount; a row opens the drawer again
4. "Add" under each list opens a drawer: product, shelf, pieces, cost, batch and expiry; or shop and amount; or supplier and amount

**Phone:** The three lists become a switch (Stock, Shops, Suppliers) with the total on top; the action is in the bottom bar.

**Shared components:** `Drawer`, `BaseButton`, `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /products` | `id`, `name`, `sku`, `cartonSize`, `buyingPrice`, `tracksBatch` | product picker |
| `GET /shops` | `id`, `name`, `area` | shop picker |
| `GET /suppliers` | `id`, `name` | supplier picker |
| `GET /warehouses/{id}/map` | `zones.racks.shelves.code` | shelf picker |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-3-1 Opening stock and opening dues: reading and saving all three lists

**States**

- Loading: Three skeleton lists, totals too
- Empty: "Add your products first" with a link to 7.2; an empty list says what belongs in it
- Error: The rows that are wrong are marked; nothing is lost
- No permission: Staff: AccessDenied. Once normal work has started the page is read-only and points to 16.2

**Patterns:** UI-01 Page header panel, UI-06 Buttons, UI-08 Drawer, UI-09 Pick from a list with a quantity, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Pencil`, `Trash2`

**Added by plan**

- The drawer behind "Add" (fields from option 1 of the same sheet)
