# Coverage — every endpoint and every flow, mapped

Generated from the contract and `_tools/manifest-data.mjs`. Paths leave out the `/api/v1` prefix.

## 1. Every path → the screens that use it (75 of 75 paths, 85 of 85 operations)

| # | Path | Tag | Screens |
|---|---|---|---|
| 1 | `/auth/sign-up/email` | Authentication | `POST` [CO-01](01-company/01-register/screen.md), [CO-13](01-company/13-accept-invitation/screen.md), [SU-05](04-suppliers/05-accept-portal-invitation/screen.md) |
| 2 | `/auth/sign-in/email` | Authentication | `POST` [CO-03](01-company/03-log-in/screen.md), [CO-13](01-company/13-accept-invitation/screen.md), [SU-05](04-suppliers/05-accept-portal-invitation/screen.md) |
| 3 | `/auth/sign-out` | Authentication | `POST` [CO-09](01-company/09-choose-workspace/screen.md) |
| 4 | `/auth/get-session` | Authentication | `GET` [CO-03](01-company/03-log-in/screen.md) |
| 5 | `/auth/send-verification-email` | Authentication | `POST` [CO-02](01-company/02-verify-email/screen.md) |
| 6 | `/auth/verify-email` | Authentication | `GET` [CO-02](01-company/02-verify-email/screen.md) |
| 7 | `/auth/request-password-reset` | Authentication | `POST` [CO-04](01-company/04-forgot-password/screen.md) |
| 8 | `/auth/reset-password` | Authentication | `POST` [CO-05](01-company/05-reset-password/screen.md) |
| 9 | `/me` | User | `GET` [CO-03](01-company/03-log-in/screen.md), [CO-06](01-company/06-create-company/screen.md), [CO-08](01-company/08-trial-started/screen.md), [CO-09](01-company/09-choose-workspace/screen.md), [CO-16](01-company/16-plan-and-trial/screen.md), [SU-06](04-suppliers/06-portal-dashboard/screen.md) |
| 10 | `/me/switch-company` | User | `POST` [CO-09](01-company/09-choose-workspace/screen.md), [SU-06](04-suppliers/06-portal-dashboard/screen.md) |
| 11 | `/companies` | Company | `POST` [CO-06](01-company/06-create-company/screen.md) |
| 12 | `/health/live` | Health | `GET` [PA-08](06-platform-admin/08-health-and-settings/screen.md) |
| 13 | `/health/ready` | Health | `GET` [PA-08](06-platform-admin/08-health-and-settings/screen.md) |
| 14 | `/inventory` | Inventory | `GET` [WM-03](02-warehouse-manager/03-warehouse-detail/screen.md), [WM-16](02-warehouse-manager/16-manager-dashboard/screen.md), [WM-17](02-warehouse-manager/17-inventory/screen.md), [WM-24](02-warehouse-manager/24-alerts/screen.md), [WS-19](03-warehouse-staff/19-returns-quarantine/screen.md) |
| 15 | `/inventory/products/{productId}` | Inventory | `GET` [WM-18](02-warehouse-manager/18-stock-by-shelf/screen.md), [WS-18](03-warehouse-staff/18-stock-counts/screen.md) |
| 16 | `/stock-movements` | Inventory | `GET` [WM-08](02-warehouse-manager/08-product-detail/screen.md), [WM-18](02-warehouse-manager/18-stock-by-shelf/screen.md), [WM-19](02-warehouse-manager/19-stock-movements/screen.md), [WM-21](02-warehouse-manager/21-batch-recall/screen.md) |
| 17 | `/shops` | Shops | `GET` [CO-17](01-company/17-opening-balances/screen.md), [SH-01](05-shops/01-shops/screen.md), [SH-06](05-shops/06-new-sales-order/screen.md)<br>`POST` [SH-02](05-shops/02-new-shop/screen.md) |
| 18 | `/shops/{id}` | Shops | `GET` [SH-03](05-shops/03-shop-detail/screen.md), [SH-04](05-shops/04-credit-terms/screen.md) |
| 19 | `/shops/{id}/credit-terms` | Shops | `PATCH` [SH-04](05-shops/04-credit-terms/screen.md) |
| 20 | `/shops/{id}/payments` | Shops | `GET` [SH-03](05-shops/03-shop-detail/screen.md), [SH-12](05-shops/12-record-payment/screen.md), [SH-13](05-shops/13-shop-ledger/screen.md)<br>`POST` [SH-12](05-shops/12-record-payment/screen.md) |
| 21 | `/invoices` | Invoices | `GET` [SH-09](05-shops/09-invoices/screen.md) |
| 22 | `/invoices/{id}` | Invoices | `GET` [SH-10](05-shops/10-invoice/screen.md) |
| 23 | `/dashboard` | Dashboard | `GET` [CO-08](01-company/08-trial-started/screen.md), [WM-15](02-warehouse-manager/15-owner-dashboard/screen.md), [WM-16](02-warehouse-manager/16-manager-dashboard/screen.md), [WM-24](02-warehouse-manager/24-alerts/screen.md), [WM-25](02-warehouse-manager/25-reports/screen.md), [WS-01](03-warehouse-staff/01-staff-home/screen.md) |
| 24 | `/tasks` | Dashboard | `GET` [WS-02](03-warehouse-staff/02-my-tasks/screen.md) |
| 25 | `/platform/dashboard` | Platform | `GET` [PA-01](06-platform-admin/01-platform-dashboard/screen.md), [PA-04](06-platform-admin/04-plans/screen.md) |
| 26 | `/platform/companies` | Platform | `GET` [PA-02](06-platform-admin/02-companies/screen.md), [PA-03](06-platform-admin/03-suspend-company/screen.md), [PA-05](06-platform-admin/05-subscriptions/screen.md) |
| 27 | `/warehouses` | Warehouses | `GET` [CO-08](01-company/08-trial-started/screen.md), [CO-11](01-company/11-invite-member/screen.md), [CO-14](01-company/14-member-access/screen.md), [WM-01](02-warehouse-manager/01-warehouses/screen.md), [WM-10](02-warehouse-manager/10-new-purchase-order/screen.md), [SH-02](05-shops/02-new-shop/screen.md), [SH-06](05-shops/06-new-sales-order/screen.md)<br>`POST` [CO-07](01-company/07-first-warehouse/screen.md), [WM-02](02-warehouse-manager/02-new-warehouse/screen.md) |
| 28 | `/warehouses/{id}` | Warehouses | `GET` [WM-03](02-warehouse-manager/03-warehouse-detail/screen.md) |
| 29 | `/warehouses/{id}/map` | Warehouses | `GET` [CO-17](01-company/17-opening-balances/screen.md), [WM-03](02-warehouse-manager/03-warehouse-detail/screen.md), [WM-04](02-warehouse-manager/04-zones-racks-shelves/screen.md), [WM-05](02-warehouse-manager/05-warehouse-map/screen.md), [WS-08](03-warehouse-staff/08-put-on-shelf/screen.md), [WS-18](03-warehouse-staff/18-stock-counts/screen.md) |
| 30 | `/warehouses/{id}/zones` | Warehouses | `POST` [CO-07](01-company/07-first-warehouse/screen.md), [WM-04](02-warehouse-manager/04-zones-racks-shelves/screen.md) |
| 31 | `/zones/{id}/racks` | Warehouses | `POST` [CO-07](01-company/07-first-warehouse/screen.md), [WM-04](02-warehouse-manager/04-zones-racks-shelves/screen.md) |
| 32 | `/racks/{id}/shelves` | Warehouses | `POST` [CO-07](01-company/07-first-warehouse/screen.md), [WM-04](02-warehouse-manager/04-zones-racks-shelves/screen.md) |
| 33 | `/members` | Members | `GET` [CO-08](01-company/08-trial-started/screen.md), [CO-10](01-company/10-team-members/screen.md), [CO-14](01-company/14-member-access/screen.md), [WS-13](03-warehouse-staff/13-assign-delivery/screen.md), [SH-02](05-shops/02-new-shop/screen.md) |
| 34 | `/members/invitations` | Members | `POST` [CO-11](01-company/11-invite-member/screen.md), [CO-12](01-company/12-invitation-link/screen.md) |
| 35 | `/members/invitations/{id}/resend` | Members | `POST` [CO-10](01-company/10-team-members/screen.md), [CO-12](01-company/12-invitation-link/screen.md) |
| 36 | `/invitations/lookup` | Invitations | `POST` [CO-13](01-company/13-accept-invitation/screen.md), [SU-05](04-suppliers/05-accept-portal-invitation/screen.md) |
| 37 | `/invitations/accept` | Invitations | `POST` [CO-13](01-company/13-accept-invitation/screen.md), [SU-05](04-suppliers/05-accept-portal-invitation/screen.md) |
| 38 | `/suppliers` | Suppliers | `GET` [CO-08](01-company/08-trial-started/screen.md), [WM-07](02-warehouse-manager/07-new-product/screen.md), [WM-10](02-warehouse-manager/10-new-purchase-order/screen.md), [SU-01](04-suppliers/01-suppliers/screen.md)<br>`POST` [SU-02](04-suppliers/02-new-supplier/screen.md) |
| 39 | `/suppliers/{id}` | Suppliers | `GET` [WM-10](02-warehouse-manager/10-new-purchase-order/screen.md), [SU-03](04-suppliers/03-supplier-detail/screen.md), [SU-04](04-suppliers/04-invite-supplier/screen.md) |
| 40 | `/suppliers/{id}/invitations` | Suppliers | `POST` [SU-04](04-suppliers/04-invite-supplier/screen.md) |
| 41 | `/categories` | Catalog | `GET` [WM-06](02-warehouse-manager/06-products/screen.md), [WM-07](02-warehouse-manager/07-new-product/screen.md)<br>`POST` [WM-07](02-warehouse-manager/07-new-product/screen.md) |
| 42 | `/products` | Catalog | `GET` [CO-08](01-company/08-trial-started/screen.md), [CO-17](01-company/17-opening-balances/screen.md), [WM-06](02-warehouse-manager/06-products/screen.md), [WM-23](02-warehouse-manager/23-reorder-planner/screen.md)<br>`POST` [WM-07](02-warehouse-manager/07-new-product/screen.md) |
| 43 | `/products/lookup` | Catalog | `GET` [WM-10](02-warehouse-manager/10-new-purchase-order/screen.md), [WS-09](03-warehouse-staff/09-scan/screen.md), [SH-06](05-shops/06-new-sales-order/screen.md) |
| 44 | `/products/{id}` | Catalog | `GET` [WM-08](02-warehouse-manager/08-product-detail/screen.md) |
| 45 | `/purchase-orders` | Purchase orders | `GET` [WM-09](02-warehouse-manager/09-purchase-orders/screen.md), [WM-15](02-warehouse-manager/15-owner-dashboard/screen.md), [SU-03](04-suppliers/03-supplier-detail/screen.md)<br>`POST` [WM-10](02-warehouse-manager/10-new-purchase-order/screen.md), [WM-23](02-warehouse-manager/23-reorder-planner/screen.md) |
| 46 | `/purchase-orders/{id}` | Purchase orders | `GET` [WM-11](02-warehouse-manager/11-send-for-approval/screen.md), [WM-12](02-warehouse-manager/12-approve-or-send-back/screen.md), [WM-13](02-warehouse-manager/13-phone-answer/screen.md), [WM-14](02-warehouse-manager/14-follow-and-close/screen.md), [WS-06](03-warehouse-staff/06-receipt-saved/screen.md)<br>`PATCH` [WM-10](02-warehouse-manager/10-new-purchase-order/screen.md) |
| 47 | `/purchase-orders/{id}/submit` | Purchase orders | `POST` [WM-11](02-warehouse-manager/11-send-for-approval/screen.md) |
| 48 | `/purchase-orders/{id}/approve` | Purchase orders | `POST` [WM-12](02-warehouse-manager/12-approve-or-send-back/screen.md) |
| 49 | `/purchase-orders/{id}/send-back` | Purchase orders | `POST` [WM-12](02-warehouse-manager/12-approve-or-send-back/screen.md) |
| 50 | `/purchase-orders/{id}/cancel` | Purchase orders | `POST` [WM-11](02-warehouse-manager/11-send-for-approval/screen.md), [WM-13](02-warehouse-manager/13-phone-answer/screen.md) |
| 51 | `/purchase-orders/{id}/close` | Purchase orders | `POST` [WM-14](02-warehouse-manager/14-follow-and-close/screen.md) |
| 52 | `/purchase-orders/{id}/phone-response` | Purchase orders | `POST` [WM-13](02-warehouse-manager/13-phone-answer/screen.md) |
| 53 | `/portal/dashboard` | Supplier portal | `GET` [SU-06](04-suppliers/06-portal-dashboard/screen.md), [SU-10](04-suppliers/10-portal-payments/screen.md) |
| 54 | `/portal/purchase-orders` | Supplier portal | `GET` [SU-06](04-suppliers/06-portal-dashboard/screen.md), [SU-07](04-suppliers/07-portal-orders/screen.md), [SU-10](04-suppliers/10-portal-payments/screen.md) |
| 55 | `/portal/purchase-orders/{id}` | Supplier portal | `GET` [SU-08](04-suppliers/08-answer-order/screen.md), [SU-09](04-suppliers/09-order-result/screen.md) |
| 56 | `/portal/purchase-orders/{id}/accept` | Supplier portal | `POST` [SU-08](04-suppliers/08-answer-order/screen.md) |
| 57 | `/portal/purchase-orders/{id}/decline` | Supplier portal | `POST` [SU-08](04-suppliers/08-answer-order/screen.md) |
| 58 | `/receiving` | Receiving | `GET` [WS-03](03-warehouse-staff/03-arrivals/screen.md), [WS-04](03-warehouse-staff/04-count-delivery/screen.md) |
| 59 | `/purchase-orders/{id}/receipts` | Receiving | `POST` [WS-04](03-warehouse-staff/04-count-delivery/screen.md), [WS-05](03-warehouse-staff/05-quality-check/screen.md), [WS-06](03-warehouse-staff/06-receipt-saved/screen.md) |
| 60 | `/putaways` | Receiving | `GET` [WS-07](03-warehouse-staff/07-putaway-queue/screen.md)<br>`POST` [WS-08](03-warehouse-staff/08-put-on-shelf/screen.md) |
| 61 | `/sales-orders` | Sales orders | `GET` [WM-16](02-warehouse-manager/16-manager-dashboard/screen.md), [WS-13](03-warehouse-staff/13-assign-delivery/screen.md), [SH-03](05-shops/03-shop-detail/screen.md), [SH-05](05-shops/05-sales-orders/screen.md)<br>`POST` [SH-06](05-shops/06-new-sales-order/screen.md) |
| 62 | `/sales-orders/{id}` | Sales orders | `GET` [WS-15](03-warehouse-staff/15-send-out/screen.md), [SH-07](05-shops/07-pending-order/screen.md), [SH-08](05-shops/08-confirm-and-reserve/screen.md), [SH-11](05-shops/11-delivered-order/screen.md) |
| 63 | `/sales-orders/{id}/confirm` | Sales orders | `POST` [SH-08](05-shops/08-confirm-and-reserve/screen.md) |
| 64 | `/sales-orders/{id}/cancel` | Sales orders | `POST` [SH-07](05-shops/07-pending-order/screen.md) |
| 65 | `/pick-lists` | Picking and packing | `GET` [WS-10](03-warehouse-staff/10-pick-lists/screen.md), [WS-11](03-warehouse-staff/11-pick-order/screen.md) |
| 66 | `/sales-orders/{id}/start-picking` | Picking and packing | `POST` [WS-10](03-warehouse-staff/10-pick-lists/screen.md) |
| 67 | `/pick-lines/{id}/pick` | Picking and packing | `POST` [WS-11](03-warehouse-staff/11-pick-order/screen.md) |
| 68 | `/sales-orders/{id}/packing` | Picking and packing | `GET` [WS-12](03-warehouse-staff/12-pack-order/screen.md) |
| 69 | `/sales-orders/{id}/pack` | Picking and packing | `POST` [WS-12](03-warehouse-staff/12-pack-order/screen.md) |
| 70 | `/sales-orders/{id}/deliveries` | Dispatch and delivery | `POST` [WS-13](03-warehouse-staff/13-assign-delivery/screen.md) |
| 71 | `/deliveries` | Dispatch and delivery | `GET` [WS-14](03-warehouse-staff/14-dispatch/screen.md), [SH-11](05-shops/11-delivered-order/screen.md) |
| 72 | `/deliveries/{id}/dispatch` | Dispatch and delivery | `POST` [WS-15](03-warehouse-staff/15-send-out/screen.md) |
| 73 | `/deliveries/{id}/complete` | Dispatch and delivery | `POST` [WS-16](03-warehouse-staff/16-complete-delivery/screen.md) |
| 74 | `/deliveries/{id}/fail` | Dispatch and delivery | `POST` [WS-17](03-warehouse-staff/17-failed-delivery/screen.md) |
| 75 | `/deliveries/{id}/retry` | Dispatch and delivery | `POST` [WS-17](03-warehouse-staff/17-failed-delivery/screen.md) |

### Intentionally no screen

None. Every path is used by at least one screen. Two are thin on purpose: `/health/live` and `/health/ready` exist for hosting probes, and PA-08 shows them to the Platform Admin. `/auth/sign-out` is an item in the account menu of the app shell and the way out on CO-09.

## 2. Every flow → its screens, in step order (19 of 19)

| Flow | Name | Screens in step order | Note |
|---|---|---|---|
| F1 | Platform setup | [CO-03](01-company/03-log-in/screen.md) step 5, the admin logs in<br>[PA-01](06-platform-admin/01-platform-dashboard/screen.md) step 5, lands on the dashboard<br>[PA-04](06-platform-admin/04-plans/screen.md) step 2, the two plans<br>[PA-08](06-platform-admin/08-health-and-settings/screen.md) step 3, the 30-day trial length | Steps 1–4 are a setup script. No form creates a Platform Admin. |
| F2 | Sign-up, verification and login | [CO-01](01-company/01-register/screen.md) step 1<br>[CO-02](01-company/02-verify-email/screen.md) steps 2–3<br>[CO-03](01-company/03-log-in/screen.md) step 4<br>[CO-09](01-company/09-choose-workspace/screen.md) step 5, more than one company<br>[CO-04](01-company/04-forgot-password/screen.md) forgotten password<br>[CO-05](01-company/05-reset-password/screen.md) forgotten password |  |
| F3 | Company creation and trial | [CO-06](01-company/06-create-company/screen.md) steps 1–3<br>[CO-07](01-company/07-first-warehouse/screen.md) step 4<br>[CO-08](01-company/08-trial-started/screen.md) outcome<br>[CO-15](01-company/15-company-settings/screen.md) address, phone, email (P1)<br>[CO-16](01-company/16-plan-and-trial/screen.md) the trial ends (P1)<br>[CO-17](01-company/17-opening-balances/screen.md) opening stock and dues (P1) |  |
| F4 | Warehouse and shelves | [CO-07](01-company/07-first-warehouse/screen.md) steps 1–3 in onboarding<br>[WM-01](02-warehouse-manager/01-warehouses/screen.md) the list<br>[WM-02](02-warehouse-manager/02-new-warehouse/screen.md) steps 1–2<br>[WM-03](02-warehouse-manager/03-warehouse-detail/screen.md) outcome<br>[WM-04](02-warehouse-manager/04-zones-racks-shelves/screen.md) step 3<br>[WM-05](02-warehouse-manager/05-warehouse-map/screen.md) the coloured map (P1) |  |
| F5 | Team invitations and access | [CO-10](01-company/10-team-members/screen.md) the list<br>[CO-11](01-company/11-invite-member/screen.md) steps 1–2<br>[CO-12](01-company/12-invitation-link/screen.md) step 3, link, resend, expired<br>[CO-13](01-company/13-accept-invitation/screen.md) steps 4–5<br>[CO-14](01-company/14-member-access/screen.md) outcome and changes (P1) |  |
| F6 | Suppliers and portal access | [SU-01](04-suppliers/01-suppliers/screen.md) the list<br>[SU-02](04-suppliers/02-new-supplier/screen.md) steps 1–2<br>[SU-03](04-suppliers/03-supplier-detail/screen.md) outcome<br>[SU-04](04-suppliers/04-invite-supplier/screen.md) step 3<br>[SU-05](04-suppliers/05-accept-portal-invitation/screen.md) steps 4–5<br>[SU-06](04-suppliers/06-portal-dashboard/screen.md) the portal and its company picker |  |
| F7 | Product catalog | [WM-06](02-warehouse-manager/06-products/screen.md) the list<br>[WM-07](02-warehouse-manager/07-new-product/screen.md) steps 1–3<br>[WM-08](02-warehouse-manager/08-product-detail/screen.md) outcome |  |
| F8 | Purchase order and approval | [WM-09](02-warehouse-manager/09-purchase-orders/screen.md) the list<br>[WM-10](02-warehouse-manager/10-new-purchase-order/screen.md) steps 1–2<br>[WM-11](02-warehouse-manager/11-send-for-approval/screen.md) step 3<br>[WM-12](02-warehouse-manager/12-approve-or-send-back/screen.md) steps 4–5 |  |
| F9 | Supplier’s answer | [SU-06](04-suppliers/06-portal-dashboard/screen.md) trigger<br>[SU-07](04-suppliers/07-portal-orders/screen.md) step 1<br>[SU-08](04-suppliers/08-answer-order/screen.md) steps 2–3, portal<br>[WM-13](02-warehouse-manager/13-phone-answer/screen.md) steps 2–3, phone<br>[WS-03](03-warehouse-staff/03-arrivals/screen.md) step 4, the receiving list |  |
| F10 | Receiving and quality check | [WS-03](03-warehouse-staff/03-arrivals/screen.md) step 1<br>[WS-04](03-warehouse-staff/04-count-delivery/screen.md) step 2<br>[WS-05](03-warehouse-staff/05-quality-check/screen.md) steps 3–4<br>[WS-06](03-warehouse-staff/06-receipt-saved/screen.md) outcome<br>[WM-14](02-warehouse-manager/14-follow-and-close/screen.md) the rest never comes: close<br>[SU-09](04-suppliers/09-order-result/screen.md) the supplier sees the result<br>[SU-10](04-suppliers/10-portal-payments/screen.md) what the company owes |  |
| F11 | Put goods on a shelf | [WS-07](03-warehouse-staff/07-putaway-queue/screen.md) step 1<br>[WS-08](03-warehouse-staff/08-put-on-shelf/screen.md) steps 2–3 |  |
| F12 | Shops and credit terms | [SH-01](05-shops/01-shops/screen.md) the list<br>[SH-02](05-shops/02-new-shop/screen.md) steps 1–2<br>[SH-03](05-shops/03-shop-detail/screen.md) outcome<br>[SH-04](05-shops/04-credit-terms/screen.md) step 3 |  |
| F13 | Sales order entry | [SH-05](05-shops/05-sales-orders/screen.md) the list<br>[SH-06](05-shops/06-new-sales-order/screen.md) steps 1–4<br>[SH-07](05-shops/07-pending-order/screen.md) outcome, cancel |  |
| F14 | Order confirmation and reservation | [SH-08](05-shops/08-confirm-and-reserve/screen.md) steps 1–5, over the limit, not enough stock |  |
| F15 | Picking, packing and invoice | [WS-10](03-warehouse-staff/10-pick-lists/screen.md) step 1<br>[WS-11](03-warehouse-staff/11-pick-order/screen.md) steps 2–3<br>[WS-12](03-warehouse-staff/12-pack-order/screen.md) steps 4–5<br>[SH-09](05-shops/09-invoices/screen.md) step 5, the list<br>[SH-10](05-shops/10-invoice/screen.md) step 5, open and print<br>[WS-09](03-warehouse-staff/09-scan/screen.md) scanning (P1) |  |
| F16 | Dispatch and delivery | [WS-13](03-warehouse-staff/13-assign-delivery/screen.md) step 1<br>[WS-14](03-warehouse-staff/14-dispatch/screen.md) step 2, the board<br>[WS-15](03-warehouse-staff/15-send-out/screen.md) steps 2–3<br>[WS-16](03-warehouse-staff/16-complete-delivery/screen.md) steps 4–5<br>[WS-17](03-warehouse-staff/17-failed-delivery/screen.md) the delivery fails<br>[SH-11](05-shops/11-delivered-order/screen.md) outcome |  |
| F17 | Shop payment and allocation | [WS-16](03-warehouse-staff/16-complete-delivery/screen.md) paid at the door<br>[SH-12](05-shops/12-record-payment/screen.md) steps 1–4<br>[SH-13](05-shops/13-shop-ledger/screen.md) outcome |  |
| F18 | Stock visibility and dashboards | [WM-15](02-warehouse-manager/15-owner-dashboard/screen.md) step 1, owner<br>[WM-16](02-warehouse-manager/16-manager-dashboard/screen.md) step 1, manager<br>[WS-01](03-warehouse-staff/01-staff-home/screen.md) step 1, staff<br>[WS-02](03-warehouse-staff/02-my-tasks/screen.md) step 2<br>[SU-06](04-suppliers/06-portal-dashboard/screen.md) step 1, supplier<br>[PA-01](06-platform-admin/01-platform-dashboard/screen.md) step 1, platform<br>[WM-17](02-warehouse-manager/17-inventory/screen.md) step 3<br>[WM-18](02-warehouse-manager/18-stock-by-shelf/screen.md) step 3, by shelf and batch<br>[WM-19](02-warehouse-manager/19-stock-movements/screen.md) step 3, each movement<br>[WM-23](02-warehouse-manager/23-reorder-planner/screen.md) low stock (P2)<br>[WM-24](02-warehouse-manager/24-alerts/screen.md) alerts (P1)<br>[WM-25](02-warehouse-manager/25-reports/screen.md) reports |  |
| F19 | Platform oversight | [PA-01](06-platform-admin/01-platform-dashboard/screen.md) step 1<br>[PA-02](06-platform-admin/02-companies/screen.md) step 1<br>[PA-05](06-platform-admin/05-subscriptions/screen.md) step 1, trials and plans<br>[PA-04](06-platform-admin/04-plans/screen.md) step 2 (P1)<br>[PA-03](06-platform-admin/03-suspend-company/screen.md) step 3 (P1)<br>[PA-08](06-platform-admin/08-health-and-settings/screen.md) health<br>[PA-06](06-platform-admin/06-problem-reports/screen.md) problem reports (P2)<br>[PA-07](06-platform-admin/07-problem-report/screen.md) problem reports (P2) |  |

### Screens outside F1–F19

These belong to section 2.20 of the business document (after the demo) or to a rule that applies to every flow. Their pages already exist in the app.

- [CO-18](01-company/18-help/screen.md) Help and report a problem — 2.20, help and problem reports (P2)
- [WM-20](02-warehouse-manager/20-batches/screen.md) Batches and expiry — 2.20, batch blocking and recall (P1)
- [WM-21](02-warehouse-manager/21-batch-recall/screen.md) Batch detail and recall — 2.20, batch blocking and recall (P1)
- [WM-22](02-warehouse-manager/22-transfers/screen.md) Transfers between warehouses — 2.20, transfers (P1, INV-7)
- [WM-26](02-warehouse-manager/26-activity/screen.md) Activity history — 1.5, rule 9: who, when and why
- [WM-27](02-warehouse-manager/27-ai-assistant/screen.md) AI assistant — 2.20, AI assistant (P2)
- [WS-18](03-warehouse-staff/18-stock-counts/screen.md) Stock counts and adjustments — 2.20, stock counts (P1, INV-8)
- [WS-19](03-warehouse-staff/19-returns-quarantine/screen.md) Returns and quarantine — 2.20, returns and quarantine decision (P1, INV-5)

## 3. Screens the contract does not fully back

**No endpoint at all (8):** [CO-15](01-company/15-company-settings/screen.md) Company settings, [CO-18](01-company/18-help/screen.md) Help and report a problem, [WM-20](02-warehouse-manager/20-batches/screen.md) Batches and expiry, [WM-22](02-warehouse-manager/22-transfers/screen.md) Transfers between warehouses, [WM-26](02-warehouse-manager/26-activity/screen.md) Activity history, [WM-27](02-warehouse-manager/27-ai-assistant/screen.md) AI assistant, [PA-06](06-platform-admin/06-problem-reports/screen.md) Problem reports, [PA-07](06-platform-admin/07-problem-report/screen.md) Problem report detail.

**Partly backed (14):**

- [CO-14](01-company/14-member-access/screen.md) Member access and roles — Reading is backed. Saving a change of role, limit or status has no endpoint.
- [CO-16](01-company/16-plan-and-trial/screen.md) Plan and trial — Only the company name is backed. Plan, usage and trial end have no endpoint for the owner after creation.
- [CO-17](01-company/17-opening-balances/screen.md) Opening stock and dues — The pickers are backed. Saving opening stock and dues has no endpoint.
- [WM-21](02-warehouse-manager/21-batch-recall/screen.md) Batch detail and recall — The journey can be read from movements. Blocking and the recall list have no endpoint.
- [WM-23](02-warehouse-manager/23-reorder-planner/screen.md) Reorder planner — Low stock is backed by products?stock=low. Sales speed and suggested quantity have no endpoint.
- [WM-24](02-warehouse-manager/24-alerts/screen.md) Alerts — Counts and expiring stock are backed. There is no alert list endpoint.
- [WM-25](02-warehouse-manager/25-reports/screen.md) Reports — Seven days of stock flow and 30-day sales are backed. Everything else has no endpoint.
- [WS-09](03-warehouse-staff/09-scan/screen.md) Scan — A product barcode can be looked up. Shelf and batch codes have no endpoint.
- [WS-18](03-warehouse-staff/18-stock-counts/screen.md) Stock counts and adjustments — The expected quantity can be read. Saving and approving a count has no endpoint.
- [WS-19](03-warehouse-staff/19-returns-quarantine/screen.md) Returns and quarantine — The quarantined quantity is backed. Returns and decisions have no endpoint.
- [SU-10](04-suppliers/10-portal-payments/screen.md) Portal: money owed and payments — The total due is backed. The payment list has no endpoint.
- [PA-03](06-platform-admin/03-suspend-company/screen.md) Company detail: suspend or reactivate — The row is backed. Suspend and reactivate have no endpoint.
- [PA-04](06-platform-admin/04-plans/screen.md) Plans — How many companies use each plan is backed. Reading and editing a plan has no endpoint.
- [PA-08](06-platform-admin/08-health-and-settings/screen.md) System health and trial length — API and database health are backed. Reading or changing the trial length has no endpoint.
