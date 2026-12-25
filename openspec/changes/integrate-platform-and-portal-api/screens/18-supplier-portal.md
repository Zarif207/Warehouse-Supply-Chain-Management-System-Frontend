# Module 18. Supplier portal

Screens in this change: 18.1, 18.2, 18.3, 18.4, 18.5, 18.6. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 18.1 Supplier accepts the invitation

| | |
|---|---|
| Chosen option | 1. Log in and accept |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/05-accept-portal-invitation/sheet.png) `design-reference/draft/04-suppliers/05-accept-portal-invitation/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/invitation` (existing, `kind = SUPPLIER`) |
| Opens as | page |
| Who | The invited supplier |
| Missing APIs | None |

**Layout, top to bottom**

1. Left half: letters of the company, "City Traders wants to send you orders here"
2. "Log in to say yes": email fixed, password, "Log in and accept"
3. "No login yet? Create one" changes the form to name, email and password (option 3)
4. Signed in with the right address: one button "Accept"
5. Right half dark with dots: "Their orders, your answer."

**Phone:** Only the form half.

**Shared components:** `BaseButton`, `ShowIf`, `CustomSuspense`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /invitations/lookup` | `token`, `kind`, `companyName`, `invitedEmail`, `expiresAt` | the head |
| `POST /auth/sign-in/email` | `email`, `password` | Log in |
| `POST /auth/sign-up/email` | `name`, `email`, `password`, `callbackURL` | Create one; 2.2 follows and comes back |
| `POST /invitations/accept` | `token`, `supplierCompanies`, `activeCompanyId` | accept |

**States**

- Loading: Company line as a skeleton
- Empty: No token: "Open the link from your email again"
- Error: 410: ended, ask the company for a new one; 403: another address is signed in
- No permission: Only the invited address

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `ArrowRight`

**Added by plan**

- "Create one" from option 3

**Left out of the drawing**

- "You already have a StockFlow login with this address": the lookup does not say it
- "© 2026 StockFlow", as on 2.1

## 18.2 Portal home and company picker

| | |
|---|---|
| Chosen option | 1. Numbers and the open question |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/06-portal-dashboard/sheet.png) `design-reference/draft/04-suppliers/06-portal-dashboard/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/portal/dashboard` (existing) |
| Opens as | page |
| Who | Supplier |
| Missing APIs | None |

**Layout, top to bottom**

1. "Good afternoon, Rahim" and the company; the company menu (2.6) at the top left
2. Three cards: waits for your answer, you promised, City Traders owes you
3. Panel with the oldest open order: "City Traders wants this by Friday 25 December", lines, address, amount, "Say no", "Say yes"
4. Side panel "Your other orders" with pills

**Phone:** Cards in a sideways row, then the open order with both buttons at the bottom.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /portal/dashboard` | `newOrders`, `acceptedOrders`, `due` | cards |
| `GET /portal/purchase-orders` | `id`, `poNumber`, `status`, `totalAmount`, `requestedDeliveryDate`, `promisedDeliveryDate`, `sentAt`, `deliverTo.address`, `items.product.name`, `items.quantityOrdered`, `items.quantityGood`, `sortBy`, `sortOrder` | open order and list |
| `GET /me` | `user.name`, `supplierCompanies.name`, `activeCompanyId` | menu |
| `POST /me/switch-company` | `companyId` | change the company |

**States**

- Loading: Numbers first, orders after
- Empty: "No orders yet. City Traders can send you one at any time."
- Error: ErrorState in the panel that failed
- No permission: A team member is led to their own dashboard

**Patterns:** UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-13 Menu, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Check`, `X`, `ChevronRight`

## 18.3 Portal: purchase orders

| | |
|---|---|
| Chosen option | 2. Where each order is |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/07-portal-orders/sheet.png) `design-reference/draft/04-suppliers/07-portal-orders/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/portal/purchase-orders` (existing) |
| Opens as | page |
| Who | Supplier |
| Missing APIs | API-18-1 |

**Layout, top to bottom**

1. Header panel: "Purchase orders", "From City Traders"; chips All, Needs an answer, Accepted, Finished; search
2. One panel per order: number and pieces, four steps Sent to you, Your answer, On the way, Arrived, amount with the wanted or promised day, "Answer" or "Open"
3. A declined order stops at "You said no"

**Phone:** Card per order: "Step 3 of 4, On the way" with a bar and one button.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /portal/purchase-orders` | `id`, `poNumber`, `status`, `totalAmount`, `requestedDeliveryDate`, `promisedDeliveryDate`, `sentAt`, `items.quantityOrdered`, `items.quantityOutstanding`, `receipts.receivedAt`, `search`, `page` | rows |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-18-1 Supplier changes the delivery date: "Change the day" on an accepted order

**States**

- Loading: Four row skeletons
- Empty: "No orders from City Traders yet."
- Error: ErrorState in the list
- No permission: Orders of other suppliers do not exist for this person

**Patterns:** UI-02 Toolbar strip, UI-05 Status pill, UI-06 Buttons, UI-08 Drawer, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Send`, `Check`, `Truck`, `PackageCheck`, `CalendarDays`

**Added by plan**

- Chips and search (the API has both)
- "Change the day" as a small drawer (PRD, 1. Purchase orders)

## 18.4 Portal: accept or decline an order

| | |
|---|---|
| Chosen option | 2. Yes or no |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/08-answer-order/sheet.png) `design-reference/draft/04-suppliers/08-answer-order/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/portal/purchase-orders/[purchaseOrderId]` (existing), status APPROVED or ACCEPTED |
| Opens as | page |
| Who | Supplier |
| Missing APIs | API-18-1 |

**Layout, top to bottom**

1. Panel: letters of the company, pack, "Can you bring 100 mango juice to Dhaka?", number, amount, wanted by, note; all lines when there are more
2. Two panels of equal size
3. Yes: days before and on the wanted day as radio rows with "1 day early", "Another day" with a calendar, "Yes, on 19 December"
4. No: reasons out of stock, the price has changed, we cannot deliver there, something else; "Say no"

**Phone:** A switch Yes and No; the button at the bottom names the answer.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /portal/purchase-orders/{id}` | `poNumber`, `status`, `totalAmount`, `requestedDeliveryDate`, `promisedDeliveryDate`, `declineReason`, `deliverTo.name`, `deliverTo.address`, `notes`, `items.product.name`, `items.quantityOrdered`, `items.unitBuyingPrice`, `items.lineTotal` | the question |
| `POST /portal/purchase-orders/{id}/accept` | `promisedDeliveryDate`, `status` | Yes |
| `POST /portal/purchase-orders/{id}/decline` | `reason`, `status` | No |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-18-1 Supplier changes the delivery date: another day after saying yes

**States**

- Loading: Goods first, answers after
- Empty: Does not apply
- Error: 409: "City Traders cancelled this order", and the page is read again
- No permission: 404 for an order of another supplier

**Patterns:** UI-06 Buttons, UI-10 Short question, UI-16 Switch between views, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Check`, `X`, `CalendarDays`

**Added by plan**

- Short question before Say no, because it cannot be taken back

## 18.5 Portal: what arrived

| | |
|---|---|
| Chosen option | 4. The receipt |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/09-order-result/sheet.png) `design-reference/draft/04-suppliers/09-order-result/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/portal/purchase-orders/[purchaseOrderId],` status PARTLY_RECEIVED, RECEIVED or CLOSED |
| Opens as | page |
| Who | Supplier |
| Missing APIs | None |

**Layout, top to bottom**

1. The paper: "Receipt GRN-236", order, company, from, promised and arrived
2. Table: product, ordered, good, broken
3. Sum: ordered, broken taken off, "City Traders owes you BDT 4,500"
4. Beside it: "10 are still open. Bring 10 new ones, or City Traders closes the order with 90."
5. Button "Print or save as PDF"
6. More than one receipt: one tab for each

**Phone:** Paper at full width, the open pieces below, Print at the bottom.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /portal/purchase-orders/{id}` | `poNumber`, `status`, `promisedDeliveryDate`, `items.product.name`, `items.quantityOrdered`, `items.quantityGood`, `items.quantityDamaged`, `items.quantityOutstanding`, `items.unitBuyingPrice`, `items.lineTotal`, `totalAmount`, `receipts.grnNumber`, `receipts.receivedAt`, `receipts.quantityGood`, `receipts.quantityDamaged` | the paper |

**States**

- Loading: Paper with skeleton lines
- Empty: "City Traders has not counted yet."
- Error: ErrorState with Try again
- No permission: 404 for an order of another supplier

**Patterns:** UI-06 Buttons, UI-15 Facts, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-24 Paper, UI-27 Motion

**Icons (lucide-react):** `Printer`

**Left out of the drawing**

- Two buttons for the same thing: one button prints and saves the PDF
- Why the pieces were broken: not in the portal answer

## 18.6 Portal: money owed and payments

| | |
|---|---|
| Chosen option | 2. One large number |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/10-portal-payments/sheet.png) `design-reference/draft/04-suppliers/10-portal-payments/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/portal/payments` (existing) |
| Opens as | page |
| Who | Supplier |
| Missing APIs | API-18-2 |

**Layout, top to bottom**

1. Dark panel with the large amount: "City Traders owes you BDT 4,500", what it is for; below "What can come on top" with the orders on the way
2. Side panel: last receipt with brought, broken, paid for, "See the result"
3. Side panel "Payments": day, amount, method; debit notes with their reason; or "No payment yet"

**Phone:** Amount first, then payments, then receipts.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /portal/dashboard` | `due` | the amount |
| `GET /portal/purchase-orders` | `id`, `poNumber`, `status`, `totalAmount`, `promisedDeliveryDate`, `items.quantityGood`, `items.quantityDamaged`, `items.unitBuyingPrice`, `receipts.grnNumber`, `receipts.receivedAt` | on top, and the last receipt |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-18-2 What the company paid the supplier: payments and debit notes

**States**

- Loading: Amount first
- Empty: "City Traders owes you nothing."
- Error: Amount and payments fail apart
- No permission: Suppliers only

**Patterns:** UI-03 Table in a card, UI-04 Number card, UI-06 Buttons, UI-15 Facts, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Banknote`, `ChevronRight`
