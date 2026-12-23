Purpose: Define the public, platform and company route tree and keep URLs unique.
Read when: Adding routes, layouts, dynamic segments or page placeholders.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# App routes

```text
src/app/
  layout.tsx
  (public)/ layout.tsx, page.tsx, pricing/page.tsx, login/page.tsx, register-company/page.tsx
  (platform)/platform/layout.tsx, dashboard/page.tsx, companies/page.tsx, plans/page.tsx
  (company)/workspace/[companySlug]/layout.tsx
    dashboard, employees, warehouses[/[warehouseId]], products, suppliers, customers, purchase-orders,
    receiving[/quality-inspection|/putaway], inventory, sales-orders, picking, packing, dispatch,
    transfers, stock-adjustments, my-tasks, alerts, reports, ai-assistant, settings (each ends in page.tsx)
```

## URL ownership

| URL | Route file |
|---|---|
| `/` |
| `/pricing` |
| `/login` |
| `/register-company` |
| `/platform/dashboard` |
| `/platform/companies` |
| `/platform/plans` |
| `/workspace/[companySlug]/dashboard` |
| `/workspace/[companySlug]/employees` |
| `/workspace/[companySlug]/warehouses` |
| `/workspace/[companySlug]/warehouses/[warehouseId]` |
| `/workspace/[companySlug]/products` |
| `/workspace/[companySlug]/suppliers` |
| `/workspace/[companySlug]/customers` |
| `/workspace/[companySlug]/purchase-orders` |
| `/workspace/[companySlug]/receiving` |
| `/workspace/[companySlug]/receiving/quality-inspection` |
| `/workspace/[companySlug]/receiving/putaway` |
| `/workspace/[companySlug]/inventory` |
| `/workspace/[companySlug]/sales-orders` |
| `/workspace/[companySlug]/picking` |
| `/workspace/[companySlug]/packing` |
| `/workspace/[companySlug]/dispatch` |
| `/workspace/[companySlug]/transfers` |
| `/workspace/[companySlug]/stock-adjustments` |
| `/workspace/[companySlug]/my-tasks` |
| `/workspace/[companySlug]/alerts` |
| `/workspace/[companySlug]/reports` |
| `/workspace/[companySlug]/ai-assistant` |
| `/workspace/[companySlug]/settings` |

## Planned routes from the PRD

These screens are in `docs/PRD.md` but have no page yet. The route file is the URL inside its group, ending in `page.tsx`: `/track/...`, the marketing pages and the password and invitation pages go in `(public)`, `/platform/...` in `(platform)`, `/workspace/...` in `(company)`, and `/portal/...` in the new `(portal)` group. Create a route only when its feature starts, then move its row into the URL ownership table above. Agreed with the team on 2026-12-15; routes for the approved design (`docs/design/README.md`) were added on 2026-12-16.

| URL | PRD section |
|---|---|
| `/features` | None: public marketing page from the design |
| `/solutions` | None: public marketing page from the design |
| `/contact` | None: public marketing page from the design |
| `/track/[trackingCode]` | 5. Picking, packing and delivery (shows one order, never the delivery code) |
| `/invitations/[token]` | Registration and free trial (employees and suppliers join by invitation) |
| `/forgot-password` | Emails (password reset) |
| `/reset-password` | Emails (password reset) |
| `/platform/problem-reports` | Help and support |
| `/platform/system-health` | Screens to design in Figma |
| `/workspace/[companySlug]/onboarding` | Registration and free trial (company details, demo data question) |
| `/workspace/[companySlug]/opening-balances` | Opening stock and opening dues |
| `/workspace/[companySlug]/suppliers/[supplierId]` | 2. Receiving (amount owed, payments, debit notes) |
| `/workspace/[companySlug]/customers/[customerId]` | 4. Shop payments and dues (due, credit limit, history) |
| `/workspace/[companySlug]/purchase-orders/[purchaseOrderId]` | 1. Purchase orders and supplier portal (approval, status, cancel or close) |
| `/workspace/[companySlug]/products/new` | Screens to design in Figma (products; no feature section of its own) |
| `/workspace/[companySlug]/products/[productId]` | Screens to design in Figma (products); Inactive products; 8. Barcode scanning by phone (product page) |
| `/workspace/[companySlug]/inventory/movements` | Stock rules for every feature (permanent record of every stock change) |
| `/workspace/[companySlug]/sales-orders/new` | 4. Sales orders (SR and manager entry, phone first) |
| `/workspace/[companySlug]/sales-orders/[salesOrderId]` | 4. Sales orders and stock reservation (confirm, reserve, status) |
| `/workspace/[companySlug]/payments` | 4. Shop payments and dues (record payments, confirm handed-in money) |
| `/workspace/[companySlug]/returns` | 5. When a shop sends goods back |
| `/workspace/[companySlug]/invoices` | 5. Invoice |
| `/workspace/[companySlug]/invoices/[invoiceId]` | 5. Invoice (print, PDF, revised version) |
| `/workspace/[companySlug]/batches` | 3. Batch, expiry and recall |
| `/workspace/[companySlug]/batches/[batchId]` | 3. Batch, expiry and recall (journey, block, recall) |
| `/workspace/[companySlug]/warehouses/[warehouseId]/map` | 9. Warehouse map |
| `/workspace/[companySlug]/scan` | 8. Barcode scanning by phone (offline queue) |
| `/workspace/[companySlug]/reorder-planner` | 10. Reorder planner |
| `/workspace/[companySlug]/activity` | 12. Dashboard and alerts (activity page) |
| `/workspace/[companySlug]/help` | Help and support |
| `/workspace/[companySlug]/settings/subscription` | Subscription plans |
| `/portal/dashboard` | 12. Dashboard and alerts (supplier) |
| `/portal/companies` | Screens to design in Figma (supplier) |
| `/portal/purchase-orders` | 1. Purchase orders and supplier portal |
| `/portal/purchase-orders/[purchaseOrderId]` | 1. Purchase orders (accept or decline, delivery date) |
| `/portal/payments` | 2. Receiving (paid, due, debit notes) |
| `/portal/help` | Help and support |

- The supplier portal has its own `(portal)` group because one supplier account serves several companies and does not belong to one workspace. The URL says "portal", not the role name.
- SR screens reuse company routes and never get SR-named routes: my orders = `sales-orders` (own orders only), new order = `sales-orders/new`, my shops = `customers`, record a payment = `payments`.
- PRD names that map to existing routes: shops = `customers`, stock counts = `stock-adjustments`, deliver = `dispatch`, today's tasks = `my-tasks`, employees and permissions = `employees`.
- Demo login is four buttons on `/login`, not a route. Supplier price list routes wait for the team's decision.

## Route rules

Route groups do not add URL segments. Role names never appear in URLs. The company slug selects a workspace path but does not authorize access; see `multi-tenancy.md`. Keep one route owner per URL across groups and nested routes; check the URL map before adding a route. The root page belongs inside `(public)`; do not keep a competing `src/app/page.tsx`. Each route page is a thin plain-text placeholder until its feature starts; then it renders its module home layout, as Home and Login do. The `(public)` layout renders the public shell from `modules/public/layout/`; the other layouts only render children for now, without guards or navigation.

## Authentication and route access

- Keep login, registration, invitation, password and order-tracking pages in `(public)`. Once authentication is implemented, guard the `(platform)`, `(company)` and `(portal)` route groups at their layouts, then add finer route checks only where a permission requires them.
- Treat route and navigation checks as user experience. The backend must authorize every protected request and mutation; a hidden link or guarded page is not a security boundary.
- Treat a missing or expired session as unauthenticated and direct the user to login. Treat a signed-in user without permission as forbidden, keep the session, and show the forbidden state. Avoid redirect loops. See `error-handling.md` for HTTP behavior and `multi-tenancy.md` for session and tenant lifecycle.

Dynamic `params` are promises in this Next version; await them only when a page/layout needs a parameter. `companySlug` and `warehouseId` remain strings. Reference: the installed Next `page`, `layout`, `route-groups` and `dynamic-routes` guides.
