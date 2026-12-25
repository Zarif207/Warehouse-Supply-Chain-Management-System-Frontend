## Why

Products, warehouses, suppliers and customers (shops) are the records every other workflow points to. Their demo types differ from the backend contract in names, money format and status style, so they must be aligned before orders, stock or payments can be connected.

## What Changes

- **Products** (`GET /products`, `GET /categories`, `GET /products/lookup`, `POST /products`; change and stop selling are API-7-2): `code` -> `sku` + `barcode`; `piecesPerCarton` -> `cartonSize`; `tracksBatches` -> `tracksBatch`; `status: "active"` -> `isActive`; flat `onHand`/`reserved` -> `stock { onHand, reserved, available, quarantined }`; numbers -> decimal strings for prices; add `category` and `mainSupplier` refs.
- **Warehouses** (`GET /warehouses`, `GET /warehouses/{id}`, `GET /warehouses/{id}/map`, create, zones/racks/shelves; one shelf is API-6-1): demo `state`, `pieces`, `racks`, `staffOnShift` -> contract `isActive`, `shelvesTotal`, `shelvesUsed`; map data from the map endpoint.
- **Suppliers** (`GET /suppliers`, `GET /suppliers/{id}`, create, invitations; payments are API-8-2): `usesPortal` -> `portalStatus`; `openOrders` -> `openPurchaseOrders`; `owed`/`paid` -> `due`/`totalPaid`; `deliveryDays` -> `leadTimeDays`; add `paymentTermsDays`, `isActive`.
- **Customers / shops** (`GET /shops`, `GET /shops/{id}`, create, `PATCH /shops/{id}/credit-terms`): `paymentDays` -> `paymentTermsDays`; `salesRep` -> `assignedSr` ref; add `homeWarehouse`, `isOverdue`, `isActive`.
- Each page moves from `*.demo.ts` to a module service + hook; list filters, search and page live in the URL.
- Fixes where the older screens differ from the PRD (the PRD wins):
  - Product `code` becomes a generated `sku` plus an optional `barcode` (DM-43).
  - Shop `due` and `balance` become one signed `balanceDue` (DM-47); assigned SR and home warehouse wait for DM-36 (G3).
  - F16: opening stock has a unit cost; it is its own screen, 3.4 (API-3-1).
  - F6 (shops part): the add-shop button follows `canAddShops`, not the sales rep flag.
- Frontend values with no backend value (see `backend-mapping.md`):
  - Supplier payment method `Cheque` is not in `payment_method` (`CASH`, `BKASH`, `NAGAD`, `BANK_TRANSFER`). The option is removed, or kept only if the backend team adds it.
  - Good and damaged pieces per delivery come from the receipts of `GET /purchase-orders/{id}`.

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 15 of the 99:

- **Module 6, Warehouses and shelves:** 6.1 Warehouses; 6.2 New warehouse; 6.3 Warehouse detail; 6.4 Zones, racks and shelves
- **Module 7, Products:** 7.1 Product catalog; 7.2 New product; 7.3 Product detail
- **Module 8, Suppliers:** 8.1 Suppliers; 8.2 New supplier; 8.3 Supplier detail; 8.4 Invite a supplier to the portal
- **Module 9, Shops:** 9.1 Shops and dues; 9.2 New shop; 9.3 Shop detail; 9.4 Credit limit and payment days

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Backend state on 2026-12-25: the backend publishes `openapi.json` with 85 endpoints. The table "Corrections to the older plan text" in design.md lists where this change differed; missing endpoints are in `docs/planning/missing-apis.md`. Mock data is a switch for development only.
- Depends on `add-api-client-and-env` and `integrate-session-and-company`.
- Hidden fields: buying price is absent for staff and SR responses; the UI must treat it as optional.
- Removed after this change: `products.demo.ts`, `warehouses.demo.ts`, `suppliers.demo.ts`, `supplier-ledger.demo.ts`, `shops.demo.ts`, `shop-ledger.demo.ts` (ledger parts move to the selling change if still used there).
