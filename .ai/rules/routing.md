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
| `/` | `(public)/page.tsx` |
| `/pricing` | `(public)/pricing/page.tsx` |
| `/login` | `(public)/login/page.tsx` |
| `/register-company` | `(public)/register-company/page.tsx` |
| `/platform/dashboard` | `(platform)/platform/dashboard/page.tsx` |
| `/platform/companies` | `(platform)/platform/companies/page.tsx` |
| `/platform/plans` | `(platform)/platform/plans/page.tsx` |
| `/workspace/[companySlug]/dashboard` | `(company)/workspace/[companySlug]/dashboard/page.tsx` |
| `/workspace/[companySlug]/employees` | `(company)/workspace/[companySlug]/employees/page.tsx` |
| `/workspace/[companySlug]/warehouses` | `(company)/workspace/[companySlug]/warehouses/page.tsx` |
| `/workspace/[companySlug]/warehouses/[warehouseId]` | `(company)/workspace/[companySlug]/warehouses/[warehouseId]/page.tsx` |
| `/workspace/[companySlug]/products` | `(company)/workspace/[companySlug]/products/page.tsx` |
| `/workspace/[companySlug]/suppliers` | `(company)/workspace/[companySlug]/suppliers/page.tsx` |
| `/workspace/[companySlug]/customers` | `(company)/workspace/[companySlug]/customers/page.tsx` |
| `/workspace/[companySlug]/purchase-orders` | `(company)/workspace/[companySlug]/purchase-orders/page.tsx` |
| `/workspace/[companySlug]/receiving` | `(company)/workspace/[companySlug]/receiving/page.tsx` |
| `/workspace/[companySlug]/receiving/quality-inspection` | `(company)/workspace/[companySlug]/receiving/quality-inspection/page.tsx` |
| `/workspace/[companySlug]/receiving/putaway` | `(company)/workspace/[companySlug]/receiving/putaway/page.tsx` |
| `/workspace/[companySlug]/inventory` | `(company)/workspace/[companySlug]/inventory/page.tsx` |
| `/workspace/[companySlug]/sales-orders` | `(company)/workspace/[companySlug]/sales-orders/page.tsx` |
| `/workspace/[companySlug]/picking` | `(company)/workspace/[companySlug]/picking/page.tsx` |
| `/workspace/[companySlug]/packing` | `(company)/workspace/[companySlug]/packing/page.tsx` |
| `/workspace/[companySlug]/dispatch` | `(company)/workspace/[companySlug]/dispatch/page.tsx` |
| `/workspace/[companySlug]/transfers` | `(company)/workspace/[companySlug]/transfers/page.tsx` |
| `/workspace/[companySlug]/stock-adjustments` | `(company)/workspace/[companySlug]/stock-adjustments/page.tsx` |
| `/workspace/[companySlug]/my-tasks` | `(company)/workspace/[companySlug]/my-tasks/page.tsx` |
| `/workspace/[companySlug]/alerts` | `(company)/workspace/[companySlug]/alerts/page.tsx` |
| `/workspace/[companySlug]/reports` | `(company)/workspace/[companySlug]/reports/page.tsx` |
| `/workspace/[companySlug]/ai-assistant` | `(company)/workspace/[companySlug]/ai-assistant/page.tsx` |
| `/workspace/[companySlug]/settings` | `(company)/workspace/[companySlug]/settings/page.tsx` |

Route groups do not add URL segments. Role names never appear in URLs. The company slug selects a workspace path but does not authorize access; see `multi-tenancy.md`. Keep one route owner per URL across groups and nested routes; check the URL map before adding a route. The root page belongs inside `(public)`; do not keep a competing `src/app/page.tsx`. Each route page is a thin plain-text placeholder, except Login which renders its module home layout. Layouts only render children; this skeleton intentionally has no guards, navigation or dashboard UI.

## Authentication and route access

- Keep login, registration and other public pages in `(public)`. Once authentication is implemented, guard the `(platform)` and `(company)` route groups at their layouts, then add finer route checks only where a permission requires them.
- Treat route and navigation checks as user experience. The backend must authorize every protected request and mutation; a hidden link or guarded page is not a security boundary.
- Treat a missing or expired session as unauthenticated and direct the user to login. Treat a signed-in user without permission as forbidden, keep the session, and show the forbidden state. Avoid redirect loops. See `error-handling.md` for HTTP behavior and `multi-tenancy.md` for session and tenant lifecycle.

Dynamic `params` are promises in this Next version; await them only when a page/layout needs a parameter. `companySlug` and `warehouseId` remain strings. Reference: the installed Next `page`, `layout`, `route-groups` and `dynamic-routes` guides.
