## 1. Inventory and ledger

- [x] 1.1 Types from `inventory.json`, `inventory.product.json`, `stock-movements.json`, `batches.json`; replace `TMovementType` with the 12 `movement_type` values and one label map
- [x] 1.2 `inventory.service.ts` + hooks; stock movements use cursor paging with "load more"
- [x] 1.3 Batch block/unblock actions with confirm dialog and 409 handling
- [x] 1.4 Point the inventory, movements and product detail screens at the hooks; remove `inventory.demo.ts`

## 2. Purchase orders

- [x] 2.1 Rewrite `purchase-orders.types.ts` from `purchase-orders.json`, `purchase-orders.detail*.json`, `reorder-suggestions*.json`
- [x] 2.2 Service + hooks for list, detail, reorder suggestions, create and every status action
- [x] 2.3 One status label map from uppercase values; update list tabs, detail page and create form
- [x] 2.4 Approval over limit shows `APPROVAL_LIMIT_EXCEEDED`; remove `purchase-orders.demo.ts`

## 3. Receiving and putaway

- [x] 3.1 Types from `receiving.json`, `receipts.detail.json`, `putaways.json`
- [x] 3.2 Receipt form sends contract lines with an `Idempotency-Key` per submit
- [x] 3.3 Putaway form sends `{ stockBalanceId, shelfId, quantity }` lines
- [x] 3.4 Remove `receiving.demo.ts` and `putaway.demo.ts`

## 4. Data-mapping fixes

- [x] 4.1 Label the PO form date "Requested" and show the promised date separately (F7)
- [x] 4.2 Add the record-phone-answer dialog (F8)
- [x] 4.3 Read the approval limit from `/me` permissions (F9)
- [x] 4.4 Add Declined and Closed tabs and the Waiting for approval timeline step (F18)
- [x] 4.5 Show reservations in their own block, not as ledger rows (F19)
- [x] 4.6 Optional: allow split receiving lines (F11)

## 5. Checks

- [x] 5.1 Walk PO-1046 (received with damage) through list, detail and receiving with mocks on
- [x] 5.2 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`
