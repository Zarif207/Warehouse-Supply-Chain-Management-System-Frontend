## Why

Sales orders, picking, packing, dispatch, invoices, shop payments and returns are the largest group of demo pages (`sales-orders.demo.ts` alone is used by six files). Their demo types flatten linked records, use lowercase statuses and float money, and the dispatch page shows the delivery code in plain text, which the backend will never return.

## What Changes

- **Sales orders** (`GET /sales-orders`, `GET /sales-orders/{id}`, `POST /sales-orders`, `confirm`, `cancel`, `deliveries`; change or reduce is API-13-2): `number` -> `soNumber`; `shopName`/`warehouseName` -> `shop`/`warehouse` refs; totals -> `subtotalAmount`, `discountAmount`, `totalAmount`, `amountPaid`, `paymentStatus`; statuses -> uppercase (`PENDING`, `CONFIRMED`, `PARTLY_DELIVERED`, ...). Confirm over credit limit sends `creditOverrideReason`.
- **Picking and packing** (`GET /pick-lists`, `POST /sales-orders/{id}/start-picking`, `POST /pick-lines/{id}/pick`, `GET /sales-orders/{id}/packing`, `POST /sales-orders/{id}/pack`).
- **Dispatch** (`GET /deliveries`, `POST /deliveries/{id}/dispatch|complete|fail|retry`): delivery statuses `ASSIGNED`, `OUT`, `DELIVERED`, `PARTLY_DELIVERED`, `FAILED`; remove the stored plain `deliveryCode`. Complete sends an `Idempotency-Key`. Missing: link and code (API-15-3), code check, part of the goods and override (API-15-4), bring back (API-15-5).
- **Invoices** (`GET /invoices`, `GET /invoices/{id}`; the browser prints and saves the PDF; payment state is API-14-1): `version` -> `revisionNo` + `isCurrent`; money fields renamed to `*Amount`.
- **Shop payments** (`GET /shops/{id}/payments`, `POST /shops/{id}/payments`). Missing: correct a payment (API-14-2), hand in (API-14-3), who carries money (API-17-1).
- **Returns and quarantine**: missing, API-16-4 and API-16-5. The old decisions `put_back`/`dispose`/`off_due` follow the names of those entries.
- Fixes where the older screens differ from the PRD (the PRD wins):
  - F1: confirming over the credit limit asks for a reason.
  - F2: the order form gets discount inputs and a price override for managers.
  - F3: payment status shows four states (three stored plus derived Overdue).
  - F4: returns at delivery are itemised per product with a reason from the enum.
  - F5: delivery payment asks for a method.
  - F10: "Ships from" is locked to the SR's assigned warehouse.
  - F12: the return form drops the "take off due / add to balance" choice; the backend decides.
  - F17: order status labels follow the PRD names, not "Reserved", "Shipped", "On the way".

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 18 of the 99:

- **Module 13, Sales orders:** 13.1 Sales orders; 13.2 New sales order; 13.3 Pending sales order; 13.4 Confirm and reserve stock; 13.5 Delivered order
- **Module 14, Invoices and payments:** 14.1 Invoices; 14.2 Invoice; 14.3 Record a payment and split it; 14.4 Shop ledger: bills and payments
- **Module 15, Picking, packing and delivery:** 15.2 Orders to pick; 15.3 Pick an order; 15.4 Pack an order; 15.5 Assign a delivery; 15.6 Dispatch; 15.7 Send the goods out; 15.8 Complete a delivery and take payment; 15.9 Failed delivery and new attempt
- **Module 16, Transfers, counts and returns:** 16.3 Returns and quarantine

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Backend state on 2026-12-25: the backend publishes `openapi.json` with 85 endpoints. The table "Corrections to the older plan text" in design.md lists where this change differed; missing endpoints are in `docs/planning/missing-apis.md`. Mock data is a switch for development only.
- Frontend values with no backend value (see `backend-mapping.md`): delivery status `quarantine` (the order is `RETURNED` or `DELIVERY_FAILED`, the delivery `FAILED`), shop payment state `received` (only `WITH_COLLECTOR` and `HANDED_IN`), packing box type (no field, DM-50).
- Depends on `integrate-master-data-api`.
- Removed after this change: `sales-orders.demo.ts`, `picking.demo.ts`, `dispatch.demo.ts`, `invoices.demo.ts`, `payments.demo.ts`, `returns.demo.ts`, `shop-ledger.demo.ts`.
