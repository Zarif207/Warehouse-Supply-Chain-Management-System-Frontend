## Why

The `06. Products & Inventory` card still lists three screens with no page: Batch List, Batch Details and Reorder Planner. The PRD describes them (features 3 and 10) and the design has artboards `Batch.dc.html` and `Planner.dc.html`; the backend contract already has `/batches`, `/batches/{id}/journey`, `/batches/{id}/recipients`, block, unblock, recalls and `/reorder-suggestions`. Today a batch can only be blocked from the product page and suggestions only appear as four cards above the purchase-order list.

## What Changes

- **Batches** (`/batches`, `/batches/[batchId]`): a searchable list with status and expiry filters, and a detail page with the journey (supplier, receiving, shelves, shops), where the batch is now, the shops that received it, block, unblock (reason required) and the recall email (`POST /batches/{id}/recalls`; shops without an email show their phone number).
- **Reorder planner** (`/reorder-planner`, owner and manager): every suggestion from `GET /reorder-suggestions` with warehouse and status filters, the working (days left = available / daily sales), an editable quantity and "Create draft purchase order" through the existing purchase-order form.
- Sidebar: "Batches" and "Reorder planner" for owner and manager.

## Impact

- Reuses `reorderSuggestionSchema` and the purchase-order form from `integrate-stock-and-purchasing-api`; adds a batch module.
- Assumed: `GET /batches` filters `q`, `status`, `expiry` (`soon`, `expired`); `GET /reorder-suggestions` returns every row (the planner filters by warehouse and status on the client).
- Phone screens for staff are not part of this change.
