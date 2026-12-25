# SH-01 — Shops and dues
**Group:** 05-shops · **Role:** Owner, Manager, Staff · **Flow:** F12, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/customers

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See which shops owe money, who is late, and how much each shop may still buy.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/shops` | `name`, `contactPerson`, `phone`, `area`, `assignedSr`, `creditLimit`, `due`, `balance`, `oldestUnpaidDays`, `isOverdue`. Filter `dues` = due, overdue, over, balance; `search`; sort by name, date or `balanceDue`. |

## On this screen
- Row or card → SH-03
- New shop → SH-02
- Credit used = `due` ÷ `creditLimit`; can still buy = limit − `due`
- Late = `isOverdue`. “Paid too much” = `balance` above 0

## States
- **Empty:** “No shops yet. Add the first shop to take an order.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Not used: every company role has this page.
- **Role difference:** Staff see only the shops of their own warehouse (default Q3). Owner sees both warehouses.

## The four variations
1. **Table** — Each shop with the credit in use, the debt and who sells to it. Karim Store owes nothing.
2. **When it is due** — The same money by day: late, today, next 7 days and later. Call from the left.
3. **Credit rings** — A ring shows how much of the limit is used, and how much the shop can still buy.
4. **By salesperson** — One column for each person who sells, with their shops and what they still have to collect.

## Open questions
- Due dates for each shop (variation 2). **Taken:** the list gives only `oldestUnpaidDays`. The dates come from `GET /sales-orders?due=…` or the ledger of each shop. ⚠ no endpoint gives them for all shops at once.
- Totals of all shops. **Taken:** ⚠ not in the answer. Each total is the sum of all pages.
- Filter by salesperson (variation 4). **Taken:** ⚠ the contract has no filter for it. The page groups `assignedSr` itself.
