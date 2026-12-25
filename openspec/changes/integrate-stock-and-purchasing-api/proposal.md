## Why

Inventory, purchase orders, receiving and putaway run on demo arrays whose statuses are lowercase labels and whose numbers are plain floats. The backend contract uses uppercase statuses, decimal-string money, cursor paging for the stock ledger and idempotent receipt writes, so these pages need to be reshaped before they can show real stock.

## What Changes

- **Inventory** (`GET /inventory`, `GET /inventory/products/{id}`, `GET /stock-movements` with cursor paging; batches are API-12-2 to API-12-4). The inventory and stock-movements screens on `products-inventory/from-asif` (not yet on `development`) still use their own shapes: `TMovementType` becomes the 11 `movementType` values (`OPENING`, `RECEIVE`, `PUTAWAY`, `RELOCATE`, `DISPATCH`, `RETURN_IN`, `DISPOSE`, `RETURN_TO_SUPPLIER`, `TRANSFER_OUT`, `TRANSFER_IN`, `COUNT_ADJUSTMENT`), `reserved` leaves the ledger (F19), `change` -> `quantityDelta`, `by` -> `createdBy`, `place` -> `shelf { code, type }`, and the reference link is built from `referenceType` + `referenceId` + `referenceNumber`.
- **Purchase orders** (`GET /purchase-orders`, `GET /purchase-orders/{id}`, `POST /purchase-orders`, and `submit`, `approve`, `send-back`, `phone-response`, `cancel`, `close`): `number` -> `poNumber`; `supplierName`/`warehouseName` -> `supplier`/`warehouse` refs; `createdOn`/`expectedOn` -> `createdAt`/`requestedDeliveryDate`/`promisedDeliveryDate`; `paid` -> `paidAmount`; statuses `waiting_for_approval` -> `WAITING_FOR_APPROVAL` etc.
- **Receiving and quality check** (`GET /receiving`, `POST /purchase-orders/{id}/receipts` with `Idempotency-Key`): demo `at_dock`/`expected` states -> contract PO status plus `lateDays`; receipt lines send `purchaseOrderItemId`, `quantityGood`, `quantityDamaged`, `batchNumber?`, `expiryDate?`; the shelf comes with `POST /putaways`.
- **Putaway** (`GET /putaways`, `POST /putaways` with lines `{ stockBalanceId, shelfId, quantity }`).
- The board and its list use the status filter; several statuses at once and received pieces are API-10-1.
- Fixes where the older screens differ from the PRD (the PRD wins):
  - F7: the PO form date is labelled "Requested delivery date"; the supplier's promised date is shown separately (DM-44).
  - F8: PO detail gets a "Record phone answer" action (`phone-response`).
  - F9: approval uses the member's own `approvalLimitAmount`, not one global limit.
  - F11 (optional): a receiving line may be split across shelves and batches.
  - F18: Declined and Closed orders can be reached from the list; the timeline includes Waiting for approval.
  - F19: reservations are shown apart from the stock movement ledger (DM-28).

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 15 of the 99:

- **Module 10, Purchase orders:** 10.1 Purchase orders; 10.2 New purchase order; 10.3 Purchase order draft: send for approval; 10.4 Approve or send back; 10.5 Record the supplier’s answer; 10.6 Follow a purchase order and close it
- **Module 11, Receiving and putaway:** 11.1 Arrivals; 11.2 Count a delivery; 11.3 Quality check: batch, expiry, damage; 11.4 Goods receipt; 11.5 Waiting for a shelf; 11.6 Put goods on a shelf
- **Module 12, Stock, batches and reorder:** 12.1 Inventory; 12.2 Stock of one product by shelf and batch; 12.3 Stock movements

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Backend state on 2026-12-25: the backend publishes `openapi.json` with 85 endpoints. The table "Corrections to the older plan text" in design.md lists where this change differed; missing endpoints are in `docs/planning/missing-apis.md`. Mock data is a switch for development only.
- Depends on `integrate-master-data-api`.
- Removed after this change: `purchase-orders.demo.ts`, `receiving.demo.ts`, `putaway.demo.ts` and, once merged, `inventory.demo.ts`.
