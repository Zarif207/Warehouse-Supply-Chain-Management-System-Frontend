# SU-03 — Supplier detail
**Group:** 04-suppliers · **Role:** Owner, Manager · **Flow:** F6, outcome; F10, what the company owes
**Existing route:** src/app/(company)/workspace/[companySlug]/suppliers/[supplierId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See everything about one supplier before calling, ordering or paying.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/suppliers/{id}` | Contact, `leadTimeDays`, `paymentTermsDays`, `due`, `portalStatus`, `openPurchaseOrders` and `products[]` with `buyingPrice`. |
| GET | `/api/v1/purchase-orders` | The orders of this supplier with status, dates, pieces and amounts. |

## On this screen
- New order → WM-10 with the supplier filled in
- Order row → WM-14
- Portal label → SU-04 when the supplier is not invited yet

## States
- **Empty:** No orders: “You have not ordered from Fresh Foods yet.”
- **Loading:** Name first, orders after.
- **Error:** Message and Try again.
- **Permission denied:** 404 for a supplier of another company.
- **Role difference:** Owner and manager. Inviting is for the owner.

## The four variations
1. **Overview** — Four numbers, the orders, and the contact beside them.
2. **What we buy there** — A fixed contact panel at the left. The page is their five products, with an order button on each.
3. **Promises on a time line** — Each order from the day it was sent to the day it came, against the day it was wanted.
4. **What we owe** — The debt leads, with the deliveries that make it grow.

## Open questions
- Due date of the debt (18 January). **Taken:** worked out from the receiving day and `paymentTermsDays`. ⚠ the contract has no due date for supplier debts.
- Paying a supplier (RCV-11, P1). **Taken:** ⚠ no endpoint, so no Pay button is drawn.
- Pieces on the way for each product (variation 2). **Taken:** added up from the open orders on the page.
