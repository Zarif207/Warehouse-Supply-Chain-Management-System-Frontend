## Why

The `06. Products & Inventory` card still lists three screens with no page: Batch List, Batch Details and Reorder Planner. The PRD describes them (features 3 and 10) and the design has artboards `Batch.dc.html` and `Planner.dc.html`; openapi.json has none of the endpoints for them; they are API-12-2 to API-12-5 in `docs/planning/missing-apis.md`. Today a batch can only be blocked from the product page and suggestions only appear as four cards above the purchase-order list.

## What Changes

- **Batches** (`/batches`, `/batches/[batchId]`): a searchable list with status and expiry filters, and a detail page with the journey (supplier, receiving, shelves, shops), where the batch is now, the shops that received it, block, unblock (reason required) and the recall email (API-12-4; shops without an email show their phone number).
- **Reorder planner** (`/reorder-planner`, owner and manager): every suggestion (API-12-5) with warehouse and status filters, the working (days left = available / daily sales), an editable quantity and "Create draft purchase order" through the existing purchase-order form.
- Sidebar: "Batches" and "Reorder planner" for owner and manager.

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 3 of the 99:

- **Module 12, Stock, batches and reorder:** 12.4 Batches and expiry; 12.5 Batch detail and recall; 12.6 Reorder planner

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Reuses `reorderSuggestionSchema` and the purchase-order form from `integrate-stock-and-purchasing-api`; adds a batch module.
- `GET /batches` and `GET /reorder-suggestions` do not exist yet. Their filters and fields are written in API-12-2 and API-12-5.
- Every screen has a phone layout; staff have no access to these pages.
