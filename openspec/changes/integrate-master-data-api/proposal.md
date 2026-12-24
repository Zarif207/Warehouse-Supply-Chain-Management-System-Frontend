## Why

Products, warehouses, suppliers and customers (shops) are the records every other workflow points to. Their demo types differ from the backend contract in names, money format and status style, so they must be aligned before orders, stock or payments can be connected.

## What Changes

- **Products** (`GET /products`, `GET /categories`, `GET /products/lookup`, `POST /products`, `PATCH /products/{id}`, `POST /products/{id}/deactivate`): `code` -> `sku` + `barcode`; `piecesPerCarton` -> `cartonSize`; `tracksBatches` -> `tracksBatch`; `status: "active"` -> `isActive`; flat `onHand`/`reserved` -> `stock { onHand, reserved, available, quarantined }`; numbers -> decimal strings for prices; add `category` and `mainSupplier` refs.
- **Warehouses** (`GET /warehouses`, `GET /warehouses/{id}`, `GET /warehouses/{id}/map`, `GET /shelves/{id}`, create/update, zones/racks/shelves): demo `state`, `pieces`, `racks`, `staffOnShift` -> contract `isActive`, `shelvesTotal`, `shelvesUsed`; map data from the map endpoint.
- **Suppliers** (`GET /suppliers`, `GET /suppliers/{id}`, `GET /suppliers/{id}/payables`, create/update, invitations, payments): `usesPortal` -> `portalStatus`; `openOrders` -> `openPurchaseOrders`; `owed`/`paid` -> `due`/`totalPaid`; `deliveryDays` -> `leadTimeDays`; add `paymentTermsDays`, `isActive`. Ledger uses cursor paging.
- **Customers / shops** (`GET /shops`, `GET /shops/{id}`, create/update, `PATCH /shops/{id}/credit-terms`): `paymentDays` -> `paymentTermsDays`; `salesRep` -> `assignedSr` ref; add `homeWarehouse`, `isOverdue`, `isActive`.
- Each page moves from `*.demo.ts` to a module service + hook; list filters, search and page live in the URL.
- Frontend fixes listed by the backend in `docs/database/08-frontend-data-mapping.md` (the PRD wins in each):
  - Product `code` becomes a generated `sku` plus an optional `barcode` (DM-43).
  - Shop `due` and `balance` become one signed `balanceDue` (DM-47); assigned SR and home warehouse wait for DM-36 (G3).
  - F16: opening stock lines on the product form get a buying price (unit cost) column.
  - F6 (shops part): the add-shop button follows `canAddShops`, not the sales rep flag.
- Frontend values with no backend value (see `backend-mapping.md`):
  - Supplier payment method `Cheque` is not in `payment_method` (`CASH`, `BKASH`, `NAGAD`, `BANK_TRANSFER`). The option is removed, or kept only if the backend team adds it.
  - Supplier ledger deliveries come from `receipts[]` (`grnNumber`, `goodValue`); good, damaged and missing per delivery come from the receipt detail.

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: B05, B07, B08, B09. Not built yet; pages run on `mock-data/api/*` through the mock switch.
- Depends on `add-api-client-and-env` and `integrate-session-and-company`.
- Hidden fields: buying price is absent for staff and SR responses; the UI must treat it as optional.
- Removed after this change: `products.demo.ts`, `warehouses.demo.ts`, `suppliers.demo.ts`, `supplier-ledger.demo.ts`, `shops.demo.ts`, `shop-ledger.demo.ts` (ledger parts move to the selling change if still used there).
