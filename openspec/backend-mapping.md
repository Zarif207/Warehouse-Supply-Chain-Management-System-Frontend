# Frontend demo data -> backend endpoint map

Snapshot of 2026-12-20. Backend `main` is a NestJS skeleton (port 5000, prefix `/api/v1`) with **no business endpoint built yet**. The contract today is the draft in backend `docs/api/README.md` (branch `chore/openspec-setup`) and `mock-data/` in this repo. Re-check this file against `openapi/openapi.json` once the backend publishes it.

Also read backend `docs/database/08-frontend-data-mapping.md`: it maps each screen to its tables, lists frontend-vs-PRD differences F1-F20 (the PRD wins), gaps G1-G11 and the values the API translates. Those F items are folded into the changes below as "Data-mapping fixes" tasks.

| Frontend demo file | Page(s) | Backend endpoint(s) | Main mismatches | Change |
|---|---|---|---|---|
| `workspace-shell/workspace-session.ts` | all company pages | `GET /me`, `POST /me/switch-company`, `GET /notifications/unread-count` | one fake company; lowercase roles vs `OWNER/MANAGER/STAFF` + `isSalesRep` flag; slug in URL vs company from session | integrate-session-and-company |
| (none) login, forgot-password, register-company | public | `/api/auth/*` (Better Auth, cookies) | forms submit nowhere; no mock data for auth | integrate-session-and-company |
| `products.demo.ts` | products, product detail | `GET /products`, `/products/{id}`, `/products/lookup`, `/categories`, create/update/deactivate | `code` vs `sku`+`barcode`; `piecesPerCarton` vs `cartonSize`; `tracksBatches` vs `tracksBatch`; `status` vs `isActive`; flat stock vs `stock{}`; number vs decimal string | integrate-master-data-api |
| `warehouses.demo.ts` | warehouses, warehouse map | `GET /warehouses`, `/warehouses/{id}`, `/warehouses/{id}/map`, `/shelves/{id}` + zone/rack/shelf writes | `state`, `pieces`, `racks`, `staffOnShift` vs `isActive`, `shelvesTotal`, `shelvesUsed` | integrate-master-data-api |
| `suppliers.demo.ts`, `supplier-ledger.demo.ts` | suppliers, supplier detail | `GET /suppliers`, `/suppliers/{id}`, `/suppliers/{id}/payables` (cursor) + writes | `usesPortal` vs `portalStatus`; `openOrders` vs `openPurchaseOrders`; `owed/paid` vs `due/totalPaid`; `deliveryDays` vs `leadTimeDays` | integrate-master-data-api |
| `shops.demo.ts`, `shop-ledger.demo.ts` | customers, shop detail, payment | `GET /shops`, `/shops/{id}`, `/shops/{id}/payments` (cursor), `/collections` + writes | `paymentDays` vs `paymentTermsDays`; `salesRep` vs `assignedSr`; missing `homeWarehouse`, `isOverdue` | master-data / sales-fulfillment |
| `inventory.demo.ts` (only on `products-inventory/from-asif`) | inventory, stock movements | `GET /inventory`, `/inventory/products/{id}`, `/stock-movements` (cursor), `/batches` | built on the contract shape already; ledger must use cursor paging | integrate-stock-and-purchasing-api |
| `purchase-orders.demo.ts` | purchase orders, PO detail | `GET /purchase-orders`, `/purchase-orders/{id}`, `/reorder-suggestions` + 7 actions | `number` vs `poNumber`; names vs refs; `createdOn/expectedOn` vs dates; lowercase vs uppercase status; no counts endpoint for tabs | integrate-stock-and-purchasing-api |
| `receiving.demo.ts`, `putaway.demo.ts` | receiving, quality inspection, putaway | `GET /receiving`, `POST /purchase-orders/{id}/receipts`, `GET/POST /putaways` | `at_dock/expected` vs PO status + `lateDays`; receipt line names | integrate-stock-and-purchasing-api |
| `sales-orders.demo.ts` | sales orders, SO detail | `GET /sales-orders`, `/sales-orders/{id}` + confirm/reduce/cancel/deliveries | `number` vs `soNumber`; flat shop fields vs `shop` ref; money names; uppercase status | integrate-sales-fulfillment-api |
| `picking.demo.ts` | picking, packing | `GET /pick-lists`, `/sales-orders/{id}/packing` + pick/missing/pack | `todo/picked` vs `pickedQuantity`/`pickedAt`; grouped orders vs per-line rows | integrate-sales-fulfillment-api |
| `dispatch.demo.ts` | dispatch | `GET /deliveries` + dispatch/complete/fail/retry/return/override | no response carries the code; "Show code again" calls `POST /deliveries/{id}/reissue-code` and shows the new code once (DM-45 Proposed, G10); `ready/out` vs `ASSIGNED/OUT_FOR_DELIVERY` | integrate-sales-fulfillment-api |
| `invoices.demo.ts` | invoices, invoice detail | `GET /invoices` (**proposed only**), `/invoices/{id}`, `/sales-orders/{id}/invoices`, PDF | `version` vs `revisionNo`+`isCurrent`; money names | integrate-sales-fulfillment-api |
| `payments.demo.ts` | shop payment | `POST /shops/{id}/payments`, hand-in, reverse | needs `Idempotency-Key` | integrate-sales-fulfillment-api |
| `returns.demo.ts` | returns | `GET /returns`, `/quarantine`, `POST /sales-orders/{id}/returns`, `POST /quarantine/{id}/decisions` | `put_back/dispose/off_due` vs `disposition`; `{id}` meaning still open | integrate-sales-fulfillment-api |
| `transfers.demo.ts` | transfers | `GET /transfers`, `/transfers/{id}`, `/transfers/suggestions` + create/send/receive | `number` vs `transferNumber`; `lines` vs `items`; uppercase status | integrate-transfers-and-counts-api |
| (none) | stock-adjustments | `GET/POST /stock-counts`, `PATCH lines`, submit | page has no data layer yet | integrate-transfers-and-counts-api |
| `dashboard.demo.ts` | dashboard | `GET /dashboard`, `/dashboard/sales` | role payloads differ | integrate-workspace-insights-api |
| (none) | my-tasks, alerts | `GET /tasks`, `GET /alerts` | hard-coded in sections | integrate-workspace-insights-api |
| `reports.demo.ts` | reports | `GET /reports` + CSV | | integrate-workspace-insights-api |
| `employees.demo.ts` | employees | `GET /members`, `/members/{id}` + invite/resend/cancel/update/deactivate/reactivate | `warehouseIds` vs `warehouses`; `takeSalesOrders` vs `isSalesRep`; `approvePurchaseOrders/approvalLimit` vs `canApprovePo/approvalLimitAmount`; `lastActive` vs `lastActiveAt` | integrate-workspace-insights-api |
| `settings.demo.ts` | settings, subscription | `GET/PATCH /company/settings`, `GET /subscription`, `POST /subscription/change-plan` | | integrate-workspace-insights-api |
| (none) | ai-assistant | `GET /assistant`, `/assistant/history`, `POST /assistant/presets`, `/assistant/questions` | | integrate-workspace-insights-api |
| `platform/*.demo.ts` (4 files) | platform dashboard, companies, plans | `/platform/*` | | integrate-platform-and-portal-api |
| `portal.demo.ts` | supplier portal | `/portal/*` | supplier with several companies needs a picker | integrate-platform-and-portal-api |
| `shared/plans/plans.demo.ts` | landing, pricing | `GET /plans` | | integrate-platform-and-portal-api |

## Backend endpoints with no frontend page

`GET /tracking/{token}` (public delivery tracking), `/batches/{id}/journey` and recall recipients, `/activities`, `/emails`, `/company-documents`, `/demo-imports`, `/opening` (opening balances), `/problem-reports` (help), `/scans/lookup` (barcode), `/platform/problem-reports`.

## Frontend needs with no backend endpoint yet

- `GET /invoices` list (proposed in the backend contract plan, point 2).
- Status counts for PO, sales order and delivery tabs (point 3: proposed `/counts` endpoints).
- Auth endpoints: defined by Better Auth, not mocked; DM-33 still Pending.

## Data-mapping items (backend `docs/database/08`) by change

| Change | Items |
|---|---|
| add-api-client-and-env | Same-origin rewrite for `/api/v1` and `/api/auth` (OPEN-QUESTIONS Q14) |
| integrate-session-and-company | Invitation lookup/accept (plan F10, DM-18, Q4); suspended company (G11); active company in the session, slug for display only (Q5) |
| integrate-master-data-api | `sku` + `barcode` (DM-43); signed `balanceDue` (DM-47); F6 add-shop permission; F16 opening stock cost; G3 waits for DM-36 |
| integrate-stock-and-purchasing-api | F7, F8, F9, F11, F18, F19 |
| integrate-sales-fulfillment-api | F1, F2, F3, F4, F5, F10, F12, F17; delivery code reissue (DM-45, G10) |
| integrate-transfers-and-counts-api | F14 |
| integrate-workspace-insights-api | F6 employee toggles, F20 |
| integrate-platform-and-portal-api | F13, F15 |
