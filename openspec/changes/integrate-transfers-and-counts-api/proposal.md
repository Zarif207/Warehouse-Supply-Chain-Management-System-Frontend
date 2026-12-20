## Why

Warehouse transfers and stock counts (the `stock-adjustments` page) change stock between shelves and warehouses. The transfers demo uses lowercase statuses and flat product names, and the stock-adjustments page has no service at all, so both need the backend shape before real counts and transfers can run.

## What Changes

- **Transfers** (`GET /transfers`, `GET /transfers/{id}`, `GET /transfers/suggestions`, `POST /transfers`, `POST /transfers/{id}/send`, `POST /transfers/{id}/receive`): `number` -> `transferNumber`; `fromWarehouse`/`toWarehouse` strings -> `fromWarehouse`/`toWarehouse` refs; `isSuggested` -> `source` (`MANUAL`, `SUGGESTION`); `lines` -> `items`; `vehicle` has no backend field and is removed unless the backend team adds it; statuses `draft`, `in_transit`, `received_with_difference` -> uppercase; receive sends good, damaged and missing per item; `differenceValue` from the backend.
- **Stock counts** (`GET /stock-counts`, `GET /stock-counts/{id}`, `POST /stock-counts`, `PATCH /stock-counts/{id}/lines`, `POST /stock-counts/{id}/submit`): the staff view uses `stock-counts.detail-staff.json` (no expected quantity shown to staff).
- Frontend fixes listed by the backend in `docs/database/08-frontend-data-mapping.md` (the PRD wins in each):
  - F14: count scope is one shelf, rack, zone or warehouse; "Reject" on a line becomes "Ask for recount" (`RECOUNT`).

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: B25 transfers, B26 stock counts. Not built yet.
- Depends on `integrate-stock-and-purchasing-api` (shelves, batches, stock balances).
- Removed after this change: `transfers.demo.ts` and any hard-coded rows in `stock-adjustments`.
