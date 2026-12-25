# Module 11. Receiving and putaway

Screens in this change: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 11.1 Arrivals

| | |
|---|---|
| Chosen option | 4. List and contents |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/03-arrivals/sheet.png) `design-reference/draft/03-warehouse-staff/03-arrivals/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/03-arrivals/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/03-arrivals/sheet-mobile.png` |
| Owner's instruction | Same option on the phone |
| Route | `/workspace/[companySlug]/receiving` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "Arrivals"
2. Left panel: search, then trucks with supplier, order number, pieces and pill (Today, 2 days late), earliest first
3. Right panel: supplier, order, products, pieces, expected day, call button
4. Three facts: cartons and loose pieces, whether batch and expiry are needed, promised day
5. Table: product, barcode, cartons, pieces, shelf
6. Button "Count this delivery"; "Print a count sheet"

**Phone:** List first; a truck opens as its own view as drawn: supplier card, products with shelf and pieces, "Count this delivery" at the bottom.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /receiving` | `purchaseOrder.poNumber`, `supplier.name`, `warehouse.name`, `status`, `promisedDeliveryDate`, `lateDays`, `lines.product.name`, `lines.product.barcode`, `lines.product.cartonSize`, `lines.product.tracksBatch`, `lines.quantityOutstanding`, `lines.suggestedShelf.code`, `warehouseId`, `search`, `sortBy` | everything on the page |
| `GET /suppliers/{id}` | `phone`, `contactPerson` | call button, owner and manager only |

**States**

- Loading: Row skeletons and a detail skeleton
- Empty: "No trucks expected."
- Error: ErrorState in the panel that failed
- No permission: Suppliers have no access; after the trial the button says that receiving is paused

**Patterns:** UI-05 Status pill, UI-06 Buttons, UI-14 List beside detail, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Truck`, `Phone`, `Printer`, `Search`

**Left out of the drawing**

- Buying prices, which staff should not see
- The call button for staff (they may not read suppliers)

## 11.2 Count a delivery

| | |
|---|---|
| Chosen option | 2. Number pad |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/04-count-delivery/sheet.png) `design-reference/draft/03-warehouse-staff/04-count-delivery/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/04-count-delivery/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/04-count-delivery/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/receiving,` step 1 of the count |
| Opens as | page 1 of a multi-page modal; full screen on a phone |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Steps: Count, Check, Saved
2. Product with pack, SKU and carton size
3. "How many pieces came?" with one very large number and the line "Same as the order", "3 fewer" or "2 more than the order"
4. Batch number and expiry date when the product needs them, with "193 days from today"
5. Right: switch Pieces and Cartons of 24, number pad with C and back
6. Footer: Save for later, Next

**Phone:** As drawn: number, switch, pad; batch and expiry on the next page.

**Shared components:** `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /receiving` | `lines.purchaseOrderItemId`, `lines.product.name`, `lines.product.cartonSize`, `lines.product.tracksBatch`, `lines.product.barcode`, `lines.quantityOutstanding` | one page for each product |

**States**

- Loading: Product first
- Empty: The number starts at 0, never at the expected number
- Error: "More than is still expected" under the number
- No permission: Only people of this warehouse

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-11 Steps and result page, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Delete`, `ScanBarcode`, `ArrowLeft`

**Added by plan**

- Scan button beside the batch field (PRD, 8. Barcode scanning)

## 11.3 Quality check: batch, expiry, damage

| | |
|---|---|
| Chosen option | 3. Mark the pieces |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/05-quality-check/sheet.png) `design-reference/draft/03-warehouse-staff/05-quality-check/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/05-quality-check/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/05-quality-check/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/receiving,` step 2 of the count (the old route `receiving/quality-inspection` leads here) |
| Opens as | page 2 of the same modal |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. "Every square is one piece. Tap the damaged ones."
2. Grid of pieces with the pack drawing; damaged ones are red with a cross
3. Two numbers: good and damaged; "All are good" and "Clear"
4. "What is wrong?" when something is damaged
5. Footer: "90 good and 10 damaged", Back to count, Save the receipt

**Phone:** As drawn: grid, reason, one button.

**Shared components:** `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /purchase-orders/{id}/receipts` | `lines.purchaseOrderItemId`, `lines.quantityGood`, `lines.quantityDamaged`, `lines.batchNumber`, `lines.expiryDate`, `damageNote`, `id`, `grnNumber` | Save the receipt, with an `Idempotency-Key` |

**States**

- Loading: Not needed, the numbers come from step 1
- Empty: All pieces are good until one is marked
- Error: 422 when goods past their expiry date are counted as good: they must be marked as damaged; 409 when the batch is known with another date. The message stands above the button; the marks stay; a repeated send makes one receipt
- No permission: As 11.2

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `X`, `Check`, `RotateCcw`

**Added by plan**

- Above 120 pieces a number box replaces the squares

**Left out of the drawing**

- Photos of the damage

## 11.4 Goods receipt

| | |
|---|---|
| Chosen option | 2. Paper receipt |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet.png) `design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/receiving,` step 3 of the count; also opened from 10.6 |
| Opens as | result page of the same modal |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Paper receipt: company and warehouse, GRN number, from, order, received, counted by, batch, expiry
2. Table: product, ordered, arrived, good, damaged; the note
3. Lines for two signatures on the printed page only
4. Beside it: "Next: 90 pieces wait in the receiving area" with "Put 90 on shelf A-01-03"
5. "Fresh Foods owes 10 pieces. The order stays open."
6. Print, and "Next delivery"

**Phone:** As drawn: paper, then one button.

**Shared components:** `MultipageModal`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /purchase-orders/{id}/receipts` | `grnNumber`, `receivedBy.name`, `receivedAt`, `damageNote`, `items.product.name`, `items.batch.batchNumber`, `items.batch.expiryDate`, `items.quantityArrived`, `items.quantityGood`, `items.quantityDamaged`, `items.putawayShelf.code` | the paper |
| `GET /purchase-orders/{id}` | `items.quantityOrdered`, `items.quantityOutstanding`, `status`, `receipts` | still to come; owner and manager only, staff see ordered from 11.1 |

**States**

- Loading: The button on 11.3 waits, then this page opens
- Empty: Does not apply
- Error: Stays on 11.3 with the message; a receipt that waits for internet shows "Will be saved when you are online"
- No permission: Does not apply

**Patterns:** UI-06 Buttons, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-24 Paper, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `Printer`, `ArrowRight`

**Left out of the drawing**

- Changing a saved receipt

## 11.5 Waiting for a shelf

| | |
|---|---|
| Chosen option | 2. Shelf signs |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet.png) `design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/receiving/putaway` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "Put on shelf" with the number of pieces that wait
2. Cards in three columns: the shelf code as a large dark sign, the first one in primary; product, batch, pieces, "Put away"
3. Last card with a dashed line: "Scan a product, StockFlow shows the shelf for it"

**Phone:** As drawn: one sign per row, scan in the middle of the navigation.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /putaways` | `stockBalanceId`, `product.name`, `product.sku`, `batch.batchNumber`, `onHand`, `warehouse.name`, `suggestedShelf.code`, `warehouseId`, `page`, `limit` | cards, ordered by shelf code |

**States**

- Loading: Three sign skeletons
- Empty: "The receiving area is empty."
- Error: ErrorState in the list
- No permission: Suppliers have no access

**Patterns:** UI-06 Buttons, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion

**Icons (lucide-react):** `ScanBarcode`, `PackageOpen`

## 11.6 Put goods on a shelf

| | |
|---|---|
| Chosen option | 1. Three steps |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet.png) `design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet-mobile.png` |
| Owner's instruction | Opens over the "Put on shelf" list as a drawer, never a new page |
| Route | `/workspace/[companySlug]/receiving/putaway` |
| Opens as | drawer over 11.5 |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | None |

**Layout, top to bottom**

1. Title "Put 90 mango juice away", batch and expiry below
2. Step 1 "Scan the product" with the result and Again
3. Step 2 "Scan the shelf": right shelf green, wrong shelf red with its code
4. Step 3 "Say how many": quantity box and "90 of 90"
5. Rack drawing with the target shelf in primary and what lies on the others
6. "Another shelf" opens the list on the next drawer page
7. Footer: Later, "Put 90 on A-01-03"

**Phone:** As drawn: three steps on a line and one button; the rack is behind "Show the rack".

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /putaways` | `stockBalanceId`, `product.id`, `product.name`, `batch.batchNumber`, `batch.expiryDate`, `onHand`, `suggestedShelf.id`, `suggestedShelf.code` | the line |
| `GET /products/lookup` | `id`, `barcode`, `search` | compares the scanned code |
| `GET /warehouses/{id}/map` | `zones.racks.shelves.id`, `zones.racks.shelves.code`, `zones.racks.shelves.pieces`, `zones.racks.shelves.state` | rack drawing, shelf codes, other shelves |
| `POST /putaways` | `lines.stockBalanceId`, `lines.shelfId`, `lines.quantity`, `stillWaiting` | save |

**States**

- Loading: Product first, the rack follows
- Empty: Does not apply
- Error: Blocked shelf or too many pieces: the message stands at the step
- No permission: Only people of this warehouse

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-26 Phone page for staff, UI-27 Motion, UI-30 Code and scan box

**Icons (lucide-react):** `ScanBarcode`, `Check`, `Package`, `RotateCcw`, `Grid3x3`

**Added by plan**

- Typing a code in place of scanning (PRD, 8. Barcode scanning)
