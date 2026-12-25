# Frontend demo data -> backend endpoint map

Checked on 2026-12-25 against the backend's `openapi.json` (85 endpoints). Paths start with `/api/v1`. "API-x-y" is an entry of `docs/planning/missing-apis.md`: the endpoint does not exist yet.

Which screen uses which endpoint and field is written per screen in `openspec/changes/<change>/screens/`. This file only maps the old demo files.

| Frontend demo file | Page(s) | Backend endpoint(s) | Main mismatches | Change |
|---|---|---|---|---|
| `workspace-shell/workspace-session.ts` | all company pages | `GET /me`, `POST /me/switch-company` | one fake company; lowercase roles vs `OWNER/MANAGER/STAFF` + `isSalesRep` flag; slug in URL vs company from session; no unread count exists; no unread count exists | integrate-session-and-company |
| (none) login, forgot-password, register-company | public | `/api/v1/auth/*`, for example `POST /auth/sign-in/email` | forms submit nowhere | integrate-session-and-company |
| `products.demo.ts` | products, product detail | `GET/POST /products`, `GET /products/{id}`, `GET /products/lookup`, `GET/POST /categories`; missing: change and stop selling (API-7-2), category filter (API-7-1) | `code` vs `sku`+`barcode`; `piecesPerCarton` vs `cartonSize`; `tracksBatches` vs `tracksBatch`; `status` vs `isActive`; flat stock vs `stock{}`; number vs decimal string | integrate-master-data-api |
| `warehouses.demo.ts` | warehouses, warehouse map | `GET/POST /warehouses`, `GET /warehouses/{id}`, `/warehouses/{id}/map`, `POST` zones, racks, shelves; missing: one shelf (API-6-1), delete a shelf (API-6-2) | `state`, `pieces`, `racks`, `staffOnShift` vs `isActive`, `shelvesTotal`, `shelvesUsed` | integrate-master-data-api |
| `suppliers.demo.ts`, `supplier-ledger.demo.ts` | suppliers, supplier detail | `GET/POST /suppliers`, `GET /suppliers/{id}`, `POST /suppliers/{id}/invitations`; missing: payments (API-8-2) | `usesPortal` vs `portalStatus`; `openOrders` vs `openPurchaseOrders`; `owed/paid` vs `due/totalPaid`; `deliveryDays` vs `leadTimeDays`; deliveries vs `receipts[]`; payment method `Cheque` has no backend value (`CASH`, `BKASH`, `NAGAD`, `BANK_TRANSFER` only) | integrate-master-data-api |
| `shops.demo.ts`, `shop-ledger.demo.ts` | customers, shop detail, payment | `GET/POST /shops`, `GET /shops/{id}`, `PATCH /shops/{id}/credit-terms`, `GET/POST /shops/{id}/payments`; missing: API-14-2, API-14-3, API-17-1 | `paymentDays` vs `paymentTermsDays`; `salesRep` vs `assignedSr`; missing `homeWarehouse`, `isOverdue`; ledger text `entries` vs `bills[]`, `payments[]`, `returns[]`; payment state `received` has no backend value (`WITH_COLLECTOR`, `HANDED_IN` only) | master-data / sales-fulfillment |
| `inventory.demo.ts` (only on `products-inventory/from-asif`) | inventory, stock movements | `GET /inventory`, `GET /inventory/products/{productId}`, `GET /stock-movements` (cursor); missing: movement filters (API-12-1), batches (API-12-2 to API-12-4) | lowercase `TMovementType` vs the 11 `movementType` values (a reservation is not a movement); `warehouseName` vs `warehouse` ref; `change` vs `quantityDelta`; `by` vs `createdBy`; `place` vs `shelf { code, type }` | integrate-stock-and-purchasing-api |
| `purchase-orders.demo.ts` | purchase orders, PO detail | `GET/POST /purchase-orders`, `GET/PATCH /purchase-orders/{id}`, `submit`, `approve`, `send-back`, `phone-response`, `cancel`, `close`; missing: API-10-1, suggestions (API-12-5) | `number` vs `poNumber`; names vs refs; `createdOn/expectedOn` vs dates; lowercase vs uppercase status | integrate-stock-and-purchasing-api |
| `receiving.demo.ts`, `putaway.demo.ts` | receiving, quality inspection, putaway | `GET /receiving`, `POST /purchase-orders/{id}/receipts`, `GET/POST /putaways` | `at_dock/expected` vs PO status + `lateDays`; receipt line names | integrate-stock-and-purchasing-api |
| `sales-orders.demo.ts` | sales orders, SO detail | `GET/POST /sales-orders`, `GET /sales-orders/{id}`, `confirm`, `cancel`, `POST /sales-orders/{id}/deliveries`; missing: API-13-1, API-13-2 | `number` vs `soNumber`; flat shop fields vs `shop` ref; money names; uppercase status, with `DELIVERY_FAILED` and `RETURNED` | integrate-sales-fulfillment-api |
| `picking.demo.ts` | picking, packing | `GET /pick-lists`, `POST /sales-orders/{id}/start-picking`, `POST /pick-lines/{id}/pick`, `GET /sales-orders/{id}/packing`, `POST /sales-orders/{id}/pack`; missing: API-15-1, API-15-2 | `todo/picked` vs `pickedQuantity`/`pickedAt`; grouped orders vs per-line rows; packing box type has no field (DM-50 drops it) | integrate-sales-fulfillment-api |
| `dispatch.demo.ts` | dispatch | `GET /deliveries`, `dispatch`, `complete`, `fail`, `retry`; missing: API-15-3 to API-15-5 | no response carries the code; `ready/out` vs `ASSIGNED/OUT`; `quarantine` is not a delivery status; order status comes in `orderStatus` | integrate-sales-fulfillment-api |
| `invoices.demo.ts` | invoices, invoice detail | `GET /invoices`, `GET /invoices/{id}`; missing: payment state (API-14-1). The browser saves the PDF | `version` vs `revisionNo`+`isCurrent`; money names | integrate-sales-fulfillment-api |
| `payments.demo.ts` | shop payment | `POST /shops/{id}/payments`; missing: API-14-2, API-14-3 | needs `Idempotency-Key` | integrate-sales-fulfillment-api |
| `returns.demo.ts` | returns | missing: API-16-4, API-16-5 | `put_back/dispose` vs `PUT_BACK`, `DISPOSE`, `RETURN_TO_SUPPLIER`; `off_due` is gone | integrate-sales-fulfillment-api |
| `transfers.demo.ts` | transfers | missing: API-16-1, API-16-2 | `number` vs `transferNumber`; `fromWarehouse`/`toWarehouse` strings vs refs; `isSuggested` has no backend field; `lines` vs `items`; uppercase status; `vehicle` has no backend field | integrate-transfers-and-counts-api |
| (none) | stock-adjustments | missing: API-16-3 | page has no data layer yet | integrate-transfers-and-counts-api |
| `dashboard.demo.ts` | dashboard | `GET /dashboard`, one endpoint for all roles | one answer whose fields depend on the role | integrate-workspace-insights-api |
| (none) | my-tasks, alerts | `GET /tasks`; missing: alerts (API-17-2) | hard-coded in sections | integrate-workspace-insights-api |
| `reports.demo.ts` | reports | missing: API-17-3 | | integrate-workspace-insights-api |
| `employees.demo.ts` | employees | `GET /members`, `POST /members/invitations`, `POST /members/invitations/{id}/resend`; missing: API-4-1 | `warehouseIds` vs `warehouses`; `takeSalesOrders` vs `isSalesRep`; `approvePurchaseOrders/approvalLimit` vs `canApprovePo/approvalLimitAmount`; `lastActive` vs `lastActiveAt`; `GET /members` also returns the `OWNER` row, which `TEmployeeRole` (`manager`, `staff`) cannot hold | integrate-workspace-insights-api |
| `settings.demo.ts` | settings, subscription | missing: API-5-1, API-5-2, API-5-3 | subscription `trial/active/ended` vs `TRIAL`, `ACTIVE`, `PAST_DUE`, `ENDED`, `CANCELLED`; `planId` vs `plan` object; usage from `warehousesUsed` and `usersUsed` | integrate-workspace-insights-api |
| (none) | ai-assistant | missing: API-17-5 | | integrate-workspace-insights-api |
| `platform/*.demo.ts` (4 files) | platform dashboard, companies, plans | `GET /platform/dashboard`, `GET /platform/companies`, `GET /health/live`, `GET /health/ready`; missing: API-19-1 to API-19-5 | company `status: ended` is not a `company_status` value (`ACTIVE`, `SUSPENDED`); an ended trial comes from `subscriptionStatus`; `ownerName/ownerEmail` vs `owner { name, email }`; `joinedOn` vs `createdAt` | integrate-platform-and-portal-api |
| `portal.demo.ts` | supplier portal | `GET /portal/dashboard`, `GET /portal/purchase-orders`, `GET /portal/purchase-orders/{id}`, `accept`, `decline`; missing: API-18-1, API-18-2 | the companies of a supplier are `supplierCompanies` in `GET /me` | integrate-platform-and-portal-api |
| `shared/plans/plans.demo.ts` | landing, pricing | missing: API-5-3 | `id: "starter"` vs real id + `code: STARTER`; `price` vs `monthlyPrice` (decimal string); `warehouses/users` vs `warehousesLimit/usersLimit`; `blurb`, `highlights`, `popular` stay UI-only | integrate-platform-and-portal-api |

## Endpoints that do not exist yet

All of them, with fields, roles and errors, are in `docs/planning/missing-apis.md`. What the PRD names but no chosen screen shows is at the end of that file.

## Frontend values with no backend value

Each one is removed from the UI or raised with the backend team; none is invented in a request.

| Frontend value | Where | Backend | Change |
|---|---|---|---|
| Payment method `Cheque` | `suppliers.types.ts` | `payment_method`: `CASH`, `BKASH`, `NAGAD`, `BANK_TRANSFER` | integrate-master-data-api |
| Payment state `received` | `shops.types.ts` | `collection_status`: `WITH_COLLECTOR`, `HANDED_IN` | integrate-sales-fulfillment-api |
| Delivery status `quarantine` | `dispatch.types.ts` | `FAILED`; the order is `DELIVERY_FAILED` or `RETURNED` | integrate-sales-fulfillment-api |
| Box type | `picking.types.ts` | no field (DM-50) | integrate-sales-fulfillment-api |
| Transfer `vehicle` | `transfers.types.ts` | no field | integrate-transfers-and-counts-api |
| Movement type `reserved` | `inventory.types.ts` | not a `movement_type` (DM-28) | integrate-stock-and-purchasing-api |
| Company status `ended` | `platform/companies/companies.types.ts` | `company_status`: `ACTIVE`, `SUSPENDED` | integrate-platform-and-portal-api |
| Role list without owner | `employees.types.ts` | `member_role` includes `OWNER` | integrate-workspace-insights-api |
