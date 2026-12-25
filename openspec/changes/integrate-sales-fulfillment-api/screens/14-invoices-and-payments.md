# Module 14. Invoices and payments

Screens in this change: 14.1, 14.2, 14.3, 14.4. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 14.1 Invoices

| | |
|---|---|
| Chosen option | 2. Paper wall |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/09-invoices/sheet.png) `design-reference/draft/05-shops/09-invoices/sheet.png` |
| Owner's instruction | The "Invoices by day" chart from option 4 sits at the top of the list page, the paper wall below it. Opening an invoice leads to 14.2. |
| Route | `/workspace/[companySlug]/invoices` (existing) |
| Opens as | page |
| Who | Owner, Manager; Staff only their own invoices |
| Missing APIs | API-14-1 |

**Layout, top to bottom**

1. Header panel: "Invoices"
2. Panel "Invoices by day" (from option 4): 12 days as bars in two parts, paid and still to pay; pressing a day filters the papers below
3. Strip: chips with counts All, Not delivered, To pay, Late, Paid; search invoice, order or shop
4. Paper wall in four columns: company mark, number, shop, day and number of products, faint lines, stamp (PARTLY PAID, ON THE WAY, PAID, TO PAY), "To pay" or "Total" with the amount
5. "Show more" is not needed: the next papers load while scrolling

**Phone:** Chart with 7 days, then one paper per row at half height.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /invoices` | `id`, `invoiceNumber`, `revisionNo`, `isCurrent`, `salesOrder.soNumber`, `shopName`, `totalAmount`, `paidAmount`, `dueAmount`, `createdAt`, `lineCount`, `search`, `sortBy`, `sortOrder`, `page`, `limit` | papers, and the bars added up from the last 12 days (`limit=100`, further pages when needed) |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-14-1 Payment state on the invoice list: stamps, chips and the two parts of a bar as of today

**States**

- Loading: Chart frame with bar skeletons, eight empty papers
- Empty: "No invoices yet. The first one comes when an order is packed."
- Error: Chart and wall fail apart
- No permission: Every company role may open it

**Patterns:** UI-02 Toolbar strip, UI-06 Buttons, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-24 Paper, UI-27 Motion

**Icons (lucide-react):** `Search`

**Added by plan**

- The chart on top (owner, 2026-12-25)

## 14.2 Invoice

| | |
|---|---|
| Chosen option | 4. The money first |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/10-invoice/sheet.png) `design-reference/draft/05-shops/10-invoice/sheet.png` |
| Owner's instruction | Layout of 14.1 option 3: the invoice list on the left, the opened invoice on the right. The opened invoice follows 14.2 option 4. No chart here; the chart sits on the list page (14.1). |
| Route | `/workspace/[companySlug]/invoices/[invoiceId]` (existing) |
| Opens as | page |
| Who | Owner, Manager; Staff only their own invoices |
| Missing APIs | API-14-1 |

**Layout, top to bottom**

1. Left panel (about 360px): the invoice list with number, shop, open amount and state; search on top
2. Right, header: number, pill, shop and order, Print
3. "Still to pay BDT 400", days left, until when, bar with paid and open
4. "What happened with the money": invoice made, each payment, what is open
5. "Did Karim pay?" with "Record payment"
6. The paper: company, number, for, date, pay by, lines, totals, who entered, confirmed and delivered; "Open in full size"

**Phone:** Only the opened invoice with a back button: money first, the paper below, Record payment in the bottom bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /invoices` | `id`, `invoiceNumber`, `shopName`, `totalAmount`, `createdAt`, `search`, `page` | left list |
| `GET /invoices/{id}` | `invoiceNumber`, `revisionNo`, `revisionReason`, `companyName`, `companyAddress`, `companyPhone`, `companyEmail`, `shopName`, `shopAddress`, `shopPhone`, `items.productName`, `items.sku`, `items.batchNumbers`, `items.quantity`, `items.unitPrice`, `items.lineTotal`, `items.returnNote`, `subtotalAmount`, `discountAmount`, `totalAmount`, `paidAmount`, `previousDueAmount`, `dueAmount`, `paymentTermsDays`, `enteredBy.name`, `confirmedBy.name`, `deliveredBy.name` | the paper |
| `GET /sales-orders/{id}` | `shop.id`, `status`, `paymentStatus`, `amountPaid`, `dueDate`, `isOverdue` | what is open today |
| `GET /shops/{id}/payments` | `payments.amount`, `payments.method`, `payments.paidOn`, `payments.receivedBy.name`, `payments.allocations.salesOrder.soNumber` | the payments of this order |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-14-1 Payment state on the invoice list: state in the left list

**States**

- Loading: The list stays; the right side shows an empty paper
- Empty: Not used
- Error: 404: "This invoice does not exist"; list and paper fail apart
- No permission: 404: "You cannot open this invoice"

**Patterns:** UI-06 Buttons, UI-14 List beside detail, UI-15 Facts, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-24 Paper, UI-27 Motion

**Icons (lucide-react):** `Printer`, `ReceiptText`, `Banknote`, `Maximize2`

**Added by plan**

- The list on the left from 14.1 option 3 (owner, 2026-12-25)

**Left out of the drawing**

- A separate "Download PDF" button: Print also saves a PDF, and the button says "Print or save as PDF"

## 14.3 Record a payment and split it

| | |
|---|---|
| Chosen option | 2. Filling the orders |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/12-record-payment/sheet.png) `design-reference/draft/05-shops/12-record-payment/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/customers/[shopId]/payment` (existing) and from 9.3, 13.5, 14.2, 14.4 |
| Opens as | wide dialog over the page it was opened from; the route opens it over 9.3 |
| Who | Owner, Manager; Staff who serve the shop |
| Missing APIs | None |

**Layout, top to bottom**

1. Title "Payment from Janata Grocery"
2. Left: "How much did they pay?", four method cards Cash, bKash, Nagad, Bank transfer, paid on, reference, "Owes after that"
3. Right: one glass per open order, as tall as the open amount; the money fills them from the oldest; below each: number and "4 days late" or "Pay by"
4. Pressing a glass starts there
5. Line "StockFlow only writes the payment down."; Cancel, Save payment

**Phone:** Amount and method first, glasses in a sideways row, Save at the bottom.

**Shared components:** `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /shops/{id}/payments` | `shop.name`, `due`, `balance`, `openingDue`, `bills.id`, `bills.soNumber`, `bills.dueDate`, `bills.totalAmount`, `bills.amountPaid`, `bills.isOverdue` | glasses |
| `POST /shops/{id}/payments` | `amount`, `method`, `paidOn`, `reference`, `salesOrderId`, `allocations.salesOrder.soNumber`, `allocations.amount` | save, with an `Idempotency-Key`; the answer has the true split |

**States**

- Loading: Fields at once, glasses as skeletons
- Empty: Nothing is owed: "Janata Grocery owes nothing", Save is off
- Error: 409 when the amount is more than the shop owes: "They owe BDT 1,400" under the amount; the UI checks it before sending; other messages stand above the buttons and the values stay
- No permission: 404 for a shop of another warehouse; 403 when staff save for a shop of another person

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-10 Short question, UI-17 Choice cards and toggles, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Banknote`, `Smartphone`, `Landmark`

**Added by plan**

- The result page says how the money was split

## 14.4 Shop ledger: bills and payments

| | |
|---|---|
| Chosen option | 4. Order by order |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/13-shop-ledger/sheet.png) `design-reference/draft/05-shops/13-shop-ledger/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/customers/[shopId]?view=ledger` |
| Opens as | page (second view of the shop) |
| Who | Owner, Manager; Staff who serve the shop |
| Missing APIs | API-14-2, API-14-3, API-16-5 |

**Layout, top to bottom**

1. Header panel: shop name, "Print statement", "Record payment"
2. "Still open": one card per order with delivery day, pay-by day, open amount and a bar filled by its payments with day and amount
3. "Paid": the last three, "Show all 7"
4. Side panel "Owes now": amount, bar against the limit, next days to pay, bought and paid in total, "Call Selim"
5. Each payment opens a small panel: method, reference, who took it, "With Jamal" or handed in

**Phone:** "Owes now" first, then the order cards; Record payment in the bottom bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /shops/{id}/payments` | `shop.creditLimit`, `due`, `balance`, `openingDue`, `bills.soNumber`, `bills.deliveredAt`, `bills.dueDate`, `bills.totalAmount`, `bills.amountPaid`, `bills.paymentStatus`, `bills.isOverdue`, `payments.amount`, `payments.method`, `payments.paidOn`, `payments.reference`, `payments.receivedBy.name`, `payments.collectionStatus`, `payments.handedInConfirmedBy`, `payments.handedInAt`, `payments.reversesPaymentId`, `payments.allocations`, `returns` | everything |
| `GET /shops/{id}` | `contactPerson`, `phone` | call |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-14-2 Correct a wrong payment: "Correct this payment"
- API-14-3 Confirm money handed in: "Money was handed in"
- API-16-5 Record goods that a shop returns: credit for returned goods

**States**

- Loading: Side numbers and three order skeletons
- Empty: "Nothing bought yet." with a button for the first order
- Error: ErrorState with Try again
- No permission: 404 for a shop of another warehouse; staff see "Record payment" only for their own shops and see neither Correct nor Handed in

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-10 Short question, UI-15 Facts, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Printer`, `Banknote`, `Phone`, `Undo2`, `HandCoins`

**Added by plan**

- The payment panel with "Money was handed in" and "Correct this payment" (PRD, Shop payments and dues)
