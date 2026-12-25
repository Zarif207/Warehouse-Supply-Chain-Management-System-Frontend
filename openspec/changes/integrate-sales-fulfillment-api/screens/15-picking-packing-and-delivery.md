# Module 15. Picking, packing and delivery

Screens in this change: 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 15.2 Orders to pick

| | |
|---|---|
| Chosen option | 3. One suggestion |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/10-pick-lists/sheet.png) `design-reference/draft/03-warehouse-staff/10-pick-lists/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/10-pick-lists/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/10-pick-lists/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/picking` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Panel "What do you pick next?"
2. Large card with an ink border: pill Today, "9 of 17 products are picked", "Finish Shuvo Departmental", pieces that are missing, "Continue picking", "Print the list", a ring with the percent
3. "Or choose another one": cards in three columns with a small ring, shop, order and pieces

**Phone:** As drawn: the suggestion, then a list with rings.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /pick-lists` | `id`, `salesOrder.id`, `salesOrder.soNumber`, `salesOrder.status`, `shop.name`, `quantity`, `pickedQuantity`, `warehouseId`, `page`, `limit` | grouped by order |
| `GET /tasks` | `picking.id`, `picking.requestedDeliveryDate`, `picking.pieces`, `picking.area` | wanted day and area |
| `POST /sales-orders/{id}/start-picking` | `status` | Start, for a `CONFIRMED` order |

**States**

- Loading: One large and three small card skeletons
- Empty: "Nothing to pick. New orders appear when a manager confirms them."
- Error: ErrorState with Try again
- No permission: Suppliers have no access

**Patterns:** UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Printer`, `ChevronRight`

**Added by plan**

- The order to suggest: started before not started, then the earliest wanted day

## 15.3 Pick an order

| | |
|---|---|
| Chosen option | 4. In front of the rack |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/11-pick-order/sheet.png) `design-reference/draft/03-warehouse-staff/11-pick-order/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/11-pick-order/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/11-pick-order/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/picking/[salesOrderId]` (new route) |
| Opens as | page, full screen on a phone |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | API-15-1, API-15-2 |

**Layout, top to bottom**

1. Header panel: shop, order, bar "9 of 17"
2. Left: "You stand in front of rack A-02", step of the walk; the rack from the front, the shelf to take from in primary with "Take 5"
3. Right: product, batch and number; "I have 5" and "Less is there"
4. "On the same rack" and "Next rack, B-01" with the coming lines
5. Scan button; a wrong product turns the frame red

**Phone:** As drawn: rack, product, quantity box, "I have 5".

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /pick-lists` | `salesOrderId`, `id`, `shelf.id`, `shelf.code`, `product.id`, `product.name`, `product.barcode`, `batch.batchNumber`, `quantity`, `pickedQuantity`, `shop.name`, `limit` | lines in the order of the shelves |
| `GET /warehouses/{id}/map` | `zones.racks.code`, `zones.racks.shelves.code`, `zones.racks.shelves.pieces` | the rack |
| `POST /pick-lines/{id}/pick` | `quantity`, `code`, `clientScanId`, `pickedQuantity` | "I have 5" |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-15-1 Say that goods are missing on the shelf: "Less is there"
- API-15-2 Solve a missing pick line: the manager’s answer: another shelf or fewer pieces

**States**

- Loading: Current product first, the rack follows
- Empty: "Everything is picked." with "Pack the order"
- Error: 409 after a wrong scan: "This is not atta flour", the line stays open; no internet: picking is paused and says so
- No permission: Only people of this warehouse; no prices

**Patterns:** UI-06 Buttons, UI-09 Pick from a list with a quantity, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion, UI-30 Code and scan box

**Icons (lucide-react):** `ScanBarcode`, `Check`, `TriangleAlert`, `ArrowRight`

**Added by plan**

- Drawer behind "Less is there": how many are there, a note; for managers the two ways out

## 15.4 Pack an order

| | |
|---|---|
| Chosen option | 3. Scan every piece |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/12-pack-order/sheet.png) `design-reference/draft/03-warehouse-staff/12-pack-order/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/12-pack-order/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/12-pack-order/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/packing/[salesOrderId]` (new route under the existing `packing`) |
| Opens as | page, full screen on a phone |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "Pack for Karim Store", "Scan every piece as it goes into the box. A wrong product beeps."
2. Left: one square per piece with the pack, green with a tick when scanned
3. Right: "20 of 20 scanned" as a large green box, last scans with time, shop with address
4. Bar: "The invoice is made now. The stock goes down when the goods leave.", Back to picking, "Pack and make the invoice"

**Phone:** As drawn: number, squares, shop, one button.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /sales-orders/{id}/packing` | `salesOrder.soNumber`, `shop.name`, `shop.area`, `lines.salesOrderItemId`, `lines.product.name`, `lines.product.barcode`, `lines.quantity`, `lines.picked` | squares |
| `GET /sales-orders/{id}` | `shop.contactPerson`, `shop.phone`, `deliveryAddress`, `invoices.id`, `invoices.invoiceNumber` | shop box and the new invoice |
| `POST /sales-orders/{id}/pack` | `lines.salesOrderItemId`, `lines.scanned`, `status` | pack |

**States**

- Loading: Shop first, then squares
- Empty: "Nothing is picked yet." with a link to 15.3
- Error: 409: "2 pieces are not picked yet" with the product
- No permission: Only people of this warehouse

**Patterns:** UI-06 Buttons, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion, UI-30 Code and scan box

**Icons (lucide-react):** `ScanBarcode`, `Check`, `PackageCheck`

**Added by plan**

- One tab per product, and "Type the number" for large orders or without a camera: scanning each piece is not required
- Result page with the invoice number, "Print the invoice" and "Give it to somebody" (15.5, manager)

## 15.5 Assign a delivery

| | |
|---|---|
| Chosen option | 4. Map |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/13-assign-delivery/sheet.png) `design-reference/draft/03-warehouse-staff/13-assign-delivery/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/dispatch,` over the list |
| Opens as | dialog with a map |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Left column: "Who delivers to Karim Store?", pieces, area, wanted day
2. People as rows: name, one fact ("Goes to Mirpur today"), number of deliveries or Free; the chosen one has an ink border
3. "Give it to Jamal" and Later
4. Right: the drawn city map with the shop in primary and the stops of each person

**Phone:** The list only; the map is left out below 768.

**Shared components:** `MultipageModal`, `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /sales-orders/{id}` | `soNumber`, `shop.name`, `area`, `pieces`, `requestedDeliveryDate`, `status` | the order |
| `GET /members` | `id`, `name`, `role`, `status`, `warehouses`, `openTasks` | `STAFF` with status `ACTIVE` who work in this warehouse; the server refuses anybody else (422) |
| `GET /deliveries` | `assignedTo.id`, `shop.area`, `status`, `warehouseId` | stops and load per person (`status=ASSIGNED,OUT`) |
| `POST /sales-orders/{id}/deliveries` | `assignedToMemberId`, `id`, `attemptNo`, `status` | Give it |

**States**

- Loading: Names first, load after
- Empty: "Nobody in this warehouse can deliver." with Invite for the owner
- Error: 409: "This order already has a delivery", or the order is not `PACKED` yet
- No permission: Staff do not see the button

**Patterns:** UI-06 Buttons, UI-10 Short question, UI-17 Choice cards and toggles, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Truck`, `MapPin`, `Warehouse`

**Left out of the drawing**

- A real map: areas are placed by name on the drawing; unknown areas stand in a list "Not on the map"

## 15.6 Dispatch

| | |
|---|---|
| Chosen option | 4. Map |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/14-dispatch/sheet.png) `design-reference/draft/03-warehouse-staff/14-dispatch/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/14-dispatch/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/14-dispatch/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/dispatch` (existing) |
| Opens as | page |
| Who | Owner, Manager; Staff only their own deliveries |
| Missing APIs | API-15-3 |

**Layout, top to bottom**

1. Left panel: "Dispatch", chips All, On the road, Ready, "Needs a person"; rows with number, shop, area, person, amount
2. Right: the drawn map with numbered pins in the colour and number of the row; warehouse mark; legend
3. A row or pin opens a small card: shop, phone, pieces, amount and the next step

**Phone:** As drawn: full map with pins and a card at the bottom with call and "I am there"; a switch shows the list.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /deliveries` | `id`, `salesOrder.soNumber`, `shop.name`, `shop.area`, `shop.address`, `shop.phone`, `assignedTo.name`, `attemptNo`, `status`, `orderStatus`, `pieces`, `totalAmount`, `dispatchedAt`, `warehouseId`, `page` | rows and pins |
| `GET /sales-orders` | `status`, `id`, `soNumber`, `shop.name`, `area`, `pieces`, `totalAmount` | `PICKING` and `PACKED` orders without a delivery |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-15-3 Tracking link and delivery code: "Copy link and code"

**States**

- Loading: Row skeletons, the map without pins
- Empty: "No deliveries today."
- Error: ErrorState in the list
- No permission: Suppliers have no access

**Patterns:** UI-02 Toolbar strip, UI-05 Status pill, UI-06 Buttons, UI-14 List beside detail, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Phone`, `MapPin`, `Truck`, `Warehouse`, `Copy`, `List`

**Added by plan**

- Chip "Needs a person" for packed orders, which opens 15.5
- List view on the phone, so that the map is not the only way

**Left out of the drawing**

- Position of the driver

## 15.7 Send the goods out

| | |
|---|---|
| Chosen option | 3. Load the van |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/15-send-out/sheet.png) `design-reference/draft/03-warehouse-staff/15-send-out/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/15-send-out/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/15-send-out/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/dispatch,` step "Send out" |
| Opens as | dialog; full screen on a phone |
| Who | The assigned person; Manager reads |
| Missing APIs | API-15-3 |

**Layout, top to bottom**

1. "What do you load?" and "Two orders are packed for you."
2. One card per order with a checkbox: shop, order, area, pieces, amount to collect
3. Right: van drawing with the boxes that are chosen, "2 orders in the van", pieces and amount to collect
4. Not yet, "Leave with both"

**Phone:** As drawn: van on top, cards, one button.

**Shared components:** `MultipageModal`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`, `CustomSuspense`, `NoResultFoundWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /deliveries` | `id`, `status`, `orderStatus`, `assignedTo.id`, `salesOrder.soNumber`, `shop.name`, `shop.area`, `pieces`, `totalAmount` | cards (`status=ASSIGNED`) |
| `POST /deliveries/{id}/dispatch` | `status`, `orderStatus`, `dispatchedAt` | one call per chosen order |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-15-3 Tracking link and delivery code: email with link and code when leaving

**States**

- Loading: Two card skeletons
- Empty: "Nothing is packed for you yet."
- Error: 409: "This delivery has left already"; when one of two fails, the page says which one did not leave
- No permission: The manager sees the cards without the button

**Patterns:** UI-06 Buttons, UI-11 Steps and result page, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Truck`, `Check`

**Left out of the drawing**

- Orders still being picked, drawn grey: only a packed order can be given to somebody, so they never reach this list

## 15.8 Complete a delivery and take payment

| | |
|---|---|
| Chosen option | 4. On the invoice |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet.png) `design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/dispatch/[deliveryId]` (new route) |
| Opens as | page, full screen on a phone |
| Who | The assigned person, Owner, Manager |
| Missing APIs | API-15-4 |

**Layout, top to bottom**

1. "At Karim Store"
2. The invoice as paper: number, day, shop, lines, "Paid in cash" as a field in the paper, "Still owed" with the last day to pay
3. Beside it: "Karim pays with" Cash, bKash, Nagad, Bank; reference for all but cash; quick amounts Nothing, A part, All
4. Code of the shop as six boxes
5. "Some came back": pieces and reason per line, the total changes at once
6. Print; bar with paid now and still owed, "Not delivered", "Delivered, BDT 1,000 paid"

**Phone:** As drawn: paper, method cards, one button; "Not delivered" as a text button above it.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /deliveries` | `salesOrderId`, `id`, `status`, `codeTriesLeft`, `shop.name`, `totalAmount`, `assignedTo.id` | the delivery |
| `GET /sales-orders/{id}` | `items.id`, `items.product.name`, `items.quantityOrdered`, `items.unitSellingPrice`, `items.lineTotal`, `totalAmount`, `amountPaid`, `shop.paymentTermsDays`, `invoices.id`, `invoices.invoiceNumber` | the paper |
| `POST /deliveries/{id}/complete` | `payment.amount`, `payment.method`, `payment.reference`, `code`, `lines.salesOrderItemId`, `lines.quantityAccepted`, `lines.returnReason`, `status`, `orderStatus` | Delivered, with an `Idempotency-Key` |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-15-4 Part of the goods, the code and the manager's override: code, "Some came back", manager’s override

**States**

- Loading: Paper with skeleton lines
- Empty: The amount starts empty, not at 0
- Error: 409 for more than the shop owes in total: "You cannot take more than BDT 1,400"; 403 when this person may not take money; wrong code: "2 tries are left"; after five only a manager can go on, with a reason
- No permission: 404 for a delivery of somebody else

**Patterns:** UI-06 Buttons, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-24 Paper, UI-26 Phone page for staff, UI-27 Motion, UI-30 Code and scan box

**Icons (lucide-react):** `Banknote`, `Smartphone`, `Landmark`, `Printer`, `Undo2`

**Added by plan**

- The code field and "Some came back" (PRD, 5. Picking, packing and delivery)

**Left out of the drawing**

- Signature
- "Send by SMS"

## 15.9 Failed delivery and new attempt

| | |
|---|---|
| Chosen option | 4. Side panel |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet.png) `design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet-mobile.png` |
| Owner's instruction | Opens as a drawer |
| Route | `/workspace/[companySlug]/dispatch/[deliveryId]` |
| Opens as | drawer; from below on a phone |
| Who | The assigned person, Owner, Manager |
| Missing APIs | API-15-5 |

**Layout, top to bottom**

1. Title "Not delivered", shop, order and pieces
2. "Why?": five radio cards: the shop is closed, does not want it, the address is wrong, cannot pay, something else
3. Note for the manager
4. "What now?": try again (owner and manager choose the person) or bring it back to the warehouse
5. Footer: Cancel, and a button that names the choice

**Phone:** As drawn: five reasons, note, one button; staff save the reason and the manager starts the next attempt.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /deliveries/{id}/fail` | `reason`, `note`, `status`, `orderStatus` | save the reason |
| `POST /deliveries/{id}/retry` | `assignedToMemberId`, `attemptNo` | new attempt, owner and manager only |
| `GET /members` | `id`, `name`, `warehouses` | who tries again, owner and manager only |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-15-5 Bring a failed delivery back: "Bring it back to the warehouse"

**States**

- Loading: Does not apply
- Empty: No reason is chosen
- Error: "Choose a reason"; when the second call fails, the reason is kept and "Try again" can be pressed once more
- No permission: Only the assigned person or a manager

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-10 Short question, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Lock`, `X`, `MapPin`, `Banknote`, `Ellipsis`, `Undo2`, `RotateCw`

**Added by plan**

- "Bring it back to the warehouse" (PRD, 5. Picking, packing and delivery; from option 2)

**Left out of the drawing**

- The day of the next attempt: no field; "tomorrow" is not promised
