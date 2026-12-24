## 1. Batches

- [x] 1.1 Types from `batches.json`, `batches.journey.json`, `batches.recipients.json`, `batches.block.json`, `batches.recall.json`
- [x] 1.2 Service + hooks for list, journey, recipients, block, unblock, recall
- [x] 1.3 `/batches` list with search, status and expiry filters
- [x] 1.4 `/batches/[batchId]` with journey, locations, recipients, block and unblock dialogs and the recall email

## 2. Reorder planner

- [x] 2.1 One query that reads every page of `GET /reorder-suggestions`; the sums on top are counted on the client
- [x] 2.2 `/reorder-planner` table with warehouse and status filters
- [x] 2.3 Detail panel with the working and an editable quantity; "Create draft purchase order" opens the purchase-order form with that quantity

## 3. Shell

- [x] 3.1 Sidebar items "Batches" and "Reorder planner" for owner and manager

## 4. Checks

- [x] 4.1 Walk both pages as owner and manager with mocks; staff sees access denied
- [x] 4.2 Run lint, tsc and build
