## Why

The platform admin pages and the supplier portal are separate route groups with their own demo files. They have their own endpoints (`/platform/*`, `/portal/*`) and their own users, so they are planned as one last change that can run in parallel with the company changes once the session change is done.

## What Changes

- **Platform admin** (`GET /platform/dashboard`, `GET /platform/companies`, `GET /health/live`, `GET /health/ready`). Missing: suspend and open again (API-19-1), plans (API-5-3, API-19-2), plan dates (API-19-3), problem reports (API-19-4), settings (API-19-5).
- **Supplier portal** (`GET /portal/dashboard`, `GET /portal/purchase-orders`, `GET /portal/purchase-orders/{id}`, `.../accept`, `.../decline`). A supplier of several companies picks one from `supplierCompanies` of `GET /me` and switches with `POST /me/switch-company`. Missing: another day after accepting (API-18-1), payments (API-18-2).
- **Public pricing** (`GET /plans`, missing: API-5-3) replaces `shared/plans/plans.demo.ts`; it may be read on the server for SEO under the rendering rules.
- Public tracking has no endpoint and no chosen screen; it is listed in `docs/planning/missing-apis.md`.
- Fixes where the older screens differ from the PRD (the PRD wins):
  - F13: the supplier accepts a PO with one promised date, which can change later.
  - F15: pricing copy shows transfers on every plan; the AI limit is set by the platform admin.
- Frontend values with no backend value (see `backend-mapping.md`): company status `ended` is not a `company_status` value (`ACTIVE`, `SUSPENDED`); an ended trial or plan is read from `subscriptionStatus`. Plans use the real `id` plus `code`, and `monthlyPrice` is a decimal string.

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 12 of the 99:

- **Module 18, Supplier portal:** 18.1 Supplier accepts the invitation; 18.2 Portal home and company picker; 18.3 Portal: purchase orders; 18.4 Portal: accept or decline an order; 18.5 Portal: what arrived; 18.6 Portal: money owed and payments
- **Module 19, StockFlow admin:** 19.1 Platform dashboard; 19.2 Companies; 19.3 Company detail: suspend or reactivate; 19.4 Plans; 19.5 Subscriptions and trials; 19.8 System health and trial length

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Backend state on 2026-12-25: the backend publishes `openapi.json` with 85 endpoints. The table "Corrections to the older plan text" in design.md lists where this change differed; missing endpoints are in `docs/planning/missing-apis.md`. Mock data is a switch for development only.
- Depends on `integrate-session-and-company` (platform admin flag, supplier companies).
- Removed after this change: `companies.demo.ts`, `platform-dashboard.demo.ts`, `platform/plans/plans.demo.ts`, `system-health.demo.ts`, `shared/plans/plans.demo.ts`, `portal.demo.ts`.
