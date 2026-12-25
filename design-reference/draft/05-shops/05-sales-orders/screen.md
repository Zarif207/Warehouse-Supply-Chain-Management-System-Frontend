# SH-05 — Sales orders
**Group:** 05-shops · **Role:** Owner, Manager, Staff · **Flow:** F13, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/sales-orders

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find an order, and see how far each one is on its way to the shop and to the money.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/sales-orders` | `soNumber`, `shop`, `area`, `status`, `pieces`, `totalAmount`, `amountPaid`, `paymentStatus`, `requestedDeliveryDate`, `enteredBy`, `isOverdue`. Filters `status`, `warehouseId`, `enteredByMemberId`, `due` = today or overdue; `search`; sort by date, number, amount or wanted day. |

## On this screen
- Row or card → SH-07 (pending), SH-08 (to confirm) or SH-11 (delivered)
- New order → SH-06
- To confirm = PENDING; in the warehouse = CONFIRMED, PICKING and PACKED

## States
- **Empty:** “No orders yet. Visit a shop and take the first one.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Not used: every company role has this page.
- **Role difference:** Staff see the orders they entered and those they must pick or deliver (default Q2). The owner sees both warehouses.

## The four variations
1. **Table** — All orders with state, payment and the day the shop wants them. Tabs split the 101 orders.
2. **Board** — One column for each state, so everybody sees where the work stands.
3. **By delivery day** — Pick a day, see what has to reach the shops and how far each order is.
4. **The way of an order** — Seven stops from entered to paid. The dot shows where each order is now.

## Open questions
- Counts on tabs and columns. **Taken:** ⚠ no endpoint gives them. The page asks for each state with `limit=1` and reads `meta.total`.
- Orders for one delivery day (variation 3). **Taken:** ⚠ the contract has no filter for `requestedDeliveryDate`. The page can sort by it and cut the list itself.
- Moving a card with the mouse (variation 2). **Taken:** not possible: each step has its own rules and its own button.
