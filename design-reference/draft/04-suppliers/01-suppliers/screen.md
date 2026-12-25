# SU-01 — Suppliers
**Group:** 04-suppliers · **Role:** Owner, Manager · **Flow:** F6, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/suppliers

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find a supplier, call them, or see what the company owes them.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/suppliers` | `name`, `contactPerson`, `phone`, `city`, `leadTimeDays`, `paymentTermsDays`, `due`, `openPurchaseOrders`, `portalStatus`, `isActive`. Filters `owing` and `access`, and `search`. |

## On this screen
- Row → SU-03
- New supplier → SU-02
- Order → WM-10
- Answers: ACTIVE = uses the portal, INVITED, NONE = by phone

## States
- **Empty:** “No suppliers yet. Add the first one to order goods.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Warehouse staff do not have this page.
- **Role difference:** Owner and manager see the same list.

## The four variations
1. **Table** — Person, phone, delivery days, debt and whether they answer online or by phone.
2. **Who we owe** — Sorted by debt with a bar for each supplier. New debt of today beside it.
3. **Cards** — One card for each supplier with what they sell. A call is one tap away.
4. **List and detail** — The list stays at the left while Fresh Foods is open.

## Open questions
- Sorting by debt (variation 2). **Taken:** ⚠ the contract sorts only by name and date. The page can sort one loaded page itself.
- The total of all debts. **Taken:** ⚠ not in the answer. It is the sum of all pages.
- Products on the card (variations 3 and 4). **Taken:** the list gives only `productCount`; the products come from `GET /suppliers/{id}`.
