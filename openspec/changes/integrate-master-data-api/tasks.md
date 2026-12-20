## 1. Products

- [x] 1.1 Rewrite `products.types.ts` from `mock-data/api/products.json` and `products.detail.json`
- [x] 1.2 Add `products.service.ts` + hooks (list, detail, lookup, categories, create, update, deactivate)
- [x] 1.3 Update products table, detail and form fields to the new names; prices use `money.ts`
- [x] 1.4 Remove the `products.demo.ts` import

## 2. Warehouses

- [x] 2.1 Rewrite `warehouses.types.ts` from `warehouses.json`, `warehouses.detail.json`, `warehouses.map.json`, `shelves.detail.json`
- [x] 2.2 Add service + hooks (list, detail, map, shelf, create, update, add zone/rack/shelf)
- [x] 2.3 Update warehouses list and `[warehouseId]` map page; remove `warehouses.demo.ts`

## 3. Suppliers

- [x] 3.1 Rewrite `suppliers.types.ts` from `suppliers.json`, `suppliers.detail.json`, `suppliers.payables.json`
- [x] 3.2 Add service + hooks (list, detail, payables with cursor, create, update, invite, record payment with Idempotency-Key)
- [x] 3.3 Update suppliers list and `[supplierId]` page; remove `suppliers.demo.ts` and `supplier-ledger.demo.ts`

## 4. Customers (shops)

- [x] 4.1 Rewrite `shops.types.ts` from `shops.json` and `shops.detail.json`
- [x] 4.2 Add service + hooks (list, detail, create, update, credit terms)
- [x] 4.3 Update customers list and `[shopId]` page; remove `shops.demo.ts`

## 5. Data-mapping fixes

- [x] 5.1 Product form: `sku` (empty means generated) and `barcode` fields (DM-43)
- [ ] 5.2 Opening stock lines get a unit cost column (F16) — NOT DONE: the opening stock screen is not on this branch, it comes with `products-inventory/from-asif`; do it in `integrate-stock-and-purchasing-api`
- [x] 5.3 Shop due shown from one signed `balanceDue` (DM-47)
- [x] 5.4 Add-shop action checks `canAddShops` (F6)
- [x] 5.5 Supplier payment methods follow `payment_method`; remove `Cheque` unless the backend team adds it

## 6. Checks

- [ ] 6.1 Check each page with mocks on: loading, empty (`products.empty.json`), 403, 404 and 422 states — PARTLY: list, detail and the main mutation of each module were checked; the mock has no switch to force 403/404/422
- [x] 6.2 Record the four contracts in `.ai/memory/backend-sync.md`
- [x] 6.3 Run `npm run lint` and `npm run build`
