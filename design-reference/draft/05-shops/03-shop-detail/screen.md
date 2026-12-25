# SH-03 — Shop detail
**Group:** 05-shops · **Role:** Owner, Manager, Staff · **Flow:** F12, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/customers/[shopId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Know one shop: what it owes, what it bought, how to reach it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/shops/{id}` | `name`, `contactPerson`, `phone`, `address`, `homeWarehouse`, `assignedSr`, `creditLimit`, `paymentTermsDays`, `due`, `addedBy`, `createdAt`. |
| GET | `/api/v1/shops/{id}/payments` | Payments with `method`, `paidOn`, `receivedBy` and `allocations`; bills with `dueDate`. |
| GET | `/api/v1/sales-orders` | The orders of this shop, with `search` = shop name. |

## On this screen
- New order → SH-06
- Record payment → SH-12
- Change credit terms → SH-04
- Bills and payments → SH-13
- Order row → SH-11
- Can still buy = limit − due

## States
- **Empty:** A new shop: “No orders yet. Take the first one.”
- **Loading:** Name first, then the numbers.
- **Error:** Message and Try again. 404: “This shop does not exist.”
- **Permission denied:** Staff get “This shop belongs to another warehouse.”
- **Role difference:** Staff do not see Change for the credit.

## The four variations
1. **Numbers, orders, payments** — Four numbers, then the lists. Contact and terms stand at the right.
2. **Shop front** — The answer first: what the shop owes and by when. The story of the shop below.
3. **Credit as a bar** — The whole limit as one bar. What is used, and what the shop can still buy.
4. **Visit card** — Map, person and phone at the left, everything that happened at the right.

## Open questions
- Orders of one shop. **Taken:** ⚠ `GET /sales-orders` has no filter for a shop. The search by name can also find a second shop with a similar name.
- No endpoint changes the name, phone or address of a shop. **Taken:** ⚠ no endpoint. No edit button is drawn.
- Who set the credit limit, and when (variation 2). **Taken:** ⚠ no endpoint. The shop answer has the limit but not who set it, and there is no activity history (see WM-26).
- Position on the map (variation 4). **Taken:** ⚠ no endpoint. The pin stands in the middle of the area.
- Order the same again (variation 3). **Taken:** opens SH-06 with the lines filled in. It needs no new endpoint.
