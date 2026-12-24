## Why

The platform admin pages and the supplier portal are separate route groups with their own demo files. They have their own endpoints (`/platform/*`, `/portal/*`) and their own users, so they are planned as one last change that can run in parallel with the company changes once the session change is done.

## What Changes

- **Platform admin** (`GET /platform/dashboard`, `GET /platform/companies`, `GET /platform/companies/{id}`, `POST /platform/companies/{id}/suspend|reactivate`, `GET/PATCH /platform/plans`, `GET/PATCH /platform/settings`, `GET /platform/health`, `GET /platform/problem-reports`).
- **Supplier portal** (`GET /portal/companies`, `GET /portal/dashboard`, `GET /portal/purchase-orders`, `GET /portal/purchase-orders/{id}`, `GET /portal/payables`). A supplier linked to several companies picks the company from `portal/companies`.
- **Public pricing** (`GET /plans`) replaces `shared/plans/plans.demo.ts`; it may be read on the server for SEO under the rendering rules.
- Public tracking (`GET /tracking/{token}`) has mock data but no page yet: noted as a backend endpoint without UI.
- Frontend fixes listed by the backend in `docs/database/08-frontend-data-mapping.md` (the PRD wins in each):
  - F13: the supplier accepts a PO with one promised date, which can change later.
  - F15: pricing copy shows transfers on every plan; the AI limit is set by the platform admin.
- Frontend values with no backend value (see `backend-mapping.md`): company status `ended` is not a `company_status` value (`ACTIVE`, `SUSPENDED`); an ended trial or plan is read from `subscriptionStatus`. Plans use the real `id` plus `code`, and `monthlyPrice` is a decimal string.

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: B03 platform administration, B04 subscriptions, B15 supplier portal. Not built yet.
- Depends on `integrate-session-and-company` (platform admin flag, supplier companies).
- Removed after this change: `companies.demo.ts`, `platform-dashboard.demo.ts`, `platform/plans/plans.demo.ts`, `system-health.demo.ts`, `shared/plans/plans.demo.ts`, `portal.demo.ts`.
