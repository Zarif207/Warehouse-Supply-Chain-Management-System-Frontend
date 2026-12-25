# Missing APIs

What the 99 chosen screens need and the backend does not offer yet. Checked on 2026-12-25 against the 85 endpoints of the backend's `openapi.json`.
Each entry is meant to be built in the backend repo by whoever picks up the screen.

First pass: [priority-plan.md](priority-plan.md) builds the flow from sign-up to the shop's payment without any entry of this file. Build entries only after that.

## How to use an entry

1. Search the backend's generated `openapi/openapi.json` first (a private local copy may sit in `design-reference/_backend/`, which git ignores). If the endpoint or field is there, connect the UI and delete the entry here.
2. If it is missing, build exactly this entry in the backend repo, regenerate `openapi.json`, then connect the UI.
3. Never show fake data in production. Until the entry exists, the UI does what "Until then" says.

Shared by all entries, so not repeated below:

- Paths start with `/api/v1`. The answer is `{ success, statusCode, code, message, requestId, data, meta? }`.
- Lists take `page` and `limit` and return `meta { page, limit, total, totalPages }`. Ledgers take `cursor` and `limit` and return `meta { limit, nextCursor, hasMore }`.
- Money is a decimal string, quantities are whole pieces, statuses are UPPERCASE, linked records are `{ id, name }`. The company comes from the session and is never sent.
- Errors every entry can give: 401 not signed in, 403 role or warehouse not allowed, 404 not found or outside the caller's access, 422 invalid input, 500. Only extra errors are listed.
- Every write that a phone may send twice takes an `Idempotency-Key` header, as the existing order and payment calls do.
- "Blocks" says what is missing on the screen: **Yes** = the screen cannot do its main job, **Partly** = the rest of the screen works, **No** = a nicety.

## Overview

| ID | What | Screens | Blocks |
|---|---|---|---|
| [API-3-1](#api-3-1-opening-stock-and-opening-dues) | Opening stock and opening dues | 3.4 | Yes |
| [API-4-1](#api-4-1-change-or-stop-a-members-access) | Change or stop a member's access | 4.1, 4.4 | Yes |
| [API-5-1](#api-5-1-read-and-change-the-company) | Read and change the company | 5.1 | Yes |
| [API-5-2](#api-5-2-read-the-subscription) | Read the subscription | 1.1, 3.3, 5.2, 6.1, 6.2 | Partly |
| [API-5-3](#api-5-3-list-the-plans-and-choose-one) | List the plans and choose one | 5.2, 19.4 | Yes |
| [API-5-4](#api-5-4-report-a-problem-and-read-the-answers) | Report a problem and read the answers | 5.3 | Yes |
| [API-6-1](#api-6-1-what-stands-on-one-shelf) | What stands on one shelf | 6.5, 12.2, 15.1 | Partly |
| [API-6-2](#api-6-2-delete-an-empty-shelf) | Delete an empty shelf | 6.4 | No |
| [API-7-1](#api-7-1-products-of-one-category) | Products of one category | 7.1, 13.2 | Partly |
| [API-7-2](#api-7-2-change-a-product-or-stop-selling-it) | Change a product or stop selling it | 7.3, 15.1 | Partly |
| [API-8-1](#api-8-1-email-address-on-a-supplier-invitation) | Email address on a supplier invitation | 8.4 | Partly |
| [API-8-2](#api-8-2-payments-to-a-supplier) | Payments to a supplier | 8.3, 10.6 | Partly |
| [API-9-1](#api-9-1-sales-orders-of-one-shop) | Sales orders of one shop | 9.3 | No |
| [API-10-1](#api-10-1-several-statuses-and-received-pieces-on-the-order-list) | Several statuses and received pieces on the order list | 10.1 | Partly |
| [API-12-1](#api-12-1-filter-stock-movements) | Filter stock movements | 12.3 | Partly |
| [API-12-2](#api-12-2-list-batches-by-expiry) | List batches by expiry | 12.4 | Yes |
| [API-12-3](#api-12-3-one-batch-where-it-is-and-who-got-it) | One batch: where it is and who got it | 12.5 | Yes |
| [API-12-4](#api-12-4-block-unblock-and-recall-a-batch) | Block, unblock and recall a batch | 12.5 | Yes |
| [API-12-5](#api-12-5-what-to-order-now) | What to order now | 12.6 | Yes |
| [API-13-1](#api-13-1-open-and-unpaid-sales-orders) | Open and unpaid sales orders | 13.1 | Partly |
| [API-13-2](#api-13-2-reduce-a-pending-sales-order) | Reduce a pending sales order | 13.3, 13.4 | Partly |
| [API-14-1](#api-14-1-payment-state-on-the-invoice-list) | Payment state on the invoice list | 14.1, 14.2 | Partly |
| [API-14-2](#api-14-2-correct-a-wrong-payment) | Correct a wrong payment | 14.4 | No |
| [API-14-3](#api-14-3-confirm-money-handed-in) | Confirm money handed in | 14.4 | Partly |
| [API-15-1](#api-15-1-say-that-goods-are-missing-on-the-shelf) | Say that goods are missing on the shelf | 15.3 | Partly |
| [API-15-2](#api-15-2-solve-a-missing-pick-line) | Solve a missing pick line | 15.3 | Partly |
| [API-15-3](#api-15-3-tracking-link-and-delivery-code) | Tracking link and delivery code | 15.6, 15.7 | Partly |
| [API-15-4](#api-15-4-part-of-the-goods-the-code-and-the-managers-override) | Part of the goods, the code and the manager's override | 15.8 | Partly |
| [API-15-5](#api-15-5-bring-a-failed-delivery-back) | Bring a failed delivery back | 15.9 | Partly |
| [API-16-1](#api-16-1-transfers-between-warehouses) | Transfers between warehouses | 16.1 | Yes |
| [API-16-2](#api-16-2-suggested-transfers) | Suggested transfers | 16.1 | Partly |
| [API-16-3](#api-16-3-stock-counts) | Stock counts | 16.2, 17.4 | Yes |
| [API-16-4](#api-16-4-decide-about-goods-in-quarantine) | Decide about goods in quarantine | 16.3 | Yes |
| [API-16-5](#api-16-5-record-goods-that-a-shop-returns) | Record goods that a shop returns | 16.3, 14.4 | Yes |
| [API-17-1](#api-17-1-money-that-staff-still-have-to-hand-in) | Money that staff still have to hand in | 17.3 | No |
| [API-17-2](#api-17-2-alerts) | Alerts | 17.5, 1.1 | Yes |
| [API-17-3](#api-17-3-reports) | Reports | 17.6 | Yes |
| [API-17-4](#api-17-4-who-changed-what) | Who changed what | 17.7 | Yes |
| [API-17-5](#api-17-5-ai-assistant) | AI assistant | 17.8 | Yes |
| [API-18-1](#api-18-1-supplier-changes-the-delivery-date) | Supplier changes the delivery date | 18.3, 18.4 | Partly |
| [API-18-2](#api-18-2-what-the-company-paid-the-supplier) | What the company paid the supplier | 18.6 | Partly |
| [API-19-1](#api-19-1-suspend-and-reactivate-a-company) | Suspend and reactivate a company | 19.3 | Yes |
| [API-19-2](#api-19-2-change-a-plan) | Change a plan | 19.4 | Yes |
| [API-19-3](#api-19-3-dates-of-the-current-plan) | Dates of the current plan | 19.5 | Partly |
| [API-19-4](#api-19-4-problem-reports-of-all-companies) | Problem reports of all companies | 19.1, 19.6, 19.7 | Yes |
| [API-19-5](#api-19-5-daily-limit-for-the-assistant) | Daily limit for the assistant | 19.8 | Partly |

## Module 3. Company setup

### API-3-1 Opening stock and opening dues
- **Screens:** 3.4
- **Blocks:** Yes
- **Need:** An owner or manager enters the goods, shop dues and supplier dues that exist before the first day.
- **PRD:** Opening stock and opening dues; Stock rules for every feature
- **Call:** `GET /opening-balances` and `POST /opening-balances`
- **Request:** `stock: [{ productId, shelfId, quantity, unitCost, batchNumber?, expiryDate? }]`, `shopDues: [{ shopId, amount }]`, `supplierDues: [{ supplierId, amount }]`; header `Idempotency-Key`. All rows are saved together or none.
- **Response:** `stock: [{ id, product, warehouse, shelf, batch?, quantity, unitCost, value }]`, `shopDues: [{ shop, amount }]`, `supplierDues: [{ supplier, amount }]`, `totals: { stockValue, shopDue, supplierDue }`, `isLocked`
- **Roles:** Owner, Manager (stock and dues of their own warehouses)
- **Errors:** 409 when normal work has started (`isLocked`)
- **Until then:** The checklist (3.3) does not link to the page, and the page shows "Opening stock cannot be saved yet" without form fields.

## Module 4. Team and access

### API-4-1 Change or stop a member's access
- **Screens:** 4.1, 4.4
- **Blocks:** Yes
- **Need:** The owner changes role, warehouses, approval limit and staff permissions, or stops a person who leaves.
- **PRD:** Roles and permissions; Registration and free trial
- **Call:** `PATCH /members/{id}`
- **Request:** any of `role`, `warehouseIds`, `canApprovePo`, `approvalLimitAmount`, `isSalesRep`, `canAddShops`, `status` (`ACTIVE` or `INACTIVE`)
- **Response:** one member, the same shape as a row of `GET /members`
- **Roles:** Owner
- **Errors:** 409 for the owner's own access; 422 for a manager without a warehouse
- **Until then:** "Change access" is not shown; the profile on 4.1 stays read-only.

## Module 5. Settings, plan and help

### API-5-1 Read and change the company
- **Screens:** 5.1
- **Blocks:** Yes
- **Need:** The owner reads and changes the details printed on invoices, and the number of days for "expiring soon".
- **PRD:** Screens to design in Figma (Owner only: company settings); Invoice; 3. Batch, expiry and recall
- **Call:** `GET /company` and `PATCH /company`
- **Request:** any of `name`, `phone`, `email`, `address`, `city`, `expiryWarningDays`
- **Response:** `id`, `name`, `slug`, `phone`, `email`, `address`, `city`, `expiryWarningDays`, `updatedAt`
- **Roles:** Owner
- **Errors:** 409 when the name is already used by another company of the owner
- **Until then:** The page shows name and web address from `GET /me` as text, without fields or Save.

### API-5-2 Read the subscription
- **Screens:** 1.1, 3.3, 5.2, 6.1, 6.2
- **Blocks:** Partly
- **Need:** The owner sees how long the trial or plan runs and how much of the limits is used.
- **PRD:** Registration and free trial; Subscription plans
- **Call:** `GET /subscription`
- **Request:** none
- **Response:** `status` (`TRIAL`, `ACTIVE`, `PAST_DUE`, `ENDED`, `CANCELLED`), `trialStartedAt`, `trialEndsAt`, `currentPeriodEnd`, `plan: { id, code, name } | null`, `warehousesUsed`, `warehousesLimit`, `usersUsed`, `usersLimit`
- **Roles:** Owner; Manager reads `status` and `trialEndsAt` only
- **Errors:** none
- **Until then:** The trial card, limits and "days left" are not rendered. Warehouses and people still work.

### API-5-3 List the plans and choose one
- **Screens:** 5.2, 19.4
- **Blocks:** Yes
- **Need:** The owner compares the two plans and continues with one; the platform admin sees the same list.
- **PRD:** Subscription plans
- **Call:** `GET /plans` and `POST /subscription/change-plan`
- **Request:** `planId`
- **Response:** plans: `[{ id, code, name, monthlyPrice, warehousesLimit, usersLimit }]`; change: the shape of API-5-2
- **Roles:** `GET`: everyone, also without signing in (the public pricing page reads the same list). `POST`: Owner
- **Errors:** 409 when the company uses more warehouses or people than the plan allows. Payment runs in test mode.
- **Until then:** The plan cards and "Continue with…" are not rendered; 19.4 shows its not-available state.

### API-5-4 Report a problem and read the answers
- **Screens:** 5.3
- **Blocks:** Yes
- **Need:** Any signed-in person sends a problem report, reads the answer and replies.
- **PRD:** Help and support
- **Call:** `GET /problem-reports`, `POST /problem-reports` and `POST /problem-reports/{id}/replies`
- **Request:** report (multipart): `subject`, `message`, `pagePath`, `screenshot?`; reply: `message`. The server adds company, user and time.
- **Response:** `[{ id, reportNumber, subject, message, pagePath, status, screenshotUrl, createdBy, createdAt, updatedAt, replies: [{ id, message, author, isFromPlatform, createdAt }] }]`, `status` is `OPEN`, `IN_PROGRESS` or `SOLVED`
- **Roles:** everyone signed in reads their own; the Owner reads all of the company. Works after the trial ended.
- **Errors:** 413 for a screenshot that is too large. A reply on a `SOLVED` report opens it again.
- **Until then:** The drawer shows the short answers only; the form and "Your reports" are not rendered.

## Module 6. Warehouses and shelves

### API-6-1 What stands on one shelf
- **Screens:** 6.5, 12.2, 15.1
- **Blocks:** Partly
- **Need:** A person presses or scans a shelf and sees its products, batches and quantities.
- **PRD:** 9. Warehouse map
- **Call:** `GET /shelves/{id}`
- **Request:** none
- **Response:** `id`, `code`, `type`, `state`, `pieces`, `lastCountedAt`, `warehouse`, `contents: [{ stockBalanceId, product: { id, name, sku }, batch: { id, batchNumber, expiryDate, status } | null, onHand, reserved }]`
- **Roles:** Owner, Manager, Staff of the warehouse
- **Errors:** none
- **Until then:** The shelf panel shows code, state and pieces from the map answer, without a product list.

### API-6-2 Delete an empty shelf
- **Screens:** 6.4
- **Blocks:** No
- **Need:** The owner or manager removes a shelf made by mistake.
- **PRD:** 9. Warehouse map ("A shelf that holds goods cannot be deleted")
- **Call:** `DELETE /shelves/{id}`
- **Request:** none
- **Response:** `id`
- **Roles:** Owner, Manager of the warehouse
- **Errors:** 409 when the shelf holds goods, is reserved, or is RCV or Q-01
- **Until then:** No delete button.

## Module 7. Products

### API-7-1 Products of one category
- **Screens:** 7.1, 13.2
- **Blocks:** Partly
- **Need:** The category chips filter the whole catalogue, not only the loaded cards.
- **PRD:** Screens to design in Figma (Owner and manager: products); 4. Sales orders and stock reservation
- **Call:** `GET /products` with a new query field `categoryId`
- **Request:** `categoryId`
- **Response:** unchanged
- **Roles:** as today
- **Errors:** none
- **Until then:** The category chips are not rendered. Search and stock filters work.

### API-7-2 Change a product or stop selling it
- **Screens:** 7.3, 15.1
- **Blocks:** Partly
- **Need:** A manager corrects a product or connects an unknown barcode to it; the owner makes it inactive.
- **PRD:** Inactive products; 8. Barcode scanning by phone
- **Call:** `PATCH /products/{id}`
- **Request:** any field of `POST /products`, plus `isActive`
- **Response:** the shape of `GET /products/{id}`
- **Roles:** Owner, Manager; `isActive` only Owner
- **Errors:** 409 when the SKU or barcode is already used
- **Until then:** "Edit", "Stop selling" and "Connect this barcode" are not rendered.

## Module 8. Suppliers

### API-8-1 Email address on a supplier invitation
- **Screens:** 8.4
- **Blocks:** Partly
- **Need:** The invitation goes to the address typed in the dialog when the supplier has none saved.
- **PRD:** Registration and free trial; 1. Purchase orders and supplier portal
- **Call:** `POST /suppliers/{id}/invitations` with a body
- **Request:** `email?` (saved on the supplier; without it the saved address is used)
- **Response:** unchanged
- **Roles:** as today (Owner)
- **Errors:** 409 when the address belongs to another supplier login
- **Until then:** The address is shown as text. Without a saved address the dialog says that an email is needed and Send is off.

### API-8-2 Payments to a supplier
- **Screens:** 8.3, 10.6
- **Blocks:** Partly
- **Need:** The owner or manager records what was paid to a supplier and sees why an amount is owed.
- **PRD:** 1. Purchase orders and supplier portal; How much the company owes the supplier
- **Call:** `GET /suppliers/{id}/payments` and `POST /suppliers/{id}/payments`
- **Request:** `amount`, `method` (`CASH`, `BKASH`, `NAGAD`, `BANK_TRANSFER`), `paidOn`, `reference?`, `purchaseOrderId?`; header `Idempotency-Key`
- **Response:** `due`, `balance`, `bills: [{ purchaseOrder: { id, poNumber }, goodValue, amountPaid, debitAmount, dueDate, isOverdue }]`, `payments: [{ id, amount, method, paidOn, reference, recordedBy, createdAt }]`, `debitNotes: [{ id, purchaseOrder, product, batch, quantity, amount, reason, createdAt }]`
- **Roles:** Owner, Manager
- **Errors:** 409 when the same key is used for another payment
- **Until then:** 8.3 and 10.6 show `due` and `paidAmount` from the existing answers, without "Record payment" and without the list.

## Module 9. Shops

### API-9-1 Sales orders of one shop
- **Screens:** 9.3
- **Blocks:** No
- **Need:** The shop page shows its open orders beside its bills.
- **PRD:** Shop payments and dues (baki) ("The shop's page shows all its orders…")
- **Call:** `GET /sales-orders` with a new query field `shopId`
- **Request:** `shopId`
- **Response:** unchanged
- **Roles:** as today
- **Errors:** none
- **Until then:** "What happened" is built from the bills and payments of `GET /shops/{id}/payments`.

## Module 10. Purchase orders

### API-10-1 Several statuses and received pieces on the order list
- **Screens:** 10.1
- **Blocks:** Partly
- **Need:** The board loads its columns in one call and a card shows how much has come.
- **PRD:** Order statuses (Purchase order)
- **Call:** `GET /purchase-orders` with `status` as a comma list, and a new row field
- **Request:** `status=APPROVED,ACCEPTED` (the comma form `GET /deliveries` already takes)
- **Response:** rows gain `piecesReceived` (good pieces)
- **Roles:** as today
- **Errors:** none
- **Until then:** The board sends one call per column, together, and partly received cards show the pill without a progress bar.

## Module 12. Stock, batches and reorder

### API-12-1 Filter stock movements
- **Screens:** 12.3
- **Blocks:** Partly
- **Need:** A manager finds the movements of a day, a shelf or a person.
- **PRD:** Stock rules for every feature (rule 4)
- **Call:** `GET /stock-movements` with new query fields
- **Request:** `from`, `to`, `shelfId`, `createdById`
- **Response:** unchanged
- **Roles:** as today
- **Errors:** none
- **Until then:** Only search, type, product and warehouse filter.

### API-12-2 List batches by expiry
- **Screens:** 12.4
- **Blocks:** Yes
- **Need:** A manager sees which batches expire and how much money they hold.
- **PRD:** 3. Batch, expiry and recall
- **Call:** `GET /batches`
- **Request:** `page`, `limit`, `search`, `warehouseId`, `productId`, `state` (`EXPIRED`, `EXPIRING_SOON`, `SAFE`, `BLOCKED`), `sortBy=expiryDate`, `sortOrder`
- **Response:** `[{ id, batchNumber, product: { id, name, sku }, supplier, expiryDate, daysLeft, status, onHand, reserved, value, state }]`, `meta.summary: { expiredValue, expiringSoonValue, safeValue, expiryWarningDays }`
- **Roles:** Owner, Manager
- **Errors:** none
- **Until then:** The page shows its not-available state.

### API-12-3 One batch: where it is and who got it
- **Screens:** 12.5
- **Blocks:** Yes
- **Need:** Before blocking, the manager sees the shelves, the receipt and the shops of the batch.
- **PRD:** 3. Batch, expiry and recall
- **Call:** `GET /batches/{id}`
- **Request:** none
- **Response:** a row of API-12-2, plus `receivedAt`, `receipt: { id, grnNumber }`, `blockReason`, `locations: [{ warehouse, shelf, onHand, reserved }]`, `shops: [{ shop: { id, name, phone, email }, quantity, deliveredAt, salesOrder: { id, soNumber }, recallSentAt }]`
- **Roles:** Owner, Manager
- **Errors:** none
- **Until then:** Batch names on other screens are plain text, not links.

### API-12-4 Block, unblock and recall a batch
- **Screens:** 12.5
- **Blocks:** Yes
- **Need:** The manager stops the sale of a faulty batch and writes to the shops that got it.
- **PRD:** 3. Batch, expiry and recall; Emails
- **Call:** `POST /batches/{id}/block`, `POST /batches/{id}/unblock` and `POST /batches/{id}/recalls`
- **Request:** block and unblock: `reason`; recall: `subject`, `message`, `shopIds`
- **Response:** block: the batch plus `shortOrders: [{ id, soNumber, shop, quantityShort }]`; unblock: the batch; recall: `sent: [{ shop, email }]`, `withoutEmail: [{ shop, phone }]`
- **Roles:** Owner, Manager
- **Errors:** 409 when the batch already has that status
- **Until then:** The buttons are not rendered.

### API-12-5 What to order now
- **Screens:** 12.6
- **Blocks:** Yes
- **Need:** The planner shows how many days each product lasts and how much to order.
- **PRD:** 10. Reorder planner
- **Call:** `GET /reorder-suggestions`
- **Request:** `page`, `limit`, `warehouseId`, `supplierId`, `state` (`ORDER_NOW`, `ENOUGH`, `NOT_ENOUGH_DATA`)
- **Response:** `[{ product: { id, name, sku }, warehouse, supplier, available, alreadyOrdered, averageDailySales, daysLeft, leadTimeDays, safetyDays, cartonSize, suggestedQuantity, unitBuyingPrice, state }]`
- **Roles:** Owner, Manager
- **Errors:** none
- **Until then:** The page shows its not-available state.

## Module 13. Sales orders

### API-13-1 Open and unpaid sales orders
- **Screens:** 13.1
- **Blocks:** Partly
- **Need:** The chips "Open" and "Delivered, not paid" filter the whole list.
- **PRD:** Order statuses (Sales order); Shop payments and dues (baki)
- **Call:** `GET /sales-orders` with `status` as a comma list and a new query field
- **Request:** `status=PENDING,CONFIRMED,…`, `paymentStatus=UNPAID,PARTLY_PAID`
- **Response:** unchanged
- **Roles:** as today
- **Errors:** none
- **Until then:** The chips are one status each (Pending, Confirmed, Picking, Packed, On the road, Delivered) and "Overdue" through `due=overdue`.

### API-13-2 Reduce a pending sales order
- **Screens:** 13.3, 13.4
- **Blocks:** Partly
- **Need:** When stock is short, the manager lowers the quantity instead of cancelling.
- **PRD:** 4. Sales orders and stock reservation ("the manager can reduce the quantity")
- **Call:** `PATCH /sales-orders/{id}`
- **Request:** `lines: [{ salesOrderItemId, quantityOrdered }]` (lower than before, `0` removes the line)
- **Response:** the shape of `GET /sales-orders/{id}`
- **Roles:** Owner, Manager
- **Errors:** 409 when the order is not `PENDING`
- **Until then:** The short line says how many are available, and the way on is Cancel plus a new order.

## Module 14. Invoices and payments

### API-14-1 Payment state on the invoice list
- **Screens:** 14.1, 14.2
- **Blocks:** Partly
- **Need:** The stamps and chips show whether an invoice is on the way, to pay, late or paid today, not on the day it was printed.
- **PRD:** Invoice; Shop payments and dues (baki)
- **Call:** `GET /invoices` with a new query field and row fields
- **Request:** `state` (`NOT_DELIVERED`, `TO_PAY`, `LATE`, `PAID`)
- **Response:** rows and `GET /invoices/{id}` gain `state`, `orderStatus`, `paymentStatus`, `dueDate`, `amountPaid`, `amountOpen`; `meta.counts` gives the number per state
- **Roles:** as today
- **Errors:** none
- **Until then:** Chips are not rendered. The opened invoice reads the state from `GET /sales-orders/{id}`; cards show the printed total and no stamp.

### API-14-2 Correct a wrong payment
- **Screens:** 14.4
- **Blocks:** No
- **Need:** A payment typed wrong is taken back by a new entry.
- **PRD:** Shop payments and dues (baki) ("A mistake is corrected with a new entry")
- **Call:** `POST /shops/{id}/payments/{paymentId}/reverse`
- **Request:** `reason`
- **Response:** the new payment, the shape of `POST /shops/{id}/payments` with `reversesPaymentId`
- **Roles:** Owner, Manager
- **Errors:** 409 when it was already reversed
- **Until then:** "Correct this payment" is not rendered.

### API-14-3 Confirm money handed in
- **Screens:** 14.4
- **Blocks:** Partly
- **Need:** A manager confirms that staff handed in the money they collected.
- **PRD:** Shop payments and dues (baki); Roles and permissions
- **Call:** `POST /shops/{id}/payments/{paymentId}/hand-in`
- **Request:** none
- **Response:** the payment with `collectionStatus: HANDED_IN`, `handedInConfirmedBy`, `handedInAt`
- **Roles:** Owner, Manager
- **Errors:** 409 when it was already handed in
- **Until then:** The line "with the collector" is text without a button.

## Module 15. Picking, packing and delivery

### API-15-1 Say that goods are missing on the shelf
- **Screens:** 15.3
- **Blocks:** Partly
- **Need:** Staff report that the shelf holds less than the pick line says.
- **PRD:** 5. Picking, packing and delivery
- **Call:** `POST /pick-lines/{id}/missing`
- **Request:** `quantity`, `note?`
- **Response:** the pick line, plus `missingQuantity`, `missingNote`, `missingReportedBy`
- **Roles:** Owner, Manager, Staff of the warehouse
- **Errors:** 409 when the line is no longer reserved or the quantity is more than what is left to pick
- **Until then:** "Not enough here" is not rendered.

### API-15-2 Solve a missing pick line
- **Screens:** 15.3
- **Blocks:** Partly
- **Need:** The manager sends the picker to another shelf or lowers the order.
- **PRD:** 5. Picking, packing and delivery ("The manager can choose another shelf or reduce the order")
- **Call:** `PATCH /pick-lines/{id}`
- **Request:** `shelfId` or `quantity`
- **Response:** the pick line
- **Roles:** Owner, Manager
- **Errors:** 409 when the new shelf has not enough of the batch, or the line is closed
- **Until then:** Not rendered; it depends on API-15-1.

### API-15-3 Tracking link and delivery code
- **Screens:** 15.6, 15.7
- **Blocks:** Partly
- **Need:** A shop without an email gets the link and the code from the manager by phone message.
- **PRD:** 5. Picking, packing and delivery; Emails
- **Call:** `POST /deliveries/{id}/reissue-code`; `POST /deliveries/{id}/dispatch` fills `trackingToken` and `codeSentAt` and emails the shop
- **Request:** none
- **Response:** `trackingUrl`, `code` (shown once), `codeSentAt`
- **Roles:** Owner, Manager
- **Errors:** 409 when the delivery is not `OUT`
- **Until then:** "Copy link and code" is not rendered, and nothing says that an email was sent.

### API-15-4 Part of the goods, the code and the manager's override
- **Screens:** 15.8
- **Blocks:** Partly
- **Need:** Staff type the shop's code, record pieces that come back, and a manager can finish after five wrong codes.
- **PRD:** 5. Picking, packing and delivery; When a shop sends goods back
- **Call:** `POST /deliveries/{id}/complete` (exists): check `code`, accept `quantityAccepted` below the ordered pieces, add `overrideReason`
- **Request:** existing body; `returnReason` is `DAMAGED`, `NOT_WANTED`, `WRONG_PRODUCT` or `EXPIRED`; new `overrideReason?`
- **Response:** unchanged; `status` can be `PARTLY_DELIVERED`, and a revised invoice is made
- **Roles:** Owner, Manager, the assigned Staff; `overrideReason` only Owner and Manager
- **Errors:** 409 for a wrong code, with `codeTriesLeft`; 409 when no tries are left
- **Until then:** The code field and "Some came back" are not rendered; the shop takes everything, or the delivery fails.

### API-15-5 Bring a failed delivery back
- **Screens:** 15.9
- **Blocks:** Partly
- **Need:** After a failed delivery the goods come back to quarantine and the order ends.
- **PRD:** 5. Picking, packing and delivery; Order statuses (Sales order)
- **Call:** `POST /deliveries/{id}/return`
- **Request:** none
- **Response:** the delivery with `failureOutcome: RETURNED_TO_QUARANTINE`, `orderStatus: RETURNED`
- **Roles:** Owner, Manager, the assigned Staff
- **Errors:** 409 when the delivery is not `FAILED` or was already tried again
- **Until then:** Only "Try again" is rendered.

## Module 16. Transfers, counts and returns

### API-16-1 Transfers between warehouses
- **Screens:** 16.1
- **Blocks:** Yes
- **Need:** A manager moves goods to another warehouse, and the other side counts what arrives.
- **PRD:** 6. Warehouse transfers; Order statuses (Transfer)
- **Call:** `GET /transfers`, `GET /transfers/{id}`, `POST /transfers`, `POST /transfers/{id}/send`, `POST /transfers/{id}/receive` and `POST /transfers/{id}/cancel`
- **Request:** list: `page`, `limit`, `status`, `warehouseId`; create: `fromWarehouseId`, `toWarehouseId`, `lines: [{ productId, batchId?, quantity }]`; receive: `lines: [{ transferItemId, quantityGood, quantityDamaged, shelfId? }]`
- **Response:** `id`, `transferNumber`, `fromWarehouse`, `toWarehouse`, `status` (`DRAFT`, `IN_TRANSIT`, `RECEIVED`, `RECEIVED_WITH_DIFFERENCE`, `CANCELLED`), `sentAt`, `receivedAt`, `createdBy`, `pieces`, `items: [{ id, product, batch, quantitySent, quantityGood, quantityDamaged, quantityMissing }]`
- **Roles:** create, send, cancel: Owner, Manager of the first warehouse; receive: also Staff of the second warehouse
- **Errors:** 409 for not enough available goods or a wrong status
- **Until then:** The page shows its not-available state.

### API-16-2 Suggested transfers
- **Screens:** 16.1
- **Blocks:** Partly
- **Need:** The page opens with a batch that will expire here but sells faster there.
- **PRD:** 6. Warehouse transfers; Parts that can come later (5)
- **Call:** `GET /transfers/suggestions`
- **Request:** `warehouseId?`
- **Response:** `[{ product, batch: { id, batchNumber, expiryDate }, fromWarehouse, toWarehouse, quantity, onHand, dailySalesFrom, dailySalesTo }]`
- **Roles:** Owner, Manager
- **Errors:** none
- **Until then:** The suggestion card is not rendered; the page starts with "On the way".

### API-16-3 Stock counts
- **Screens:** 16.2, 17.4
- **Blocks:** Yes
- **Need:** A manager starts a count, staff count without seeing the expected number, a manager decides on differences.
- **PRD:** 7. Stock counts and corrections
- **Call:** `GET /stock-counts`, `GET /stock-counts/{id}`, `POST /stock-counts`, `PATCH /stock-counts/{id}/lines`, `POST /stock-counts/{id}/submit` and `POST /stock-counts/{id}/decide`
- **Request:** create: `warehouseId`, `rackId?`, `shelfId?`, `assignedToMemberId`; lines: `lines: [{ id, countedQuantity, clientScanId? }]`; decide: `lines: [{ id, decision, reason? }]`, `decision` is `APPROVE` or `RECOUNT`, `reason` is `DAMAGED`, `LOST`, `FOUND`, `EXPIRED` or `ENTRY_MISTAKE`
- **Response:** `id`, `countNumber`, `warehouse`, `scope`, `status` (`OPEN`, `SUBMITTED`, `RECOUNT`, `APPROVED`), `assignedTo`, `countedAt`, `lines: [{ id, shelf, product, batch, countedQuantity, expectedQuantity, difference, needsRecount }]`; `expectedQuantity` and `difference` are left out for the person who counts. `GET /tasks` fills `counts` with `{ id, countNumber, scope, warehouse, lineCount }`.
- **Roles:** create and decide: Owner, Manager; count: the assigned member. Nobody but the Owner approves their own count.
- **Errors:** 409 when stock moved during the count, or a correction would go below the reserved pieces
- **Until then:** The page shows its not-available state, and My tasks has no Count column.

### API-16-4 Decide about goods in quarantine
- **Screens:** 16.3
- **Blocks:** Yes
- **Need:** A manager puts goods back on a shelf, throws them away or sends them back to the supplier.
- **PRD:** When a shop sends goods back; How much the company owes the supplier
- **Call:** `GET /quarantine` and `POST /quarantine/{id}/decisions`
- **Request:** list: `page`, `limit`, `warehouseId`; decision: `result` (`PUT_BACK`, `DISPOSE`, `RETURN_TO_SUPPLIER`), `quantity`, `shelfId?`, `reason?`
- **Response:** `[{ id, product, batch, warehouse, shelf, quantity, reason, source: { type, number, name }, supplier, unitCost, canPutBack, wasCountedGood, createdAt }]`; decision: the row with the quantity left and `debitNote?: { id, amount }`
- **Roles:** Owner, Manager
- **Errors:** 409 when an expired or blocked batch would go back on a shelf, or the quantity is more than what is there
- **Until then:** The page shows its not-available state.

### API-16-5 Record goods that a shop returns
- **Screens:** 16.3, 14.4
- **Blocks:** Yes
- **Need:** Staff record goods that come back days after the delivery.
- **PRD:** When a shop sends goods back; Roles and permissions
- **Call:** `POST /sales-orders/{id}/returns`; `GET /shops/{id}/payments` fills its empty `returns`
- **Request:** `lines: [{ salesOrderItemId, quantity, reason }]`, `reason` is `DAMAGED`, `NOT_WANTED`, `WRONG_PRODUCT` or `EXPIRED`; header `Idempotency-Key`
- **Response:** `id`, `returnNumber`, `salesOrder`, `amount`, `lines`, `createdBy`, `createdAt`; the same shape in `returns`
- **Roles:** Owner, Manager, Staff
- **Errors:** 409 when more comes back than was delivered
- **Until then:** "Record a return" is not rendered.

## Module 17. Dashboards, tasks and reports

### API-17-1 Money that staff still have to hand in
- **Screens:** 17.3
- **Blocks:** No
- **Need:** Staff see how much collected money they still carry.
- **PRD:** 12. Dashboard and alerts (SR row)
- **Call:** `GET /dashboard`, staff answer
- **Request:** none
- **Response:** gains `uncollectedCash` (the amount `GET /members` already gives the owner)
- **Roles:** Staff
- **Errors:** none
- **Until then:** The line is not rendered.

### API-17-2 Alerts
- **Screens:** 17.5, 1.1
- **Blocks:** Yes
- **Need:** One list of what needs a person, ordered by how soon.
- **PRD:** 12. Dashboard and alerts
- **Call:** `GET /alerts`
- **Request:** `page`, `limit`, `warehouseId`, `when` (`NOW`, `THIS_WEEK`, `LATER`)
- **Response:** `[{ id, type, when, title, detail, warehouse, subject: { type, id, number }, amount, createdAt }]`, `type` is `LOW_STOCK`, `EXPIRING_SOON`, `LATE_DELIVERY`, `OVERDUE_PAYMENT`, `TRANSFER_DIFFERENCE` or `WAITING_APPROVAL`
- **Roles:** Owner, Manager (own warehouses)
- **Errors:** none
- **Until then:** The page is built from reads that exist: `GET /purchase-orders`, `GET /inventory`, `GET /receiving`, `GET /shops` and `GET /sales-orders`. The bell shows a dot when `GET /dashboard` counts are above 0, and no number.

### API-17-3 Reports
- **Screens:** 17.6
- **Blocks:** Yes
- **Need:** The owner or manager sees sales, best shops and products, stock flow and losses for a period.
- **PRD:** 12. Dashboard and alerts; When a shop sends goods back (loss report)
- **Call:** `GET /reports`
- **Request:** `from`, `to`, `warehouseId?`
- **Response:** `salesTotal`, `salesByDay: [{ date, amount }]`, `topShops: [{ shop, amount }]`, `topProducts: [{ product, pieces, amount }]`, `stockFlow: [{ date, piecesReceived, piecesShipped }]`, `losses: { pieces, amount, byReason: [{ reason, pieces, amount }] }`
- **Roles:** Owner, Manager (own warehouses)
- **Errors:** 422 when the period is longer than one year
- **Until then:** The page shows only `stockFlow` and `salesLast30Days` from `GET /dashboard`, without the period control.

### API-17-4 Who changed what
- **Screens:** 17.7
- **Blocks:** Yes
- **Need:** The owner reads who did what and when, in sentences.
- **PRD:** 12. Dashboard and alerts ("The activity page shows who changed what and when")
- **Call:** `GET /activities`
- **Request:** `cursor`, `limit`, `actorId`, `type`, `from`, `to`, `search`
- **Response:** `[{ id, actor, action, subject: { type, id, number, name }, detail, warehouse, createdAt }]`
- **Roles:** Owner (whole company), Manager (own warehouses)
- **Errors:** none
- **Until then:** The page shows its not-available state.

### API-17-5 AI assistant
- **Screens:** 17.8
- **Blocks:** Yes
- **Need:** The manager asks about stock and gets an answer with its source.
- **PRD:** 11. AI assistant
- **Call:** `GET /assistant` and `POST /assistant/questions`
- **Request:** `questionKey` or `text`, `pagePath?`, `warehouseId?`
- **Response:** `GET`: `readyQuestions: [{ key, label }]`, `typedQuestionsLeft`, `typedQuestionsLimit`; `POST`: `id`, `text`, `answer`, `dataAsOf`, `source: { label, path }`, `product?: { id, name, supplier, suggestedQuantity, unitBuyingPrice }`, `typedQuestionsLeft`
- **Roles:** Owner, Manager
- **Errors:** 429 when no typed question is left; 503 when the AI service is away (ready questions still work)
- **Until then:** The assistant button is not in the top bar.

## Module 18. Supplier portal

### API-18-1 Supplier changes the delivery date
- **Screens:** 18.3, 18.4
- **Blocks:** Partly
- **Need:** A supplier who accepted can move the delivery date; the manager is told.
- **PRD:** 1. Purchase orders and supplier portal ("The supplier can change this date later")
- **Call:** `PATCH /portal/purchase-orders/{id}`
- **Request:** `promisedDeliveryDate`
- **Response:** the shape of `GET /portal/purchase-orders/{id}`
- **Roles:** Supplier
- **Errors:** 409 when the order is not `ACCEPTED` or `PARTLY_RECEIVED`
- **Until then:** "Change the day" is not rendered.

### API-18-2 What the company paid the supplier
- **Screens:** 18.6
- **Blocks:** Partly
- **Need:** The supplier sees total, paid, due and every debit note.
- **PRD:** 1. Purchase orders and supplier portal; How much the company owes the supplier
- **Call:** `GET /portal/payments`
- **Request:** none
- **Response:** the answer of API-8-2 for the signed-in supplier and the chosen company
- **Roles:** Supplier
- **Errors:** none
- **Until then:** The page shows `due` from `GET /portal/dashboard` and the receipts, without the payment list.

## Module 19. StockFlow admin

### API-19-1 Suspend and reactivate a company
- **Screens:** 19.3
- **Blocks:** Yes
- **Need:** The platform admin stops a company and lets it work again.
- **PRD:** Roles and permissions ("The Platform Admin manages companies and plans")
- **Call:** `POST /platform/companies/{id}/suspend` and `POST /platform/companies/{id}/reactivate`
- **Request:** suspend: `reason`
- **Response:** one row of `GET /platform/companies`, plus `suspendReason`, `suspendedAt`
- **Roles:** Platform Admin
- **Errors:** 409 when the company already has that status
- **Until then:** The drawer is read-only.

### API-19-2 Change a plan
- **Screens:** 19.4
- **Blocks:** Yes
- **Need:** The platform admin changes price and limits.
- **PRD:** Subscription plans ("The Platform Admin can change the prices and limits later")
- **Call:** `PATCH /platform/plans/{id}`
- **Request:** any of `monthlyPrice`, `warehousesLimit`, `usersLimit`
- **Response:** one plan of API-5-3
- **Roles:** Platform Admin
- **Errors:** none
- **Until then:** Prices and limits are text, without Save.

### API-19-3 Dates of the current plan
- **Screens:** 19.5
- **Blocks:** Partly
- **Need:** The time line draws when a plan began and how long it runs.
- **PRD:** Subscription plans; Registration and free trial
- **Call:** `GET /platform/companies`, new row fields
- **Request:** none
- **Response:** rows gain `planStartedAt`, `currentPeriodEnd`
- **Roles:** Platform Admin
- **Errors:** none
- **Until then:** Only the trial bar is drawn (`createdAt` to `trialEndsAt`); the plan is a label at the end of the row.

### API-19-4 Problem reports of all companies
- **Screens:** 19.1, 19.6, 19.7
- **Blocks:** Yes
- **Need:** The platform admin reads, answers and closes reports.
- **PRD:** Help and support
- **Call:** `GET /platform/problem-reports`, `GET /platform/problem-reports/{id}`, `POST /platform/problem-reports/{id}/replies` and `PATCH /platform/problem-reports/{id}`
- **Request:** list: `page`, `limit`, `status`, `search`; reply: `message`; change: `status`
- **Response:** the report of API-5-4, plus `company: { id, name }`
- **Roles:** Platform Admin
- **Errors:** none
- **Until then:** 19.1 has no "open reports" total; 19.6 and 19.7 show their not-available state.

### API-19-5 Daily limit for the assistant
- **Screens:** 19.8
- **Blocks:** Partly
- **Need:** The platform admin changes how many typed questions a company may ask in a day.
- **PRD:** 11. AI assistant ("The Platform Admin can change this number")
- **Call:** `GET /platform/settings` and `PATCH /platform/settings`
- **Request:** `assistantDailyQuestionLimit`
- **Response:** `assistantDailyQuestionLimit`, `updatedAt`
- **Roles:** Platform Admin
- **Errors:** none
- **Until then:** The settings card is not rendered; health works.

## Not planned

Drawn or possible, but the PRD does not ask for it. Leave it out of the UI and build no endpoint.

| Left out | Screen | Shown instead |
|---|---|---|
| Company logo | 5.1 | The two letters of the company name |
| Search over everything in the top bar | 1.1 | The search of each list page |
| Product photos | 7.1, 7.2, 7.3, 13.2 | The pack drawing of the category |
| Edit a supplier or a shop | 8.3, 9.3 | Read-only details; credit terms can be changed (9.4) |
| "Room to sell" filter | 9.1 | The chips the API has: due, overdue, over the limit, balance |
| Name and email on the reset page | 2.5 | Only the rules |
| Photos of damaged goods | 11.3 | The damage note |
| Move goods from shelf to shelf | 12.2 | Transfers and counts |
| Download as a file | 1.2, 12.3, 17.6 | Print, where the PRD asks for it (invoices) |
| "Mark as called" on a recall | 12.5 | The phone number as a call link |
| Signature and SMS copy | 15.8 | The delivery code; a printed invoice |
| Real map with coordinates and driver position | 13.5, 15.5, 15.6 | A drawn map with pins by area |
| Give a delivery to somebody else | 15.6 | A new attempt after a failed one (15.9) |
| "Not now" that remembers for tomorrow | 16.1 | Closes the card for this visit |
| Hide a plan | 19.4 | Both plans always show |
| Change the length of the trial | 19.8 | Fixed at 30 days; the assistant limit takes its place |

## In the PRD, but on no chosen screen

Nothing is planned for these yet. The owner decides whether they need a screen.

- Order tracking page that a shop opens from the email (the link of API-15-3 needs it)
- Sign up with Google, the four demo login buttons, demo data and "Remove demo data"
- List of sent emails with "Send again"
- Company documents for the assistant (PRD, Parts that can come later)
- A debit note for damage found on the shelf after receiving
