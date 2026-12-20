## Why

Sales orders, picking, packing, dispatch, invoices, shop payments and returns are the largest group of demo pages (`sales-orders.demo.ts` alone is used by six files). Their demo types flatten linked records, use lowercase statuses and float money, and the dispatch page shows the delivery code in plain text, which the backend will never return.

## What Changes

- **Sales orders** (`GET /sales-orders`, `GET /sales-orders/{id}`, `POST /sales-orders`, `confirm`, `reduce`, `cancel`, `deliveries`): `number` -> `soNumber`; `shopName`/`warehouseName` -> `shop`/`warehouse` refs; totals -> `subtotalAmount`, `discountAmount`, `totalAmount`, `amountPaid`, `paymentStatus`; statuses -> uppercase (`PENDING`, `CONFIRMED`, `PARTLY_DELIVERED`, ...). Confirm over credit limit sends `creditOverrideReason`.
- **Picking and packing** (`GET /pick-lists`, `POST /sales-orders/{id}/start-picking`, `POST /pick-lines/{id}/pick|missing`, `GET /sales-orders/{id}/packing`, `POST /sales-orders/{id}/pack`).
- **Dispatch** (`GET /deliveries`, `POST /deliveries/{id}/dispatch|complete|fail|retry|return|override`): statuses -> `ASSIGNED`, `OUT_FOR_DELIVERY`, ...; remove the stored plain `deliveryCode` (no list or detail response has one); per DM-45 (Proposed) and data-mapping G10, the manager can press "Show code again", which calls `POST /deliveries/{id}/reissue-code` and shows the new code once; complete sends `code`, accepted lines and optional payment with `Idempotency-Key`; wrong code shows `codeTriesLeft`.
- **Invoices** (`GET /invoices` (proposed), `GET /invoices/{id}`, `GET /sales-orders/{id}/invoices`, `GET /invoices/{id}/pdf`): `version` -> `revisionNo` + `isCurrent`; money fields renamed to `*Amount`.
- **Shop payments** (`GET /shops/{id}/payments` cursor, `GET /collections`, `POST /shops/{id}/payments`, `POST /shop-payments/{id}/hand-in|reverse`).
- **Returns and quarantine** (`GET /returns`, `GET /quarantine`, `POST /sales-orders/{id}/returns`, `POST /quarantine/{id}/decisions`): demo decisions `put_back`/`dispose`/`off_due` -> contract `disposition` values.
- Frontend fixes listed by the backend in `docs/database/08-frontend-data-mapping.md` (the PRD wins in each):
  - F1: confirming over the credit limit asks for a reason.
  - F2: the order form gets discount inputs and a price override for managers.
  - F3: payment status shows four states (three stored plus derived Overdue).
  - F4: returns at delivery are itemised per product with a reason from the enum.
  - F5: delivery payment asks for a method.
  - F10: "Ships from" is locked to the SR's assigned warehouse.
  - F12: the return form drops the "take off due / add to balance" choice; the backend decides.
  - F17: order status labels follow the PRD names, not "Reserved", "Shipped", "On the way".

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: B18, B19, B20, B21, B22, B23. Not built yet.
- Backend open points that touch this change: `GET /invoices` list is only proposed; delivery code reissue (DM-45 still Proposed); return credit vs bill (Q22); a failed delivery has no order status (Q20).
- Frontend values with no backend value (see `backend-mapping.md`): order status `delivery_failed` (Q20 open: until it is answered the order keeps its backend status and the failure shows from the latest delivery), delivery status `quarantine` (becomes `FAILED` with `failureOutcome: RETURNED_TO_QUARANTINE`), shop payment state `received` (only `WITH_COLLECTOR` and `HANDED_IN`), packing box type (no field, DM-50).
- Depends on `integrate-master-data-api`.
- Removed after this change: `sales-orders.demo.ts`, `picking.demo.ts`, `dispatch.demo.ts`, `invoices.demo.ts`, `payments.demo.ts`, `returns.demo.ts`, `shop-ledger.demo.ts`.
