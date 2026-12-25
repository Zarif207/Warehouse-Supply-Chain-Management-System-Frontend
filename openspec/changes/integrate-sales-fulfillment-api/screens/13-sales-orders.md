# Module 13. Sales orders

Screens in this change: 13.1, 13.2, 13.3, 13.4, 13.5. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 13.1 Sales orders

| | |
|---|---|
| Chosen option | 4. The way of an order |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/05-sales-orders/sheet.png) `design-reference/draft/05-shops/05-sales-orders/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/sales-orders` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff |
| Missing APIs | API-13-1 |

**Layout, top to bottom**

1. Header panel: "Sales orders" and "New order"
2. Strip: chips Open, Delivered not paid, All; search order number or shop
3. Table: shop with number and area, seven stops Entered, Confirmed, Picking, Packed, On the road, Delivered, Paid as dots on a line with an icon on the current one, amount and wanted day
4. Orders that wait for the manager are marked in primary
5. Paging

**Phone:** Each order is a card: shop, amount, "Step 3 of 7, Picking" with a short bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /sales-orders` | `id`, `soNumber`, `shop.name`, `area`, `status`, `paymentStatus`, `totalAmount`, `amountPaid`, `requestedDeliveryDate`, `isOverdue`, `dueDate`, `due`, `warehouseId`, `search`, `sortBy`, `page`, `total` | rows and stops |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-13-1 Open and unpaid sales orders: chips Open and Delivered, not paid

**States**

- Loading: Header row stays, ten row skeletons
- Empty: "No orders yet. Visit a shop and take the first one."
- Error: ErrorState in the list
- No permission: Every company role may open it; staff see the orders they entered

**Patterns:** UI-02 Toolbar strip, UI-03 Table in a card, UI-05 Status pill, UI-06 Buttons, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Pencil`, `Check`, `ListChecks`, `Package`, `Truck`, `Store`, `Banknote`

**Added by plan**

- `CANCELLED`, `RETURNED`, `DELIVERY_FAILED` and `PARTLY_DELIVERED` end the line with a pill, because they are not one of the seven stops

## 13.2 New sales order

| | |
|---|---|
| Chosen option | 4. One product at a time |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/06-new-sales-order/sheet.png) `design-reference/draft/05-shops/06-new-sales-order/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/sales-orders/new` (new route; `?shopId=&productId=`) |
| Opens as | page with a keypad, full screen on a phone |
| Who | Owner, Manager; every Staff member |
| Missing APIs | API-7-1 |

**Layout, top to bottom**

1. Header panel: shop with address, wanted day, "Other product"
2. Left: large pack drawing, name, price, pieces in stock, carton size; below "In this order" with the lines and "Add another product"
3. Right: Pieces and Cartons, one large number, its amount, keypad, quick chips 12, 24, 48
4. Bottom of the right side: which warehouse sends, "Save order"
5. "Add another product" opens a grid with search, categories and free stock (option 2)
6. Owner and manager: price of the line and a discount on the order

**Phone:** As the drawing without the picture half: product line, number, keypad, "Save order"; the lines are in a drawer.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /shops` | `id`, `name`, `area`, `address`, `creditLimit`, `due`, `homeWarehouse.id`, `search` | choose the shop |
| `GET /products/lookup` | `id`, `name`, `sku`, `barcode`, `cartonSize`, `sellingPrice`, `available`, `warehouseId`, `search`, `limit` | picture page and search |
| `GET /products` | `id`, `category.name`, `search`, `page` | grid by category |
| `GET /categories` | `id`, `name` | chips in the grid |
| `GET /warehouses` | `id`, `name`, `code` | which warehouse sends |
| `POST /sales-orders` | `shopId`, `warehouseId`, `requestedDeliveryDate`, `notes`, `discountType`, `discountValue`, `lines.productId`, `lines.quantityOrdered`, `lines.unitSellingPrice`, `id`, `soNumber` | save, with an `Idempotency-Key` |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-7-1 Products of one category: category chips in the grid

**States**

- Loading: Product line and number as skeletons
- Empty: No shop yet: the shop list opens first; no product: "Type or scan the first product"
- Error: More than in stock: yellow line "Only 90 in stock. You can still save it."; the server’s message stays above the button
- No permission: Suppliers have no access. Staff see no price field and no discount

**Patterns:** UI-06 Buttons, UI-09 Pick from a list with a quantity, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Delete`, `ScanBarcode`, `Search`, `Percent`

**Added by plan**

- Product grid (option 2) behind "Add another product"
- Price and discount for owner and manager (PRD, Discounts), with a warning below the buying price

**Left out of the drawing**

- "Out of stock" as a stop: a pending order may ask for more than is free

## 13.3 Pending sales order

| | |
|---|---|
| Chosen option | 2. Where it stands |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/07-pending-order/sheet.png) `design-reference/draft/05-shops/07-pending-order/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/sales-orders/[salesOrderId]` (existing), status PENDING |
| Opens as | page |
| Who | Owner, Manager, the person who entered it |
| Missing APIs | API-13-2 |

**Layout, top to bottom**

1. Panel: "SO-5531 for Karim Store", "Waiting for a manager to say yes"
2. Five steps with the open one in primary: entered, confirm, packed, on the road, at the shop
3. Three panels: goods with price and stock; shop with contact and address; "Did Karim change their mind?" with Cancel order
4. Owner and manager: button "Check and confirm" to 13.4

**Phone:** Steps stand under each other; the action is in the bottom bar.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /sales-orders/{id}` | `soNumber`, `status`, `shop.name`, `shop.contactPerson`, `shop.phone`, `deliveryAddress`, `warehouse.name`, `enteredBy.name`, `createdAt`, `requestedDeliveryDate`, `items.product.name`, `items.quantityOrdered`, `items.unitSellingPrice`, `items.lineTotal`, `items.available`, `items.quantityShort`, `totalAmount`, `notes`, `statusHistory` | page |
| `POST /sales-orders/{id}/cancel` | `reason`, `status` | Cancel order |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-13-2 Reduce a pending sales order: "Reduce to 14" on a short line (owner, manager)

**States**

- Loading: Number first, steps and panels as skeletons
- Empty: Not used
- Error: 409: "This order was just confirmed", and the page is read again
- No permission: 404: "You cannot open this order"; staff cancel only their own

**Patterns:** UI-06 Buttons, UI-10 Short question, UI-15 Facts, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Check`, `Package`, `Truck`, `Store`, `Phone`

**Added by plan**

- Question with a reason before cancelling (PRD, Dangerous actions)

## 13.4 Confirm and reserve stock

| | |
|---|---|
| Chosen option | 2. On the shelf |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/08-confirm-and-reserve/sheet.png) `design-reference/draft/05-shops/08-confirm-and-reserve/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/sales-orders/[salesOrderId],` confirm step |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-13-2 |

**Layout, top to bottom**

1. Header panel: "Hold 20 of the 90 mango juice", shelf, batch, best before; legend: for Karim Store, free after that
2. Panel: every piece of the shelf as a pack, the held ones in primary, the shelf code as a dark label below, "Goods that expire first are held first"
3. With more products: one tab per product with its state
4. Action bar: shop, amount, "uses 28 percent of the credit limit"; Cancel order, "Confirm and hold 20"
5. Above the limit: a yellow line and a required reason

**Phone:** Packs six in a row, at most 60 drawn, then "+30"; the bar stays at the bottom.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /sales-orders/{id}` | `items.product.id`, `items.product.name`, `items.quantityOrdered`, `items.available`, `items.quantityShort`, `items.reservations.shelf.code`, `items.reservations.batch.batchNumber`, `items.reservations.quantity`, `shop.creditLimit`, `shop.due`, `totalAmount`, `status` | order and credit |
| `GET /inventory/products/{productId}` | `warehouses.locations.shelf.code`, `warehouses.locations.batch.batchNumber`, `warehouses.locations.batch.expiryDate`, `warehouses.locations.onHand`, `warehouses.locations.reserved` | which pieces will be held, earliest expiry first |
| `POST /sales-orders/{id}/confirm` | `creditOverrideReason`, `status` | Confirm |
| `POST /sales-orders/{id}/cancel` | `reason` | Cancel order |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-13-2 Reduce a pending sales order: "Reduce to 14 and confirm"

**States**

- Loading: Packs as skeletons; the button waits for stock and credit
- Empty: "This order is already confirmed" with a link
- Error: 409 for stock: "Only 14 are free. This order needs 20."; for credit: the reason field opens
- No permission: Staff see 13.3 with "Waits for a manager"

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Check`, `TriangleAlert`

**Added by plan**

- Reason field above the credit limit (PRD, Shop payments and dues)

## 13.5 Delivered order

| | |
|---|---|
| Chosen option | 2. On the map |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/11-delivered-order/sheet.png) `design-reference/draft/05-shops/11-delivered-order/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/sales-orders/[salesOrderId],` status CONFIRMED and later |
| Opens as | page |
| Who | Owner, Manager, the person who entered or delivered it |
| Missing APIs | None |

**Layout, top to bottom**

1. Left panel: drawn map with the warehouse, the road and the shop; box "On the road 40 minutes"; who brought it and when
2. Right panel: number, pill, "Karim Store took all 20", goods and total, paid, still to pay, last day to pay, invoice number
3. Buttons Invoice and Record payment
4. Before delivery the same page says where the order is; after a failed try it lists each attempt with its reason

**Phone:** Result first, map below at 200px; buttons in the bottom bar.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /sales-orders/{id}` | `soNumber`, `status`, `shop.name`, `area`, `deliveryAddress`, `items.product.name`, `items.quantityOrdered`, `items.quantityAccepted`, `items.unitSellingPrice`, `totalAmount`, `amountPaid`, `paymentStatus`, `dueDate`, `deliveredAt`, `invoices.id`, `invoices.invoiceNumber`, `delivery.status`, `statusHistory` | right side |
| `GET /deliveries` | `salesOrderId`, `attemptNo`, `assignedTo.name`, `dispatchedAt`, `completedAt`, `status`, `failureReason`, `note` | left side and attempts |
| `POST /sales-orders/{id}/cancel` | `reason` | owner and manager, until the goods leave |

**States**

- Loading: Number first, both panels as skeletons
- Empty: Without a delivery: "Not on the road yet" in place of the map
- Error: Map and facts fail apart
- No permission: 404: "You cannot open this order"

**Patterns:** UI-05 Status pill, UI-06 Buttons, UI-15 Facts, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Truck`, `ReceiptText`, `Banknote`, `MapPin`

**Left out of the drawing**

- A real map: pins stand by area, the line is a drawing
