# Manifest — every screen, in journey order

95 screens in 6 groups. Read top to bottom, it is the product's story: a company signs up, sets up, buys, stores, sells, delivers and collects, while the platform watches from outside.

**How to read it**

- **Endpoints** leave out the `/api/v1` prefix. `none — gap` means a flow or an existing page needs the screen and the contract has nothing behind it. A `⚠` note means it is only partly backed.
- **Existing route** is the matching folder under `src/app/`. `new` means no page exists yet. Every screen is drafted as a redesign, also when the page exists.
- **Mobile? yes** means the person is on their feet, so the folder also holds `sheet-mobile.png`.
- Flows F1–F19 are the P0 flows. `2.20` marks a flow the business document plans after the demo (P1 or P2); its page already exists in the app, so it is drafted too.
- Groups follow the actor, so a flow can cross groups. `coverage.md` lists each flow in step order.

## 01-company — Company (18)

A person signs up, proves the email is theirs, creates the company, sets up the first warehouse and lets the team in. Flows: F1–F3, F5 (and the first step of F4).

| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
|---|---|---|---|---|---|---|---|
| [CO-01](01-company/01-register/screen.md) | Sign up | 01-company | Future owner | F2, step 1 | `POST /auth/sign-up/email` | `(public)/register-company` | no |
| [CO-02](01-company/02-verify-email/screen.md) | Verify email | 01-company | Everyone with a login | F2, steps 2–3 | `GET /auth/verify-email`<br>`POST /auth/send-verification-email` | `(public)/verify-email` | no |
| [CO-03](01-company/03-log-in/screen.md) | Log in | 01-company | Everyone with a login | F2, steps 4–5 | `POST /auth/sign-in/email`<br>`GET /auth/get-session`<br>`GET /me` | `(public)/login` | no |
| [CO-04](01-company/04-forgot-password/screen.md) | Forgot password | 01-company | Everyone with a login | F2, alternative: forgotten password | `POST /auth/request-password-reset` | `(public)/forgot-password` | no |
| [CO-05](01-company/05-reset-password/screen.md) | Reset password | 01-company | Everyone with a login | F2, alternative: forgotten password | `POST /auth/reset-password` | `(public)/reset-password` | no |
| [CO-06](01-company/06-create-company/screen.md) | Create company | 01-company | Owner | F3, steps 1–3 | `POST /companies`<br>`GET /me` | `(setup)/workspace/[companySlug]/onboarding` | no |
| [CO-07](01-company/07-first-warehouse/screen.md) | Set up the first warehouse | 01-company | Owner | F3, step 4 → F4, steps 1–3 | `POST /warehouses`<br>`POST /warehouses/{id}/zones`<br>`POST /zones/{id}/racks`<br>`POST /racks/{id}/shelves` | `(setup)/workspace/[companySlug]/onboarding` | no |
| [CO-08](01-company/08-trial-started/screen.md) | Trial started and setup checklist | 01-company | Owner | F3, outcome | `GET /me`<br>`GET /dashboard`<br>`GET /warehouses`<br>`GET /members`<br>`GET /suppliers`<br>`GET /products` | `(setup)/workspace/[companySlug]/onboarding` | no |
| [CO-09](01-company/09-choose-workspace/screen.md) | Choose a workspace | 01-company | Member of several companies | F2, step 5 | `GET /me`<br>`POST /me/switch-company`<br>`POST /auth/sign-out` | new | no |
| [CO-10](01-company/10-team-members/screen.md) | Team members | 01-company | Owner | F5, steps 1 and 5 | `GET /members`<br>`POST /members/invitations/{id}/resend` | `(company)/workspace/[companySlug]/employees` | no |
| [CO-11](01-company/11-invite-member/screen.md) | Invite a team member | 01-company | Owner | F5, steps 1–3 | `POST /members/invitations`<br>`GET /warehouses` | `(company)/workspace/[companySlug]/employees` | no |
| [CO-12](01-company/12-invitation-link/screen.md) | Invitation link and resend | 01-company | Owner | F5, step 3 and its alternatives | `POST /members/invitations`<br>`POST /members/invitations/{id}/resend` | `(company)/workspace/[companySlug]/employees` | no |
| [CO-13](01-company/13-accept-invitation/screen.md) | Accept an invitation | 01-company | Manager, Staff | F5, steps 4–5 | `POST /invitations/lookup`<br>`POST /invitations/accept`<br>`POST /auth/sign-up/email`<br>`POST /auth/sign-in/email` | `(public)/invitation` | no |
| [CO-14](01-company/14-member-access/screen.md) | Member access and roles | 01-company | Owner | F5, rules; TEAM-7 and TEAM-8 (P1) | `GET /members`<br>`GET /warehouses`<br>⚠ Reading is backed. Saving a change of role, limit or status has no endpoint. | `(company)/workspace/[companySlug]/employees` | no |
| [CO-15](01-company/15-company-settings/screen.md) | Company settings | 01-company | Owner | F3, rules (address, phone, email, P1) | none — gap | `(company)/workspace/[companySlug]/settings` | no |
| [CO-16](01-company/16-plan-and-trial/screen.md) | Plan and trial | 01-company | Owner | F3, alternative: the trial ends (P1); 2.20 choosing a plan (P2) | `GET /me`<br>⚠ Only the company name is backed. Plan, usage and trial end have no endpoint for the owner after creation. | `(company)/workspace/[companySlug]/settings/subscription` | no |
| [CO-17](01-company/17-opening-balances/screen.md) | Opening stock and dues | 01-company | Owner, Manager | F3, onboarding last step (P1, INV-6) | `GET /products`<br>`GET /shops`<br>`GET /warehouses/{id}/map`<br>⚠ The pickers are backed. Saving opening stock and dues has no endpoint. | `(company)/workspace/[companySlug]/opening-balances` | no |
| [CO-18](01-company/18-help/screen.md) | Help and report a problem | 01-company | Every role | 2.20, help and problem reports (P2) | none — gap | `(company)/workspace/[companySlug]/help` | no |

## 02-warehouse-manager — Warehouse manager (27)

The manager shapes the warehouse, describes the products, orders them, records the supplier’s answer, and then watches the stock. Flows: F4, F7, F8, F9 (company side), F18.

| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
|---|---|---|---|---|---|---|---|
| [WM-01](02-warehouse-manager/01-warehouses/screen.md) | Warehouses | 02-warehouse-manager | Owner, Manager | F4, step 1 | `GET /warehouses` | `(company)/workspace/[companySlug]/warehouses` | no |
| [WM-02](02-warehouse-manager/02-new-warehouse/screen.md) | New warehouse | 02-warehouse-manager | Owner | F4, steps 1–2 | `POST /warehouses` | `(company)/workspace/[companySlug]/warehouses` | no |
| [WM-03](02-warehouse-manager/03-warehouse-detail/screen.md) | Warehouse detail | 02-warehouse-manager | Owner, Manager | F4, outcome | `GET /warehouses/{id}`<br>`GET /warehouses/{id}/map`<br>`GET /inventory` | `(company)/workspace/[companySlug]/warehouses/[warehouseId]` | no |
| [WM-04](02-warehouse-manager/04-zones-racks-shelves/screen.md) | Zones, racks and shelves | 02-warehouse-manager | Owner, Manager | F4, step 3 | `GET /warehouses/{id}/map`<br>`POST /warehouses/{id}/zones`<br>`POST /zones/{id}/racks`<br>`POST /racks/{id}/shelves` | `(company)/workspace/[companySlug]/warehouses/[warehouseId]` | no |
| [WM-05](02-warehouse-manager/05-warehouse-map/screen.md) | Warehouse map | 02-warehouse-manager | Owner, Manager, Staff | F4, frontend note (P1) | `GET /warehouses/{id}/map` | `(company)/workspace/[companySlug]/warehouses/[warehouseId]/map` | no |
| [WM-06](02-warehouse-manager/06-products/screen.md) | Product catalog | 02-warehouse-manager | Owner, Manager | F7, outcome | `GET /products`<br>`GET /categories` | `(company)/workspace/[companySlug]/products` | no |
| [WM-07](02-warehouse-manager/07-new-product/screen.md) | New product | 02-warehouse-manager | Owner, Manager | F7, steps 1–3 | `POST /products`<br>`GET /categories`<br>`POST /categories`<br>`GET /suppliers` | `(company)/workspace/[companySlug]/products` | no |
| [WM-08](02-warehouse-manager/08-product-detail/screen.md) | Product detail | 02-warehouse-manager | Owner, Manager | F7, outcome | `GET /products/{id}`<br>`GET /stock-movements` | `(company)/workspace/[companySlug]/products/[productId]` | no |
| [WM-09](02-warehouse-manager/09-purchase-orders/screen.md) | Purchase orders | 02-warehouse-manager | Owner, Manager | F8, steps 2–4 | `GET /purchase-orders` | `(company)/workspace/[companySlug]/purchase-orders` | no |
| [WM-10](02-warehouse-manager/10-new-purchase-order/screen.md) | New purchase order | 02-warehouse-manager | Owner, Manager | F8, steps 1–2 | `POST /purchase-orders`<br>`PATCH /purchase-orders/{id}`<br>`GET /suppliers`<br>`GET /suppliers/{id}`<br>`GET /warehouses`<br>`GET /products/lookup` | `(company)/workspace/[companySlug]/purchase-orders` | no |
| [WM-11](02-warehouse-manager/11-send-for-approval/screen.md) | Purchase order draft: send for approval | 02-warehouse-manager | Manager | F8, step 3 | `GET /purchase-orders/{id}`<br>`POST /purchase-orders/{id}/submit`<br>`POST /purchase-orders/{id}/cancel` | `(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]` | no |
| [WM-12](02-warehouse-manager/12-approve-or-send-back/screen.md) | Approve or send back | 02-warehouse-manager | Owner, Manager with a limit | F8, steps 4–5 | `GET /purchase-orders/{id}`<br>`POST /purchase-orders/{id}/approve`<br>`POST /purchase-orders/{id}/send-back` | `(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]` | no |
| [WM-13](02-warehouse-manager/13-phone-answer/screen.md) | Record the supplier’s answer | 02-warehouse-manager | Owner, Manager | F9, steps 2–3 (phone) | `GET /purchase-orders/{id}`<br>`POST /purchase-orders/{id}/phone-response`<br>`POST /purchase-orders/{id}/cancel` | `(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]` | no |
| [WM-14](02-warehouse-manager/14-follow-and-close/screen.md) | Follow a purchase order and close it | 02-warehouse-manager | Owner, Manager | F9, step 4 → F10, alternative: the rest never comes | `GET /purchase-orders/{id}`<br>`POST /purchase-orders/{id}/close` | `(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]` | no |
| [WM-15](02-warehouse-manager/15-owner-dashboard/screen.md) | Owner dashboard | 02-warehouse-manager | Owner | F18, steps 1–2 | `GET /dashboard`<br>`GET /purchase-orders` | `(company)/workspace/[companySlug]/dashboard` | no |
| [WM-16](02-warehouse-manager/16-manager-dashboard/screen.md) | Manager dashboard | 02-warehouse-manager | Manager | F18, steps 1–2 | `GET /dashboard`<br>`GET /sales-orders`<br>`GET /inventory` | `(company)/workspace/[companySlug]/dashboard` | no |
| [WM-17](02-warehouse-manager/17-inventory/screen.md) | Inventory | 02-warehouse-manager | Owner, Manager, Staff | F18, step 3 | `GET /inventory` | `(company)/workspace/[companySlug]/inventory` | no |
| [WM-18](02-warehouse-manager/18-stock-by-shelf/screen.md) | Stock of one product by shelf and batch | 02-warehouse-manager | Owner, Manager, Staff | F18, step 3 | `GET /inventory/products/{productId}`<br>`GET /stock-movements` | new | no |
| [WM-19](02-warehouse-manager/19-stock-movements/screen.md) | Stock movements | 02-warehouse-manager | Owner, Manager, Staff | F18, step 3 | `GET /stock-movements` | `(company)/workspace/[companySlug]/inventory/movements` | no |
| [WM-20](02-warehouse-manager/20-batches/screen.md) | Batches and expiry | 02-warehouse-manager | Owner, Manager | 2.20, batch blocking and recall (P1) | none — gap | `(company)/workspace/[companySlug]/batches` | no |
| [WM-21](02-warehouse-manager/21-batch-recall/screen.md) | Batch detail and recall | 02-warehouse-manager | Owner, Manager | 2.20, batch blocking and recall (P1) | `GET /stock-movements`<br>⚠ The journey can be read from movements. Blocking and the recall list have no endpoint. | `(company)/workspace/[companySlug]/batches/[batchId]` | no |
| [WM-22](02-warehouse-manager/22-transfers/screen.md) | Transfers between warehouses | 02-warehouse-manager | Owner, Manager | 2.20, transfers (P1, INV-7) | none — gap | `(company)/workspace/[companySlug]/transfers` | no |
| [WM-23](02-warehouse-manager/23-reorder-planner/screen.md) | Reorder planner | 02-warehouse-manager | Owner, Manager | F18, alternative: low stock; 2.20 (P2) | `GET /products`<br>`POST /purchase-orders`<br>⚠ Low stock is backed by products?stock=low. Sales speed and suggested quantity have no endpoint. | `(company)/workspace/[companySlug]/reorder-planner` | no |
| [WM-24](02-warehouse-manager/24-alerts/screen.md) | Alerts | 02-warehouse-manager | Owner, Manager | 2.20, alerts (P1, DASH-6) | `GET /dashboard`<br>`GET /inventory`<br>⚠ Counts and expiring stock are backed. There is no alert list endpoint. | `(company)/workspace/[companySlug]/alerts` | no |
| [WM-25](02-warehouse-manager/25-reports/screen.md) | Reports | 02-warehouse-manager | Owner, Manager | F18, objective: explain any figure | `GET /dashboard`<br>⚠ Seven days of stock flow and 30-day sales are backed. Everything else has no endpoint. | `(company)/workspace/[companySlug]/reports` | no |
| [WM-26](02-warehouse-manager/26-activity/screen.md) | Activity history | 02-warehouse-manager | Owner, Manager | 1.5, rule 9: who, when and why | none — gap | `(company)/workspace/[companySlug]/activity` | no |
| [WM-27](02-warehouse-manager/27-ai-assistant/screen.md) | AI assistant | 02-warehouse-manager | Owner, Manager | 2.20, AI assistant (P2) | none — gap | `(company)/workspace/[companySlug]/ai-assistant` | no |

## 03-warehouse-staff — Warehouse staff (19)

The delivery arrives, is counted and checked, goes on a shelf, is picked and packed for a shop, and leaves for its door. Flows: F10, F11, F15, F16 (and the staff side of F18).

| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
|---|---|---|---|---|---|---|---|
| [WS-01](03-warehouse-staff/01-staff-home/screen.md) | Staff home | 03-warehouse-staff | Staff | F18, step 1 | `GET /dashboard` | `(company)/workspace/[companySlug]/dashboard` | yes |
| [WS-02](03-warehouse-staff/02-my-tasks/screen.md) | My tasks | 03-warehouse-staff | Staff | F18, step 2 | `GET /tasks` | `(company)/workspace/[companySlug]/my-tasks` | yes |
| [WS-03](03-warehouse-staff/03-arrivals/screen.md) | Arrivals | 03-warehouse-staff | Staff, Manager | F9, step 4 → F10, step 1 | `GET /receiving` | `(company)/workspace/[companySlug]/receiving` | yes |
| [WS-04](03-warehouse-staff/04-count-delivery/screen.md) | Count a delivery | 03-warehouse-staff | Staff | F10, step 2 | `GET /receiving`<br>`POST /purchase-orders/{id}/receipts` | `(company)/workspace/[companySlug]/receiving` | yes |
| [WS-05](03-warehouse-staff/05-quality-check/screen.md) | Quality check: batch, expiry, damage | 03-warehouse-staff | Staff | F10, steps 3–4 | `POST /purchase-orders/{id}/receipts` | `(company)/workspace/[companySlug]/receiving/quality-inspection` | yes |
| [WS-06](03-warehouse-staff/06-receipt-saved/screen.md) | Goods receipt | 03-warehouse-staff | Staff, Manager | F10, outcome | `POST /purchase-orders/{id}/receipts`<br>`GET /purchase-orders/{id}` | `(company)/workspace/[companySlug]/receiving` | yes |
| [WS-07](03-warehouse-staff/07-putaway-queue/screen.md) | Waiting for a shelf | 03-warehouse-staff | Staff | F11, step 1 | `GET /putaways` | `(company)/workspace/[companySlug]/receiving/putaway` | yes |
| [WS-08](03-warehouse-staff/08-put-on-shelf/screen.md) | Put goods on a shelf | 03-warehouse-staff | Staff | F11, steps 2–3 | `POST /putaways`<br>`GET /warehouses/{id}/map` | `(company)/workspace/[companySlug]/receiving/putaway` | yes |
| [WS-09](03-warehouse-staff/09-scan/screen.md) | Scan | 03-warehouse-staff | Staff | 2.20, barcode scanning (P1, DEL-10); helps F10, F11, F15 | `GET /products/lookup`<br>⚠ A product barcode can be looked up. Shelf and batch codes have no endpoint. | `(company)/workspace/[companySlug]/scan` | yes |
| [WS-10](03-warehouse-staff/10-pick-lists/screen.md) | Orders to pick | 03-warehouse-staff | Staff | F15, step 1 | `GET /pick-lists`<br>`POST /sales-orders/{id}/start-picking` | `(company)/workspace/[companySlug]/picking` | yes |
| [WS-11](03-warehouse-staff/11-pick-order/screen.md) | Pick an order | 03-warehouse-staff | Staff | F15, steps 2–3 | `GET /pick-lists`<br>`POST /pick-lines/{id}/pick` | `(company)/workspace/[companySlug]/picking` | yes |
| [WS-12](03-warehouse-staff/12-pack-order/screen.md) | Pack an order | 03-warehouse-staff | Staff | F15, steps 4–5 | `GET /sales-orders/{id}/packing`<br>`POST /sales-orders/{id}/pack` | `(company)/workspace/[companySlug]/packing` | yes |
| [WS-13](03-warehouse-staff/13-assign-delivery/screen.md) | Assign a delivery | 03-warehouse-staff | Owner, Manager | F16, step 1 | `POST /sales-orders/{id}/deliveries`<br>`GET /members`<br>`GET /sales-orders` | `(company)/workspace/[companySlug]/sales-orders/[salesOrderId]` | no |
| [WS-14](03-warehouse-staff/14-dispatch/screen.md) | Dispatch | 03-warehouse-staff | Owner, Manager, Staff | F16, step 2 | `GET /deliveries` | `(company)/workspace/[companySlug]/dispatch` | yes |
| [WS-15](03-warehouse-staff/15-send-out/screen.md) | Send the goods out | 03-warehouse-staff | Assigned staff | F16, steps 2–3 | `POST /deliveries/{id}/dispatch`<br>`GET /sales-orders/{id}` | `(company)/workspace/[companySlug]/dispatch` | yes |
| [WS-16](03-warehouse-staff/16-complete-delivery/screen.md) | Complete a delivery and take payment | 03-warehouse-staff | Assigned staff | F16, steps 4–5 → F17 | `POST /deliveries/{id}/complete` | `(company)/workspace/[companySlug]/dispatch` | yes |
| [WS-17](03-warehouse-staff/17-failed-delivery/screen.md) | Failed delivery and new attempt | 03-warehouse-staff | Assigned staff, Manager | F16, alternative: the delivery fails | `POST /deliveries/{id}/fail`<br>`POST /deliveries/{id}/retry` | `(company)/workspace/[companySlug]/dispatch` | yes |
| [WS-18](03-warehouse-staff/18-stock-counts/screen.md) | Stock counts and adjustments | 03-warehouse-staff | Staff, Manager | 2.20, stock counts (P1, INV-8) | `GET /warehouses/{id}/map`<br>`GET /inventory/products/{productId}`<br>⚠ The expected quantity can be read. Saving and approving a count has no endpoint. | `(company)/workspace/[companySlug]/stock-adjustments` | yes |
| [WS-19](03-warehouse-staff/19-returns-quarantine/screen.md) | Returns and quarantine | 03-warehouse-staff | Manager, Staff | 2.20, returns and quarantine decision (P1, INV-5) | `GET /inventory`<br>⚠ The quarantined quantity is backed. Returns and decisions have no endpoint. | `(company)/workspace/[companySlug]/returns` | no |

## 04-suppliers — Suppliers (10)

The company records who it buys from and invites them; the supplier then answers orders in a portal of their own. Flows: F6, F9 (supplier side).

| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
|---|---|---|---|---|---|---|---|
| [SU-01](04-suppliers/01-suppliers/screen.md) | Suppliers | 04-suppliers | Owner, Manager | F6, outcome | `GET /suppliers` | `(company)/workspace/[companySlug]/suppliers` | no |
| [SU-02](04-suppliers/02-new-supplier/screen.md) | New supplier | 04-suppliers | Owner, Manager | F6, steps 1–2 | `POST /suppliers` | `(company)/workspace/[companySlug]/suppliers` | no |
| [SU-03](04-suppliers/03-supplier-detail/screen.md) | Supplier detail | 04-suppliers | Owner, Manager | F6, outcome; F10, what the company owes | `GET /suppliers/{id}`<br>`GET /purchase-orders` | `(company)/workspace/[companySlug]/suppliers/[supplierId]` | no |
| [SU-04](04-suppliers/04-invite-supplier/screen.md) | Invite a supplier to the portal | 04-suppliers | Owner | F6, step 3 | `POST /suppliers/{id}/invitations`<br>`GET /suppliers/{id}` | `(company)/workspace/[companySlug]/suppliers/[supplierId]` | no |
| [SU-05](04-suppliers/05-accept-portal-invitation/screen.md) | Supplier accepts the invitation | 04-suppliers | Supplier | F6, steps 4–5 | `POST /invitations/lookup`<br>`POST /invitations/accept`<br>`POST /auth/sign-up/email`<br>`POST /auth/sign-in/email` | `(public)/invitation` | no |
| [SU-06](04-suppliers/06-portal-dashboard/screen.md) | Portal home and company picker | 04-suppliers | Supplier | F18, supplier dashboard; F9, trigger | `GET /portal/dashboard`<br>`GET /portal/purchase-orders`<br>`GET /me`<br>`POST /me/switch-company` | `(portal)/portal/dashboard` | no |
| [SU-07](04-suppliers/07-portal-orders/screen.md) | Portal: purchase orders | 04-suppliers | Supplier | F9, step 1 | `GET /portal/purchase-orders` | `(portal)/portal/purchase-orders` | no |
| [SU-08](04-suppliers/08-answer-order/screen.md) | Portal: accept or decline an order | 04-suppliers | Supplier | F9, steps 1–3 | `GET /portal/purchase-orders/{id}`<br>`POST /portal/purchase-orders/{id}/accept`<br>`POST /portal/purchase-orders/{id}/decline` | `(portal)/portal/purchase-orders/[purchaseOrderId]` | no |
| [SU-09](04-suppliers/09-order-result/screen.md) | Portal: what arrived | 04-suppliers | Supplier | F10, supplier sees the result of own orders | `GET /portal/purchase-orders/{id}` | `(portal)/portal/purchase-orders/[purchaseOrderId]` | no |
| [SU-10](04-suppliers/10-portal-payments/screen.md) | Portal: money owed and payments | 04-suppliers | Supplier | 2.20, supplier payments (P1, RCV-11) | `GET /portal/dashboard`<br>`GET /portal/purchase-orders`<br>⚠ The total due is backed. The payment list has no endpoint. | `(portal)/portal/payments` | no |

## 05-shops — Shops (13)

A shop is added, gets credit, orders goods, is billed, receives them, and pays. Flows: F12–F14, F17 (with the invoice of F15 and the result of F16).

| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
|---|---|---|---|---|---|---|---|
| [SH-01](05-shops/01-shops/screen.md) | Shops and dues | 05-shops | Owner, Manager, Staff | F12, outcome | `GET /shops` | `(company)/workspace/[companySlug]/customers` | no |
| [SH-02](05-shops/02-new-shop/screen.md) | New shop | 05-shops | Staff, Manager | F12, steps 1–2 | `POST /shops`<br>`GET /warehouses`<br>`GET /members` | `(company)/workspace/[companySlug]/customers` | no |
| [SH-03](05-shops/03-shop-detail/screen.md) | Shop detail | 05-shops | Owner, Manager, Staff | F12, outcome | `GET /shops/{id}`<br>`GET /shops/{id}/payments`<br>`GET /sales-orders` | `(company)/workspace/[companySlug]/customers/[shopId]` | no |
| [SH-04](05-shops/04-credit-terms/screen.md) | Credit limit and payment days | 05-shops | Owner, Manager | F12, step 3 | `PATCH /shops/{id}/credit-terms`<br>`GET /shops/{id}` | `(company)/workspace/[companySlug]/customers/[shopId]` | no |
| [SH-05](05-shops/05-sales-orders/screen.md) | Sales orders | 05-shops | Owner, Manager, Staff | F13, outcome | `GET /sales-orders` | `(company)/workspace/[companySlug]/sales-orders` | no |
| [SH-06](05-shops/06-new-sales-order/screen.md) | New sales order | 05-shops | Staff, Manager | F13, steps 1–4 | `POST /sales-orders`<br>`GET /shops`<br>`GET /products/lookup`<br>`GET /warehouses` | `(company)/workspace/[companySlug]/sales-orders` | no |
| [SH-07](05-shops/07-pending-order/screen.md) | Pending sales order | 05-shops | Staff, Manager | F13, outcome and its alternatives | `GET /sales-orders/{id}`<br>`POST /sales-orders/{id}/cancel` | `(company)/workspace/[companySlug]/sales-orders/[salesOrderId]` | no |
| [SH-08](05-shops/08-confirm-and-reserve/screen.md) | Confirm and reserve stock | 05-shops | Owner, Manager | F14, steps 1–5 | `GET /sales-orders/{id}`<br>`POST /sales-orders/{id}/confirm` | `(company)/workspace/[companySlug]/sales-orders/[salesOrderId]` | no |
| [SH-09](05-shops/09-invoices/screen.md) | Invoices | 05-shops | Owner, Manager, Staff (own) | F15, step 5 | `GET /invoices` | `(company)/workspace/[companySlug]/invoices` | no |
| [SH-10](05-shops/10-invoice/screen.md) | Invoice | 05-shops | Owner, Manager, Staff (own) | F15, step 5 | `GET /invoices/{id}` | `(company)/workspace/[companySlug]/invoices/[invoiceId]` | no |
| [SH-11](05-shops/11-delivered-order/screen.md) | Delivered order | 05-shops | Owner, Manager, Staff (own) | F16, outcome | `GET /sales-orders/{id}`<br>`GET /deliveries` | `(company)/workspace/[companySlug]/sales-orders/[salesOrderId]` | no |
| [SH-12](05-shops/12-record-payment/screen.md) | Record a payment and split it | 05-shops | Owner, Manager, Staff (own) | F17, steps 1–4 | `POST /shops/{id}/payments`<br>`GET /shops/{id}/payments` | `(company)/workspace/[companySlug]/customers/[shopId]/payment` | no |
| [SH-13](05-shops/13-shop-ledger/screen.md) | Shop ledger: bills and payments | 05-shops | Owner, Manager, Staff (own) | F17, outcome | `GET /shops/{id}/payments` | `(company)/workspace/[companySlug]/customers/[shopId]` | no |

## 06-platform-admin — Platform admin (8)

The Platform Admin sees which companies exist, what they pay for, and whether the platform is healthy, and never sees inside a company. Flows: F1, F19.

| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |
|---|---|---|---|---|---|---|---|
| [PA-01](06-platform-admin/01-platform-dashboard/screen.md) | Platform dashboard | 06-platform-admin | Platform Admin | F1, step 5; F19, step 1 | `GET /platform/dashboard` | `(platform)/platform/dashboard` | no |
| [PA-02](06-platform-admin/02-companies/screen.md) | Companies | 06-platform-admin | Platform Admin | F19, step 1 | `GET /platform/companies` | `(platform)/platform/companies` | no |
| [PA-03](06-platform-admin/03-suspend-company/screen.md) | Company detail: suspend or reactivate | 06-platform-admin | Platform Admin | F19, step 3 (P1) | `GET /platform/companies`<br>⚠ The row is backed. Suspend and reactivate have no endpoint. | new | no |
| [PA-04](06-platform-admin/04-plans/screen.md) | Plans | 06-platform-admin | Platform Admin | F1, step 2; F19, step 2 (P1) | `GET /platform/dashboard`<br>⚠ How many companies use each plan is backed. Reading and editing a plan has no endpoint. | `(platform)/platform/plans` | no |
| [PA-05](06-platform-admin/05-subscriptions/screen.md) | Subscriptions and trials | 06-platform-admin | Platform Admin | F19, step 1 | `GET /platform/companies` | new | no |
| [PA-06](06-platform-admin/06-problem-reports/screen.md) | Problem reports | 06-platform-admin | Platform Admin | 2.20, help and problem reports (P2) | none — gap | `(platform)/platform/problem-reports` | no |
| [PA-07](06-platform-admin/07-problem-report/screen.md) | Problem report detail | 06-platform-admin | Platform Admin | 2.20, help and problem reports (P2) | none — gap | `(platform)/platform/problem-reports/[reportId]` | no |
| [PA-08](06-platform-admin/08-health-and-settings/screen.md) | System health and trial length | 06-platform-admin | Platform Admin | F1, step 3; F19, objective | `GET /health/live`<br>`GET /health/ready`<br>⚠ API and database health are backed. Reading or changing the trial length has no endpoint. | new | no |

## Reconciliation with the pages that exist today

62 pages: 42 under (company), 5 under (platform), 4 under (portal), 10 under (public), 1 under (setup).

| Existing page | Drafted as |
|---|---|
| `(company)/workspace/[companySlug]/activity` | [WM-26](02-warehouse-manager/26-activity/screen.md) Activity history |
| `(company)/workspace/[companySlug]/ai-assistant` | [WM-27](02-warehouse-manager/27-ai-assistant/screen.md) AI assistant |
| `(company)/workspace/[companySlug]/alerts` | [WM-24](02-warehouse-manager/24-alerts/screen.md) Alerts |
| `(company)/workspace/[companySlug]/batches` | [WM-20](02-warehouse-manager/20-batches/screen.md) Batches and expiry |
| `(company)/workspace/[companySlug]/batches/[batchId]` | [WM-21](02-warehouse-manager/21-batch-recall/screen.md) Batch detail and recall |
| `(company)/workspace/[companySlug]/customers` | [SH-01](05-shops/01-shops/screen.md) Shops and dues<br>[SH-02](05-shops/02-new-shop/screen.md) New shop |
| `(company)/workspace/[companySlug]/customers/[shopId]` | [SH-03](05-shops/03-shop-detail/screen.md) Shop detail<br>[SH-04](05-shops/04-credit-terms/screen.md) Credit limit and payment days<br>[SH-13](05-shops/13-shop-ledger/screen.md) Shop ledger: bills and payments |
| `(company)/workspace/[companySlug]/customers/[shopId]/payment` | [SH-12](05-shops/12-record-payment/screen.md) Record a payment and split it |
| `(company)/workspace/[companySlug]/dashboard` | [WM-15](02-warehouse-manager/15-owner-dashboard/screen.md) Owner dashboard<br>[WM-16](02-warehouse-manager/16-manager-dashboard/screen.md) Manager dashboard<br>[WS-01](03-warehouse-staff/01-staff-home/screen.md) Staff home |
| `(company)/workspace/[companySlug]/dispatch` | [WS-14](03-warehouse-staff/14-dispatch/screen.md) Dispatch<br>[WS-15](03-warehouse-staff/15-send-out/screen.md) Send the goods out<br>[WS-16](03-warehouse-staff/16-complete-delivery/screen.md) Complete a delivery and take payment<br>[WS-17](03-warehouse-staff/17-failed-delivery/screen.md) Failed delivery and new attempt |
| `(company)/workspace/[companySlug]/employees` | [CO-10](01-company/10-team-members/screen.md) Team members<br>[CO-11](01-company/11-invite-member/screen.md) Invite a team member<br>[CO-12](01-company/12-invitation-link/screen.md) Invitation link and resend<br>[CO-14](01-company/14-member-access/screen.md) Member access and roles |
| `(company)/workspace/[companySlug]/help` | [CO-18](01-company/18-help/screen.md) Help and report a problem |
| `(company)/workspace/[companySlug]/inventory` | [WM-17](02-warehouse-manager/17-inventory/screen.md) Inventory |
| `(company)/workspace/[companySlug]/inventory/movements` | [WM-19](02-warehouse-manager/19-stock-movements/screen.md) Stock movements |
| `(company)/workspace/[companySlug]/invoices` | [SH-09](05-shops/09-invoices/screen.md) Invoices |
| `(company)/workspace/[companySlug]/invoices/[invoiceId]` | [SH-10](05-shops/10-invoice/screen.md) Invoice |
| `(company)/workspace/[companySlug]/my-tasks` | [WS-02](03-warehouse-staff/02-my-tasks/screen.md) My tasks |
| `(company)/workspace/[companySlug]/opening-balances` | [CO-17](01-company/17-opening-balances/screen.md) Opening stock and dues |
| `(company)/workspace/[companySlug]/packing` | [WS-12](03-warehouse-staff/12-pack-order/screen.md) Pack an order |
| `(company)/workspace/[companySlug]/picking` | [WS-10](03-warehouse-staff/10-pick-lists/screen.md) Orders to pick<br>[WS-11](03-warehouse-staff/11-pick-order/screen.md) Pick an order |
| `(company)/workspace/[companySlug]/products` | [WM-06](02-warehouse-manager/06-products/screen.md) Product catalog<br>[WM-07](02-warehouse-manager/07-new-product/screen.md) New product |
| `(company)/workspace/[companySlug]/products/[productId]` | [WM-08](02-warehouse-manager/08-product-detail/screen.md) Product detail |
| `(company)/workspace/[companySlug]/purchase-orders` | [WM-09](02-warehouse-manager/09-purchase-orders/screen.md) Purchase orders<br>[WM-10](02-warehouse-manager/10-new-purchase-order/screen.md) New purchase order |
| `(company)/workspace/[companySlug]/purchase-orders/[purchaseOrderId]` | [WM-11](02-warehouse-manager/11-send-for-approval/screen.md) Purchase order draft: send for approval<br>[WM-12](02-warehouse-manager/12-approve-or-send-back/screen.md) Approve or send back<br>[WM-13](02-warehouse-manager/13-phone-answer/screen.md) Record the supplier’s answer<br>[WM-14](02-warehouse-manager/14-follow-and-close/screen.md) Follow a purchase order and close it |
| `(company)/workspace/[companySlug]/receiving` | [WS-03](03-warehouse-staff/03-arrivals/screen.md) Arrivals<br>[WS-04](03-warehouse-staff/04-count-delivery/screen.md) Count a delivery<br>[WS-06](03-warehouse-staff/06-receipt-saved/screen.md) Goods receipt |
| `(company)/workspace/[companySlug]/receiving/putaway` | [WS-07](03-warehouse-staff/07-putaway-queue/screen.md) Waiting for a shelf<br>[WS-08](03-warehouse-staff/08-put-on-shelf/screen.md) Put goods on a shelf |
| `(company)/workspace/[companySlug]/receiving/quality-inspection` | [WS-05](03-warehouse-staff/05-quality-check/screen.md) Quality check: batch, expiry, damage |
| `(company)/workspace/[companySlug]/reorder-planner` | [WM-23](02-warehouse-manager/23-reorder-planner/screen.md) Reorder planner |
| `(company)/workspace/[companySlug]/reports` | [WM-25](02-warehouse-manager/25-reports/screen.md) Reports |
| `(company)/workspace/[companySlug]/returns` | [WS-19](03-warehouse-staff/19-returns-quarantine/screen.md) Returns and quarantine |
| `(company)/workspace/[companySlug]/sales-orders` | [SH-05](05-shops/05-sales-orders/screen.md) Sales orders<br>[SH-06](05-shops/06-new-sales-order/screen.md) New sales order |
| `(company)/workspace/[companySlug]/sales-orders/[salesOrderId]` | [WS-13](03-warehouse-staff/13-assign-delivery/screen.md) Assign a delivery<br>[SH-07](05-shops/07-pending-order/screen.md) Pending sales order<br>[SH-08](05-shops/08-confirm-and-reserve/screen.md) Confirm and reserve stock<br>[SH-11](05-shops/11-delivered-order/screen.md) Delivered order |
| `(company)/workspace/[companySlug]/scan` | [WS-09](03-warehouse-staff/09-scan/screen.md) Scan |
| `(company)/workspace/[companySlug]/settings` | [CO-15](01-company/15-company-settings/screen.md) Company settings |
| `(company)/workspace/[companySlug]/settings/subscription` | [CO-16](01-company/16-plan-and-trial/screen.md) Plan and trial |
| `(company)/workspace/[companySlug]/stock-adjustments` | [WS-18](03-warehouse-staff/18-stock-counts/screen.md) Stock counts and adjustments |
| `(company)/workspace/[companySlug]/suppliers` | [SU-01](04-suppliers/01-suppliers/screen.md) Suppliers<br>[SU-02](04-suppliers/02-new-supplier/screen.md) New supplier |
| `(company)/workspace/[companySlug]/suppliers/[supplierId]` | [SU-03](04-suppliers/03-supplier-detail/screen.md) Supplier detail<br>[SU-04](04-suppliers/04-invite-supplier/screen.md) Invite a supplier to the portal |
| `(company)/workspace/[companySlug]/transfers` | [WM-22](02-warehouse-manager/22-transfers/screen.md) Transfers between warehouses |
| `(company)/workspace/[companySlug]/warehouses` | [WM-01](02-warehouse-manager/01-warehouses/screen.md) Warehouses<br>[WM-02](02-warehouse-manager/02-new-warehouse/screen.md) New warehouse |
| `(company)/workspace/[companySlug]/warehouses/[warehouseId]` | [WM-03](02-warehouse-manager/03-warehouse-detail/screen.md) Warehouse detail<br>[WM-04](02-warehouse-manager/04-zones-racks-shelves/screen.md) Zones, racks and shelves |
| `(company)/workspace/[companySlug]/warehouses/[warehouseId]/map` | [WM-05](02-warehouse-manager/05-warehouse-map/screen.md) Warehouse map |
| `(platform)/platform/companies` | [PA-02](06-platform-admin/02-companies/screen.md) Companies |
| `(platform)/platform/dashboard` | [PA-01](06-platform-admin/01-platform-dashboard/screen.md) Platform dashboard |
| `(platform)/platform/plans` | [PA-04](06-platform-admin/04-plans/screen.md) Plans |
| `(platform)/platform/problem-reports` | [PA-06](06-platform-admin/06-problem-reports/screen.md) Problem reports |
| `(platform)/platform/problem-reports/[reportId]` | [PA-07](06-platform-admin/07-problem-report/screen.md) Problem report detail |
| `(portal)/portal/dashboard` | [SU-06](04-suppliers/06-portal-dashboard/screen.md) Portal home and company picker |
| `(portal)/portal/payments` | [SU-10](04-suppliers/10-portal-payments/screen.md) Portal: money owed and payments |
| `(portal)/portal/purchase-orders` | [SU-07](04-suppliers/07-portal-orders/screen.md) Portal: purchase orders |
| `(portal)/portal/purchase-orders/[purchaseOrderId]` | [SU-08](04-suppliers/08-answer-order/screen.md) Portal: accept or decline an order<br>[SU-09](04-suppliers/09-order-result/screen.md) Portal: what arrived |
| `(public)` | not drafted: website home; its hero is the one locked design, and the website is a separate design track |
| `(public)/contact` | not drafted: website page, no flow step and no endpoint |
| `(public)/features` | not drafted: website page, no flow step and no endpoint |
| `(public)/forgot-password` | [CO-04](01-company/04-forgot-password/screen.md) Forgot password |
| `(public)/invitation` | [CO-13](01-company/13-accept-invitation/screen.md) Accept an invitation<br>[SU-05](04-suppliers/05-accept-portal-invitation/screen.md) Supplier accepts the invitation |
| `(public)/login` | [CO-03](01-company/03-log-in/screen.md) Log in |
| `(public)/pricing` | not drafted: website page; choosing a plan inside the product is CO-16 |
| `(public)/register-company` | [CO-01](01-company/01-register/screen.md) Sign up |
| `(public)/reset-password` | [CO-05](01-company/05-reset-password/screen.md) Reset password |
| `(public)/verify-email` | [CO-02](01-company/02-verify-email/screen.md) Verify email |
| `(setup)/workspace/[companySlug]/onboarding` | [CO-06](01-company/06-create-company/screen.md) Create company<br>[CO-07](01-company/07-first-warehouse/screen.md) Set up the first warehouse<br>[CO-08](01-company/08-trial-started/screen.md) Trial started and setup checklist |

Screens with no page yet: [CO-09](01-company/09-choose-workspace/screen.md) Choose a workspace, [WM-18](02-warehouse-manager/18-stock-by-shelf/screen.md) Stock of one product by shelf and batch, [PA-03](06-platform-admin/03-suspend-company/screen.md) Company detail: suspend or reactivate, [PA-05](06-platform-admin/05-subscriptions/screen.md) Subscriptions and trials, [PA-08](06-platform-admin/08-health-and-settings/screen.md) System health and trial length.
