## Why

Warehouse transfers and stock counts (the `stock-adjustments` page) change stock between shelves and warehouses. The transfers demo uses lowercase statuses and flat product names, and the stock-adjustments page has no service at all, so both need the backend shape before real counts and transfers can run.

## What Changes

- **Transfers** (no endpoint yet: API-16-1, suggestions API-16-2): `number` -> `transferNumber`; `fromWarehouse`/`toWarehouse` strings -> `fromWarehouse`/`toWarehouse` refs; `isSuggested` is removed (suggestions are their own list); `lines` -> `items`; `vehicle` has no backend field and is removed unless the backend team adds it; statuses `draft`, `in_transit`, `received_with_difference` -> uppercase; receive sends good and damaged pieces per item, the missing ones come back as `quantityMissing`.
- **Stock counts** (no endpoint yet: API-16-3): the person who counts gets no expected quantity.
- Fixes where the older screens differ from the PRD (the PRD wins):
  - F14: count scope is one shelf, rack or warehouse; "Reject" on a line becomes "Ask for recount" (`RECOUNT`).

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 2 of the 99:

- **Module 16, Transfers, counts and returns:** 16.1 Transfers between warehouses; 16.2 Stock counts and adjustments

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Backend state on 2026-12-25: the backend publishes `openapi.json` with 85 endpoints. The table "Corrections to the older plan text" in design.md lists where this change differed; missing endpoints are in `docs/planning/missing-apis.md`. Mock data is a switch for development only.
- Depends on `integrate-stock-and-purchasing-api` (shelves, batches, stock balances).
- Removed after this change: `transfers.demo.ts` and any hard-coded rows in `stock-adjustments`.
