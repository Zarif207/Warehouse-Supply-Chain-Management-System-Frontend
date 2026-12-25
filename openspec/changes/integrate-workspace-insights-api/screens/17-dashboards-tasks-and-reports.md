# Module 17. Dashboards, tasks and reports

Screens in this change: 17.1, 17.2, 17.3, 17.4, 17.5, 17.6, 17.7, 17.8. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 17.1 Owner dashboard

| | |
|---|---|
| Chosen option | 1. Totals, chart, waiting |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/15-owner-dashboard/sheet.png) `design-reference/draft/02-warehouse-manager/15-owner-dashboard/sheet.png` |
| Owner's instruction | Dark banner from option 3 on top (stock value and warehouse drawing). The data below follows option 1. |
| Route | `/workspace/[companySlug]/dashboard` (existing), owner |
| Opens as | page |
| Who | Owner |
| Missing APIs | None |

**Layout, top to bottom**

1. Dark banner with dots and the warehouse drawing (from option 3): "City Traders holds stock worth BDT 5,775,375"; below it shops owe you, you owe suppliers, sales in 30 days
2. Panel "Pieces in and out, last 7 days" with bars for received and shipped
3. Panel "Waiting for you": orders to approve with supplier, amount and Review; late deliveries
4. Panel "Warehouses": value and shelves in use
5. Panel "Low stock": product, warehouse, pieces left

**Phone:** Banner with the value, the three amounts as rows; then waiting, chart, low stock, warehouses.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /dashboard` | `dataAsOf`, `stockValue`, `shopDue`, `supplierDue`, `salesLast30Days`, `counts.purchaseOrdersWaitingForApproval`, `counts.lateArrivals`, `counts.lowStock`, `counts.batchesExpiringSoon`, `counts.batchesExpired`, `counts.countsToApprove`, `stockFlow.date`, `stockFlow.piecesReceived`, `stockFlow.piecesShipped`, `warehouses.name`, `warehouses.code`, `warehouses.stockValue`, `warehouses.shelvesUsed`, `warehouses.shelvesTotal` | most of the page; read again every 15 seconds while it is open |
| `GET /purchase-orders` | `status`, `id`, `poNumber`, `supplier.name`, `warehouse.name`, `totalAmount`, `piecesOrdered` | two orders that wait |
| `GET /inventory` | `attention`, `product.name`, `warehouse.name`, `available`, `isLow`, `sortBy` | low stock |
| `GET /shops` | `dues`, `total` | "10 shops are overdue" |

**States**

- Loading: Banner frame and labels, numbers as skeletons
- Empty: A new company sees 3.3; nothing waits: "Nothing waits for you"
- Error: Each panel fails alone
- No permission: Managers get 17.2 and staff 17.3 at the same address

**Patterns:** UI-03 Table in a card, UI-04 Number card, UI-06 Buttons, UI-18 Person or company, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `ArrowDownLeft`, `ArrowUpRight`, `TriangleAlert`

**Added by plan**

- Lines for expiring batches, expired batches and counts to approve in "Waiting for you" (PRD, 12. Dashboard and alerts)

**Left out of the drawing**

- The four number cards of option 1: the banner already shows the same four numbers
- A warehouse filter for the whole page: `GET /dashboard` has none; the owner sees each warehouse in its panel

## 17.2 Manager dashboard

| | |
|---|---|
| Chosen option | Same structure as 17.1 |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/16-manager-dashboard/sheet.png) `design-reference/draft/02-warehouse-manager/16-manager-dashboard/sheet.png` |
| Owner's instruction | Follow the owner dashboard (17.1): the banner on top and the same sections, filled with the data of the manager and their own warehouse |
| Route | `/workspace/[companySlug]/dashboard` (existing), manager |
| Opens as | page |
| Who | Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. The same banner: "Dhaka holds stock worth …"; below it shops owe you and sales in 30 days
2. Panel "Pieces in and out, last 7 days"
3. Panel "Waiting for you": sales orders to confirm with shop, pieces, amount and "Check and confirm"; late deliveries; counts to approve
4. Panel "Warehouses" with only their own
5. Panel "Low stock"

**Phone:** As 17.1.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /dashboard` | `stockValue`, `shopDue`, `supplierDue`, `salesLast30Days`, `counts.salesOrdersPending`, `counts.outForDelivery`, `counts.lateArrivals`, `counts.lowStock`, `counts.countsToApprove`, `counts.batchesExpiringSoon`, `stockFlow`, `warehouses` | the server limits it to their warehouses; `supplierDue` is null and is left out |
| `GET /sales-orders` | `status`, `id`, `soNumber`, `shop.name`, `area`, `pieces`, `totalAmount`, `enteredBy.name` | orders to confirm |
| `GET /inventory` | `attention`, `product.name`, `available`, `isLow` | low stock |

**States**

- Loading: As 17.1
- Empty: "All done. 0 orders to confirm."
- Error: Each panel fails alone
- No permission: Everybody has a dashboard

**Patterns:** UI-03 Table in a card, UI-04 Number card, UI-06 Buttons, UI-18 Person or company, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `ArrowDownLeft`, `ArrowUpRight`, `TriangleAlert`

**Added by plan**

- The orders to confirm from option 1 of the same sheet take the place of the approvals

## 17.3 Staff home

| | |
|---|---|
| Chosen option | 1. Do this next |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/01-staff-home/sheet.png) `design-reference/draft/03-warehouse-staff/01-staff-home/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/01-staff-home/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/01-staff-home/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/dashboard` (existing), staff |
| Opens as | page |
| Who | Staff |
| Missing APIs | API-17-1 |

**Layout, top to bottom**

1. "Good morning, Jamal", day and warehouse
2. Dark card "Do this next": pack, "Receive 100 mango juice", supplier, order, when; "Start counting"
3. Four counts: goods to receive, orders to pick, my deliveries, my sales orders
4. "After that": the next three tasks as rows

**Phone:** As drawn: dark card, counts two by two, list; navigation at the bottom.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /dashboard` | `counts.goodsToReceive`, `counts.ordersToPick`, `counts.myDeliveries`, `counts.myOpenSalesOrders`, `openOrders.soNumber`, `openOrders.status` | counts |
| `GET /tasks` | `receiving.supplier.name`, `receiving.purchaseOrder.poNumber`, `receiving.lateDays`, `receiving.promisedDeliveryDate`, `picking.soNumber`, `picking.shop.name`, `picking.status`, `picking.requestedDeliveryDate`, `deliveries.shop.name`, `deliveries.status` | what is next |
| `GET /me` | `user.name`, `memberships.warehouses.name`, `memberships.permissions.isSalesRep` | greeting; "New order" for people who take orders |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-17-1 Money that staff still have to hand in: "You carry BDT 1,000"

**States**

- Loading: Card frame and labels, numbers as skeletons
- Empty: "Nothing to do right now. Good work."
- Error: ErrorState with Try again
- No permission: Everybody has a home

**Patterns:** UI-04 Number card, UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Inbox`, `ListChecks`, `Truck`, `ShoppingCart`, `ChevronRight`

**Added by plan**

- Order of the tasks: late first, then today’s arrivals, then deliveries on the road, then orders by wanted day

**Left out of the drawing**

- "Not here yet": nothing can be saved for it

## 17.4 My tasks

| | |
|---|---|
| Chosen option | 2. Three columns |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/02-my-tasks/sheet.png) `design-reference/draft/03-warehouse-staff/02-my-tasks/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/02-my-tasks/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/02-my-tasks/sheet-mobile.png` |
| Owner's instruction | Cards can be dragged and dropped with a smooth motion, only inside their own column. |
| Route | `/workspace/[companySlug]/my-tasks` (existing) |
| Opens as | page |
| Who | Everyone in the company |
| Missing APIs | API-16-3 |

**Layout, top to bottom**

1. Header panel: "My tasks" with the number
2. Three columns: Receive, Pick, Deliver, each with its count; a fourth, Count, when there are counts
3. Card: pill (Today, 2 days late, On the road), name, order, pieces or amount, progress bar for picking, button Count, Continue or Deliver
4. A card can be dragged up and down inside its own column with a smooth motion; it never goes to another column

**Phone:** The columns become a switch with counts, as drawn; cards can be moved with a long press.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /tasks` | `receiving.purchaseOrder.poNumber`, `receiving.supplier.name`, `receiving.lateDays`, `receiving.promisedDeliveryDate`, `receiving.lineCount`, `picking.id`, `picking.soNumber`, `picking.shop.name`, `picking.pieces`, `picking.requestedDeliveryDate`, `deliveries.id`, `deliveries.shop.name`, `deliveries.shop.area`, `deliveries.totalAmount`, `deliveries.status`, `counts` | all columns in one call |
| `GET /pick-lists` | `salesOrder.id`, `quantity`, `pickedQuantity` | "9 of 17" |
| `GET /receiving` | `purchaseOrder.id`, `lines.quantityOutstanding` | pieces per delivery |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-16-3 Stock counts: the column Count

**States**

- Loading: Column titles stay, three card skeletons in each
- Empty: "All done."; an empty column says "Nothing here"
- Error: ErrorState in place of the columns
- No permission: Everybody has tasks; staff see only their own deliveries

**Patterns:** UI-05 Status pill, UI-06 Buttons, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-25 Board, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `GripVertical`, `Truck`, `ListChecks`, `PackageOpen`, `ClipboardCheck`

**Added by plan**

- The order in a column is kept on this device; late cards that are new come on top
- Moving with the keyboard: the handle takes focus, Up and Down move the card

## 17.5 Alerts

| | |
|---|---|
| Chosen option | 2. Now, this week, later |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/24-alerts/sheet.png) `design-reference/draft/02-warehouse-manager/24-alerts/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/alerts` (existing) |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-17-2 |

**Layout, top to bottom**

1. Header panel: "Alerts"
2. Panel "Now": cards in a row for what loses money: finished products, expired batches, late deliveries; each with one button
3. Panel "This week": shops that pay late
4. Panel "Later": batches that expire soon
5. Similar alerts are one card with "and 5 more" or "See all"

**Phone:** Groups under each other, one card per row.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /dashboard` | `counts.lateArrivals`, `counts.lowStock`, `counts.batchesExpiringSoon`, `counts.batchesExpired`, `counts.purchaseOrdersWaitingForApproval`, `counts.countsToApprove` | numbers per group |
| `GET /inventory` | `attention`, `product.name`, `warehouse.name`, `available`, `isLow`, `isExpiringSoon`, `nextExpiryDate` | low and expiring |
| `GET /receiving` | `supplier.name`, `purchaseOrder.poNumber`, `lateDays` | late deliveries |
| `GET /shops` | `dues`, `name`, `due`, `oldestUnpaidDays` | late shops |
| `GET /purchase-orders` | `status`, `poNumber`, `supplier.name`, `totalAmount` | approvals |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-17-2 Alerts: one list with the right order, transfer differences

**States**

- Loading: Group titles stay, card skeletons
- Empty: "Nothing needs you. Good."
- Error: Each group fails alone
- No permission: Staff: AccessDenied with a way to My tasks

**Patterns:** UI-01 Page header panel, UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `TriangleAlert`, `CalendarClock`, `Truck`, `Store`, `ShoppingCart`, `Phone`

**Left out of the drawing**

- "Remind": the button is "Open the shop", because nothing can send a reminder

## 17.6 Reports

| | |
|---|---|
| Chosen option | 1. One page of charts |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/25-reports/sheet.png) `design-reference/draft/02-warehouse-manager/25-reports/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/reports` (existing) |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-17-3 |

**Layout, top to bottom**

1. Header panel: "Reports" and the period
2. Large panel "Sales in 30 days": total, number of orders, best day, line over the days
3. Panel "Best shops" as a list with bars
4. Panel "Best products": pieces and sales
5. Panel "Pieces in and out"
6. Panel "Lost goods": pieces and value by reason

**Phone:** One panel under the other; lists before charts.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /dashboard` | `salesLast30Days`, `stockFlow.date`, `stockFlow.piecesReceived`, `stockFlow.piecesShipped`, `dataAsOf` | total and pieces of 7 days |
| `GET /warehouses` | `id`, `name` | filter |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-17-3 Reports: sales by day, best shops and products, losses, period

**States**

- Loading: Titles stay, charts as skeletons
- Empty: "Your first report is ready after the first delivery."
- Error: Each panel fails alone
- No permission: Staff: AccessDenied

**Patterns:** UI-01 Page header panel, UI-03 Table in a card, UI-06 Buttons, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `CalendarDays`

**Added by plan**

- "Lost goods" (PRD: losses from damaged goods, loss report)

**Left out of the drawing**

- "Download"

## 17.7 Activity history

| | |
|---|---|
| Chosen option | 1. Sentences |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/26-activity/sheet.png) `design-reference/draft/02-warehouse-manager/26-activity/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/activity` (existing) |
| Opens as | page |
| Who | Owner; Manager for their own warehouses |
| Missing APIs | API-17-4 |

**Layout, top to bottom**

1. Header panel: "Activity"
2. Panel with days as headings; each line is a sentence: avatar, "Sadia sent 10 broken bottles back to Fresh Foods", place and reason below, time right; the object is a link
3. Side panel: search, People and What (Buying, Selling, Stock, Money, People and access) as checkboxes, dates
4. "Show older"

**Phone:** Filters open in a drawer; the time stands under the sentence.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /members` | `id`, `name` | people in the filter |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-17-4 Who changed what: the lines

**States**

- Loading: Eight line skeletons with a round block
- Empty: "Nothing happened in these dates."
- Error: Loaded lines stay
- No permission: Staff: AccessDenied

**Patterns:** UI-02 Toolbar strip, UI-06 Buttons, UI-08 Drawer, UI-18 Person or company, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Search`, `SlidersHorizontal`

## 17.8 AI assistant

| | |
|---|---|
| Chosen option | 3. Beside the work |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/27-ai-assistant/sheet.png) `design-reference/draft/02-warehouse-manager/27-ai-assistant/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | every page for owner and manager; /workspace/[companySlug]/ai-assistant opens the same drawer on the dashboard |
| Opens as | drawer |
| Who | Owner, Manager |
| Missing APIs | API-17-5 |

**Layout, top to bottom**

1. Header: "Assistant", "Looking at Inventory, Dhaka"
2. Question as a dark bubble at the right, the answer as plain text at the left
3. Under an answer: a card with a product and amount and "Make the order", and the source: "From stock and sales of the last 30 days", time of the data, link to the page
4. Ready questions as rows
5. Field "Ask about this page", send button, "7 typed questions left today"

**Phone:** Full width, the field above the keyboard.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `CustomSuspense`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `user.name`, `memberships.warehouses` | who asks, where |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-17-5 AI assistant: questions and answers

**States**

- Loading: "Looking at your stock…"
- Empty: The ready questions for this page
- Error: "I could not find that" with a link to the page; without the AI service the ready questions still work
- No permission: Staff have no button; a question about another warehouse is answered with "You cannot see this"

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-09 Pick from a list with a quantity, UI-15 Facts, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Sparkles`, `Send`, `ArrowRight`, `Info`

**Added by plan**

- Number of typed questions left, time of the data and link (PRD, 11. AI assistant)
