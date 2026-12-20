## Why

Inventory, purchase orders, receiving and putaway run on demo arrays whose statuses are lowercase labels and whose numbers are plain floats. The backend contract uses uppercase statuses, decimal-string money, cursor paging for the stock ledger and idempotent receipt writes, so these pages need to be reshaped before they can show real stock.

## What Changes

- **Inventory** (`GET /inventory`, `GET /inventory/products/{id}`, `GET /stock-movements` with cursor paging, `GET /batches`, `POST /batches/{id}/block|unblock`). The inventory and stock-movements screens on `products-inventory/from-asif` (not yet on `development`) still use their own shapes: `TMovementType` becomes the 12 `movement_type` values (`OPENING`, `RECEIVE`, `PUTAWAY`, `RELOCATE`, `DISPATCH`, `RETURN_IN`, `PUT_BACK`, `DISPOSE`, `RETURN_TO_SUPPLIER`, `TRANSFER_OUT`, `TRANSFER_IN`, `COUNT_ADJUSTMENT`), `reserved` leaves the ledger (F19), `change` -> `quantityDelta`, `by` -> `createdBy`, `place` -> `shelf { code, type }`, and the reference link is built from `referenceType` + `referenceId` + `referenceNumber`.
- **Purchase orders** (`GET /purchase-orders`, `GET /purchase-orders/{id}`, `GET /reorder-suggestions`, `POST /purchase-orders`, and `submit`, `approve`, `send-back`, `phone-response`, `cancel`, `close`): `number` -> `poNumber`; `supplierName`/`warehouseName` -> `supplier`/`warehouse` refs; `createdOn`/`expectedOn` -> `createdAt`/`requestedDeliveryDate`/`promisedDeliveryDate`; `paid` -> `paidAmount`; statuses `waiting_for_approval` -> `WAITING_FOR_APPROVAL` etc.
- **Receiving and quality check** (`GET /receiving`, `POST /purchase-orders/{id}/receipts` with `Idempotency-Key`): demo `at_dock`/`expected` states -> contract PO status plus `lateDays`; receipt lines send `purchaseOrderItemId`, `quantityGood`, `quantityDamaged`, `batchNumber?`, `expiryDate?`, `putawayShelfId?`.
- **Putaway** (`GET /putaways`, `POST /putaways` with lines `{ stockBalanceId, shelfId, quantity }`).
- Status tabs show counts only after the backend adds `GET /purchase-orders/counts` (open point 3 in the backend contract plan); until then tabs show no count.
- Frontend fixes listed by the backend in `docs/database/08-frontend-data-mapping.md` (the PRD wins in each):
  - F7: the PO form date is labelled "Requested delivery date"; the supplier's promised date is shown separately (DM-44).
  - F8: PO detail gets a "Record phone answer" action (`phone-response`).
  - F9: approval uses the member's own `approvalLimitAmount`, not one global limit.
  - F11 (optional): a receiving line may be split across shelves and batches.
  - F18: PO tabs include Declined and Closed; the timeline includes Waiting for approval.
  - F19: reservations are shown apart from the stock movement ledger (DM-28).

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: B10 inventory, B14 purchase orders, B17 receiving, B16 supplier payables, B24 batches. Not built yet; run on mock data.
- Depends on `integrate-master-data-api`.
- Removed after this change: `purchase-orders.demo.ts`, `receiving.demo.ts`, `putaway.demo.ts` and, once merged, `inventory.demo.ts`.
- Open questions noted in `mock-data/commands/*` with a `note` (Q numbers) may change receipt and approval bodies.
