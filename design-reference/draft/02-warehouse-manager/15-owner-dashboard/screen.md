# WM-15 — Owner dashboard
**Group:** 02-warehouse-manager · **Role:** Owner · **Flow:** F18, steps 1–2
**Existing route:** src/app/(company)/workspace/[companySlug]/dashboard

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Know in half a minute how the business stands and what needs the owner.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/dashboard` | `stockValue`, `shopDue`, `supplierDue`, `salesLast30Days`, `counts`, `stockFlow[]` for seven days, `warehouses[]`, `recentMovements[]`. |
| GET | `/api/v1/purchase-orders` | The two waiting orders with supplier and amount, `status=WAITING_FOR_APPROVAL`. |

## On this screen
- Late deliveries: `counts.lateArrivals`
- Low stock: `counts.lowStock`. Names: `GET /products?stock=low`
- Expiring and expired: `counts.batchesExpiringSoon`, `counts.batchesExpired`
- Overdue shops: `GET /shops`, because the dashboard only has the total
- Sales in 30 days is what the system counts as delivered

## States
- **Empty:** A new company sees the setup steps of CO-08, not zeros.
- **Loading:** Labels show, numbers are grey.
- **Error:** Each card fails alone, with Try again.
- **Permission denied:** A manager gets WM-16 on the same address.
- **Role difference:** The warehouse choice at the top filters everything.

## The four variations
1. **Totals, chart, waiting** — Four totals, a week of pieces in and out, and what needs approval beside it. Warehouses and low stock below.
2. **Morning list** — No chart. Five sentences in order of urgency, each with one button. Money and warehouses stay at the side.
3. **One big number** — The value of the stock leads on a dark band with the three other amounts under it. Then the week and the approvals.
4. **Tiles** — Nine tiles of different sizes. The pink one always holds what waits for Shakil.

## Open questions
- The dashboard has no “overdue” total, only `shopDue`. **Taken:** the number of overdue shops is counted from the shop list.
- Is stock value in or without VAT, and does it include quarantine? **Taken:** without quarantine, at buying price, as F18 says.
