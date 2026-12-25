# Module 19. StockFlow admin

Screens in this change: 19.1, 19.2, 19.3, 19.4, 19.5, 19.8. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 19.1 Platform dashboard

| | |
|---|---|
| Chosen option | 4. The street |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/01-platform-dashboard/sheet.png) `design-reference/draft/06-platform-admin/01-platform-dashboard/sheet.png` |
| Owner's instruction | White background instead of the coloured one. Keep the house drawings: one card per company with its house. Above the cards, an overview with totals and a chart, so the page works as a dashboard to monitor companies. |
| Route | `/platform/dashboard` (existing) |
| Opens as | page |
| Who | Platform Admin |
| Missing APIs | API-19-4 |

**Layout, top to bottom**

1. White page
2. Panel on top: "All companies today", four totals: companies, on trial, Starter, Business, with suspended as a note (option 1)
3. Panel "Companies on StockFlow": line of all companies since the first one, "New in December 2" (option 3); beside it plans in use and open reports
4. Below: one white card per company with its house drawing; the roof shows the state, doors are warehouses in use, a dark house is closed; name, plan and days left, pill

**Phone:** Totals two by two, the line, houses one per row at half height.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /platform/dashboard` | `companies.total`, `companies.active`, `companies.suspended`, `plansInUse.starter`, `plansInUse.business`, `plansInUse.trial` | totals |
| `GET /platform/companies` | `id`, `name`, `status`, `subscriptionStatus`, `plan.name`, `trialEndsAt`, `warehousesUsed`, `createdAt`, `page`, `limit`, `total` | houses and the line |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-19-4 Problem reports of all companies: number of open reports

**States**

- Loading: Labels stay; numbers, line and houses as skeletons
- Empty: "No company yet. The first one appears after its owner signs up."
- Error: Each panel fails alone
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Building2`, `ChevronRight`

**Added by plan**

- Totals and chart above the houses (owner, 2026-12-25)

**Left out of the drawing**

- The coloured street ground: the page is white and each house stands on its own card

## 19.2 Companies

| | |
|---|---|
| Chosen option | 4. Room in the plan |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/02-companies/sheet.png) `design-reference/draft/06-platform-admin/02-companies/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/platform/companies` (existing) |
| Opens as | page |
| Who | Platform Admin |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "Companies"
2. Strip: chips All, Active, Suspended; plan filter; search; legend: warehouse in use, person, still free
3. Cards in two columns: letters, name, plan, pill; warehouses and people as small marks, used ones filled and free ones hollow, with "2 of 5" and "11 of 30" as text

**Phone:** One card per row, marks wrap.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /platform/companies` | `id`, `name`, `slug`, `owner.name`, `owner.email`, `status`, `subscriptionStatus`, `plan.code`, `plan.name`, `trialEndsAt`, `warehousesUsed`, `warehousesLimit`, `usersUsed`, `usersLimit`, `createdAt`, `search`, `sortBy`, `page` | cards; `status` SUSPENDED wins over the state of the subscription |

**States**

- Loading: Six card skeletons
- Empty: "No company with this name."
- Error: ErrorState in the list
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-01 Page header panel, UI-02 Toolbar strip, UI-05 Status pill, UI-06 Buttons, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Warehouse`, `UserRound`, `Search`

## 19.3 Company detail: suspend or reactivate

| | |
|---|---|
| Chosen option | 2. Careful window |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/03-suspend-company/sheet.png) `design-reference/draft/06-platform-admin/03-suspend-company/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/platform/companies?company=<id>` |
| Opens as | drawer with the facts, dialog for the decision |
| Who | Platform Admin |
| Missing APIs | API-19-1 |

**Layout, top to bottom**

1. Drawer: name, pill, owner, joined, plan, warehouses, people; button Suspend or "Open again"
2. Dialog: the house with closed doors, "Suspend Jamuna Supply House?", "1 person will not be able to work until you open it again. Nothing is deleted."
3. "Why?" as a text field
4. "Type JAMUNA to go on"
5. "Keep it open" and "Suspend"

**Phone:** Drawer and dialog at full width.

**Shared components:** `Drawer`, `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /platform/companies` | `id`, `name`, `owner.name`, `owner.email`, `status`, `subscriptionStatus`, `plan.name`, `warehousesUsed`, `warehousesLimit`, `usersUsed`, `usersLimit`, `createdAt`, `search` | facts from the row; the list finds a company that is opened by a link |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-19-1 Suspend and reactivate a company: suspend and open again

**States**

- Loading: Facts from the row at once
- Empty: Not used
- Error: "The company stayed as it was." with Try again
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-10 Short question, UI-15 Facts, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Lock`, `LockOpen`, `Mail`

**Added by plan**

- A drawer in place of a page: there is no call for one company, and the row holds every fact

## 19.4 Plans

| | |
|---|---|
| Chosen option | 2. Side by side |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/04-plans/sheet.png) `design-reference/draft/06-platform-admin/04-plans/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/platform/plans` (existing) |
| Opens as | page |
| Who | Platform Admin |
| Missing APIs | API-5-3, API-19-2 |

**Layout, top to bottom**

1. Header panel: "Plans"
2. One panel with a column per plan: name, "Change" or the pill "You are changing this"
3. Rows with an explanation: price each month, warehouses, people, in use by (number and letters of the companies)
4. The values of the plan that is being changed become fields in place
5. Bar: "You are changing Business. Two companies have this plan.", Cancel, Save Business

**Phone:** One card per plan, the bar at the bottom.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /platform/dashboard` | `plansInUse.starter`, `plansInUse.business` | in use by |
| `GET /platform/companies` | `plan`, `name`, `total` | letters of the companies |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-3 List the plans and choose one: plans with price and limits
- API-19-2 Change a plan: Save

**States**

- Loading: Row titles stay, values as skeletons
- Empty: Not used, there are always two plans
- Error: The typed values stay, message in the bar
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-03 Table in a card, UI-06 Buttons, UI-07 Form field, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-27 Motion

**Icons (lucide-react):** `Pencil`

**Left out of the drawing**

- Row "New companies can choose it"

## 19.5 Subscriptions and trials

| | |
|---|---|
| Chosen option | 2. Time line |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/05-subscriptions/sheet.png) `design-reference/draft/06-platform-admin/05-subscriptions/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/platform/subscriptions` (new route) |
| Opens as | page |
| Who | Platform Admin |
| Missing APIs | API-19-3 |

**Layout, top to bottom**

1. Header panel: "Subscriptions and trials", legend: free trial, Starter, Business, cancelled or suspended
2. Panel with months on top and a line for today
3. One row per company: letters, name, state in words; a bar for the 30 days of trial and a bar for the plan after it; "No plan for 45 days" as a dashed bar

**Phone:** Rows as cards: name, state, "Trial until 10 January", a short bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /platform/companies` | `id`, `name`, `status`, `subscriptionStatus`, `plan.name`, `trialEndsAt`, `createdAt`, `sortBy`, `page`, `limit` | rows and trial bars |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-19-3 Dates of the current plan: start and end of the plan bar

**States**

- Loading: Months stay, eight bar skeletons
- Empty: "Nobody has a subscription yet."
- Error: ErrorState in the panel
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-05 Status pill, UI-06 Buttons, UI-18 Person or company, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `CalendarDays`

## 19.8 System health and trial length

| | |
|---|---|
| Chosen option | 2. One clear answer |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/08-health-and-settings/sheet.png) `design-reference/draft/06-platform-admin/08-health-and-settings/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/platform/system` (new route) |
| Opens as | page |
| Who | Platform Admin |
| Missing APIs | API-19-5 |

**Layout, top to bottom**

1. Green panel with a large mark: "StockFlow works", "The program and the database both answer. Checked at 6:30 PM."; red when one does not
2. White panel "Settings for all companies": typed questions for the assistant per company and day, with a number box
3. White panel "Checks": Program, Database, each with a pill
4. "Check again" and "Save"

**Phone:** The same in one column, Save at the bottom.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /health/live` | `status` | program |
| `GET /health/ready` | `status` | database |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-19-5 Daily limit for the assistant: the number and Save

**States**

- Loading: "Checking…" with a grey mark
- Empty: Not used
- Error: 503: "The database does not answer"; no answer at all: "StockFlow does not answer"; both with Check again
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-07 Form field, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Check`, `X`, `RotateCw`

**Added by plan**

- The daily number of assistant questions (PRD, 11. AI assistant: the Platform Admin can change it)

**Left out of the drawing**

- Length of the trial: fixed at 30 days in the PRD
