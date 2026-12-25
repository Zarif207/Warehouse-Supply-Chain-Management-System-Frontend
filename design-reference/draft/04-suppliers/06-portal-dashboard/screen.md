# SU-06 — Portal home and company picker
**Group:** 04-suppliers · **Role:** Supplier · **Flow:** F18, supplier dashboard; F9, trigger
**Existing route:** src/app/(portal)/portal/dashboard

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See at once if an order waits, what to bring and what is owed.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/portal/dashboard` | `newOrders`, `acceptedOrders` and `due`. |
| GET | `/api/v1/portal/purchase-orders` | The orders shown below the numbers. |
| GET | `/api/v1/me` | Name and `supplierCompanies[]` for the company picker. |
| POST | `/api/v1/me/switch-company` | `companyId`. Everything on the page then belongs to the other company. |

## On this screen
- Answer, Say yes, Say no → SU-08
- See the result → SU-09
- BDT 4,500 → SU-10
- The picker is also at the top left on every portal page

## States
- **Empty:** “No orders yet. City Traders can send you one at any time.”
- **Loading:** Numbers first, orders after.
- **Error:** Message and Try again.
- **Permission denied:** A team member of a company is sent to their own dashboard.
- **Role difference:** Suppliers only. They never see stock, shops or other suppliers.

## The four variations
1. **Numbers and the open question** — Three numbers, then the one order that waits, with yes and no on it.
2. **Customers at the left** — The company picker is part of the page, for people who supply more than one company.
3. **What comes next** — Days in order: bring, answer, get paid.
4. **Answer, bring, get paid** — Three columns for the three things a supplier does.

## Open questions
- Numbers for the other company in the picker. **Taken:** ⚠ the contract gives numbers only for the open company, so no badge is drawn on Meghna Distributors.
- The day City Traders should pay (variation 3). **Taken:** ⚠ payment days are not in the portal answers.
