# Module 10. Purchase orders

Screens in this change: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 10.1 Purchase orders

| | |
|---|---|
| Chosen option | 2. Board |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/09-purchase-orders/sheet.png) `design-reference/draft/02-warehouse-manager/09-purchase-orders/sheet.png` |
| Owner's instruction | Board view is the main view. Keep a list view too, with a switch between them; the list follows option 1 (table with status tabs). |
| Route | `/workspace/[companySlug]/purchase-orders` (existing), `?view=board` or `list` |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-10-1 |

**Layout, top to bottom**

1. Header panel: "Purchase orders", switch Board and List, "New purchase order"
2. Board: four columns with counts: Waiting for approval, With supplier, On the way, Finished
3. Card: number and day (or "2 days late"), supplier with letters, amount and pieces, pill when partly received, declined or closed
4. List (option 1): tabs with counts, search and sort, table with order, supplier, status, arrives, received, amount, paging

**Phone:** The columns become a switch with counts; the list view shows cards.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /purchase-orders` | `id`, `poNumber`, `supplier.name`, `warehouse.name`, `status`, `promisedDeliveryDate`, `lateDays`, `piecesOrdered`, `totalAmount`, `warehouseId`, `supplierId`, `search`, `sortBy`, `sortOrder`, `page`, `total` | both views; columns: WAITING_FOR_APPROVAL; APPROVED; ACCEPTED and PARTLY_RECEIVED; RECEIVED, CLOSED, DECLINED and CANCELLED |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-10-1 Several statuses and received pieces on the order list: one call per column, "726 of 1,208"

**States**

- Loading: Column titles stay, three card skeletons in each; list: eight rows
- Empty: "No orders yet. Order your first goods."; an empty column says "Nothing here"
- Error: A column that fails shows its own Try again
- No permission: Staff: AccessDenied with a way to 11.1

**Patterns:** UI-02 Toolbar strip, UI-03 Table in a card, UI-05 Status pill, UI-06 Buttons, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-25 Board, UI-27 Motion

**Icons (lucide-react):** `Plus`, `LayoutGrid`, `List`, `Search`

**Added by plan**

- Drafts: a chip "Drafts 1" above the board, so that a saved draft can be found (the drawing has no column for it)

**Left out of the drawing**

- Dragging cards: a purchase order moves only through its own actions

## 10.2 New purchase order

| | |
|---|---|
| Chosen option | 2. Shop from the supplier |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/10-new-purchase-order/sheet.png) `design-reference/draft/02-warehouse-manager/10-new-purchase-order/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/purchase-orders/new` (new route; `?supplierId=&productId=&copyFrom=` fill it in) |
| Opens as | page with a basket (too large for a modal) |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "New purchase order", "Save draft", "Save and continue"
2. Panel: supplier with phone and delivery days, warehouse, wanted date, "Change supplier"
3. Panel "What Fresh Foods sells to you": search and cards in three columns with pack, name, free pieces, buying price and Add; an added card shows the quantity
4. Side panel "Your order": lines with quantity and price that can be changed, note, total
5. Yellow note: "The owner has to approve this. It is above your limit of BDT 3,000."

**Phone:** Cards two by two; the basket is a bar at the bottom with the total and opens as a drawer.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /suppliers` | `id`, `name`, `search` | choose a supplier (drawer) |
| `GET /suppliers/{id}` | `name`, `phone`, `leadTimeDays`, `products.id`, `products.name`, `products.sku`, `products.buyingPrice` | the cards |
| `GET /products/lookup` | `id`, `cartonSize`, `available`, `warehouseId`, `search` | free pieces, carton size and other products |
| `GET /warehouses` | `id`, `name`, `code` | Deliver to |
| `GET /me` | `memberships.permissions.canApprovePo`, `memberships.permissions.approvalLimitAmount` | the note |
| `POST /purchase-orders` | `supplierId`, `warehouseId`, `requestedDeliveryDate`, `notes`, `lines.productId`, `lines.quantityOrdered`, `lines.unitBuyingPrice`, `id`, `poNumber` | save |
| `PATCH /purchase-orders/{id}` | `supplierId`, `warehouseId`, `requestedDeliveryDate`, `notes`, `lines` | save a draft again |

**States**

- Loading: Card skeletons after a supplier is chosen
- Empty: No supplier yet: the supplier drawer opens first; a supplier without products: search all products
- Error: 422 under the line; the basket is never lost; a double press makes one order (`Idempotency-Key`)
- No permission: Staff: AccessDenied. After the trial: the page says that ordering is paused

**Patterns:** UI-01 Page header panel, UI-06 Buttons, UI-09 Pick from a list with a quantity, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Minus`, `Search`, `Trash2`, `TriangleAlert`

**Added by plan**

- Pieces or cartons switch in the quantity box (the drawing shows pieces only; the PRD lets people enter cartons)

## 10.3 Purchase order draft: send for approval

| | |
|---|---|
| Chosen option | 2. Short question |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/11-send-for-approval/sheet.png) `design-reference/draft/02-warehouse-manager/11-send-for-approval/sheet.png` |
| Owner's instruction | Opens as a modal |
| Route | `/workspace/[companySlug]/purchase-orders/[purchaseOrderId]` (existing), status DRAFT |
| Opens as | page with a dialog |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: number, pill Draft, Edit, "Send for approval", menu with Cancel order
2. Panel with the lines: product, pieces, buying price, total
3. Side panel: supplier, deliver to, wanted by, made by, note, history
4. Dialog: two avatars, "Send PO-1071 to the owner?", why the owner decides, box with line and total, "You cannot change it while it waits.", Not yet, Send

**Phone:** Lines as cards, facts below, Send in the bottom bar.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /purchase-orders/{id}` | `poNumber`, `status`, `supplier.name`, `warehouse.name`, `requestedDeliveryDate`, `notes`, `createdBy.name`, `items.product.name`, `items.quantityOrdered`, `items.unitBuyingPrice`, `items.lineTotal`, `totalAmount`, `statusHistory` | page |
| `GET /me` | `memberships.permissions.canApprovePo`, `memberships.permissions.approvalLimitAmount` | who decides |
| `POST /purchase-orders/{id}/submit` | `status` | Send |
| `POST /purchase-orders/{id}/approve` | `status` | a manager within the limit approves right after sending |
| `POST /purchase-orders/{id}/cancel` | `reason`, `status` | Cancel order |

**States**

- Loading: Number and pill from the list, the rest as skeletons
- Empty: Not possible
- Error: 409: "This order was already sent", and the page is read again
- No permission: 404 for an order of another warehouse

**Patterns:** UI-03 Table in a card, UI-05 Status pill, UI-06 Buttons, UI-10 Short question, UI-15 Facts, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Send`, `Pencil`, `Ellipsis`

**Added by plan**

- Question before Cancel order (PRD, Dangerous actions)

**Left out of the drawing**

- The name of the owner: a manager gets it from no endpoint, so the text says "the owner"

## 10.4 Approve or send back

| | |
|---|---|
| Chosen option | 4. A decision with a reason |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/12-approve-or-send-back/sheet.png) `design-reference/draft/02-warehouse-manager/12-approve-or-send-back/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/purchase-orders/[purchaseOrderId],` status WAITING_FOR_APPROVAL |
| Opens as | page |
| Who | Owner; Manager within the limit |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: number, pill "Waiting for approval"
2. Left: lines with total; below it Details and History ("You decide" as the open step)
3. Right panel "Your decision": two choice cards, "Approve, Fresh Foods sees the order now" and "Send back to Sadia, it becomes a draft again"
4. Sending back opens the reason with quick texts Too many, Wrong price, Other supplier
5. One button at full width that names the choice

**Phone:** Decision first, then lines, details, history; the button is in the bottom bar.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /purchase-orders/{id}` | `poNumber`, `status`, `items`, `totalAmount`, `createdBy.name`, `notes`, `supplier.name`, `warehouse.name`, `requestedDeliveryDate`, `statusHistory.toStatus`, `statusHistory.changedBy.name`, `statusHistory.createdAt` | page |
| `POST /purchase-orders/{id}/approve` | `status`, `approvedBy` | Approve |
| `POST /purchase-orders/{id}/send-back` | `reason`, `status` | Send back |
| `GET /purchase-orders` | `status`, `id` | next order that waits, after deciding |

**States**

- Loading: The decision is off until the order is there
- Empty: After the last one: "Nothing waits for you"
- Error: 409: "Someone already decided", and the page is read again
- No permission: A manager above the limit reads the order; the panel says "The owner decides"

**Patterns:** UI-03 Table in a card, UI-06 Buttons, UI-15 Facts, UI-17 Choice cards and toggles, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Check`, `Undo2`

## 10.5 Record the supplier’s answer

| | |
|---|---|
| Chosen option | 2. Call sheet |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/13-phone-answer/sheet.png) `design-reference/draft/02-warehouse-manager/13-phone-answer/sheet.png` |
| Owner's instruction | Opens as a drawer |
| Route | `/workspace/[companySlug]/purchase-orders/[purchaseOrderId],` status APPROVED |
| Opens as | drawer |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Title "Call the supplier"
2. Contact with avatar, Call button and the number in large digits
3. Question 1: "Can you deliver 100 mango juice at BDT 50?" Yes or No
4. Question 2 after Yes: "On which day?" with a calendar; after No: the reason
5. Quiet box "They promise Saturday, 19 December"
6. Footer: No answer, Save the answer

**Phone:** Full width; Call starts the phone.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /purchase-orders/{id}` | `supplier.id`, `supplier.phone`, `supplier.usesPortal`, `items`, `requestedDeliveryDate`, `status`, `acceptedVia`, `responseRecordedBy` | questions |
| `GET /suppliers/{id}` | `contactPerson`, `phone` | who to ask for |
| `POST /purchase-orders/{id}/phone-response` | `accepted`, `promisedDeliveryDate`, `reason`, `status` | save |
| `POST /purchase-orders/{id}/cancel` | `reason` | Cancel order on the page behind |

**States**

- Loading: Number at once, questions as skeletons
- Empty: No phone number: "Add a number to the supplier" is not possible, so the drawer names the email
- Error: 409: the supplier answered in the portal a moment ago; that answer shows
- No permission: Staff do not see the button

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-16 Switch between views, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Phone`, `PhoneOff`, `CalendarDays`

## 10.6 Follow a purchase order and close it

| | |
|---|---|
| Chosen option | 4. Closing it |
| Drawing | [sheet.png](../../../../design-reference/draft/02-warehouse-manager/14-follow-and-close/sheet.png) `design-reference/draft/02-warehouse-manager/14-follow-and-close/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/purchase-orders/[purchaseOrderId],` status ACCEPTED and later |
| Opens as | page with a dialog |
| Who | Owner, Manager |
| Missing APIs | API-8-2 |

**Layout, top to bottom**

1. Page (option 2): header with number, pill, Print and the steps Ordered, Approved, Accepted, Partly received, Closed
2. Panel with the pack and one sentence: "90 of 100 bottles are here", then three boxes: good, broken, still to come
3. Side panel "What now?": wait (Call Rahim) or stop waiting (Close the order)
4. Panel with supplier, receiver and receipts, payment state
5. Dialog (option 4): "Stop waiting for 10 bottles?", box with what is kept, what is paid and what the supplier sees, optional reason, "A closed order cannot be opened again.", Keep waiting, Close the order

**Phone:** Steps become "Step 4 of 5"; "What now?" follows the sentence.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /purchase-orders/{id}` | `status`, `items.quantityOrdered`, `items.quantityGood`, `items.quantityDamaged`, `items.quantityOutstanding`, `items.unitBuyingPrice`, `receipts.grnNumber`, `receipts.receivedBy.name`, `receipts.receivedAt`, `paidAmount`, `promisedDeliveryDate`, `acceptedVia`, `supplier.phone`, `statusHistory`, `closedAt`, `declineReason` | page and dialog |
| `POST /purchase-orders/{id}/close` | `reason`, `status` | Close the order |
| `POST /purchase-orders/{id}/cancel` | `reason`, `status` | while nothing has arrived |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-8-2 Payments to a supplier: Record a payment for this order

**States**

- Loading: Header and steps stay, numbers as skeletons
- Empty: Before the first delivery the boxes say "Not here yet"
- Error: 409: the last pieces were received a moment ago; the page is read again
- No permission: 404 for an order of another warehouse

**Patterns:** UI-04 Number card, UI-06 Buttons, UI-10 Short question, UI-15 Facts, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Printer`, `Phone`, `PackageCheck`, `PackageX`, `PackageOpen`

**Added by plan**

- The page itself from option 2: option 4 draws only the dialog
- "Copy into a new order" on a declined order (PRD, Purchase order statuses)
