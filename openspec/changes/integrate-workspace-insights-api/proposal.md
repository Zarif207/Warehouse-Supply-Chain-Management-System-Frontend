## Why

The dashboard, my tasks, alerts, reports, employees, settings, subscription and AI assistant pages show fixed demo numbers. They depend on almost every other module, so they are connected last among company pages, after the records they summarise come from the backend.

## What Changes

- **Dashboard** (`GET /dashboard`, `GET /dashboard/sales` for a sales rep): role-specific payloads (`dashboard.owner.json`, `dashboard.manager.json`, `dashboard.sales.json`) replace `dashboard.demo.ts`.
- **My tasks** (`GET /tasks`), **alerts** (`GET /alerts`), **reports** (`GET /reports`, CSV downloads keep their own content type).
- **Employees** (`GET /members`, `GET /members/{id}`, `POST /members/invitations`, resend, cancel, `PATCH /members/{id}`, deactivate, reactivate): `warehouseIds` -> `warehouses` refs; `takeSalesOrders` -> `isSalesRep`; `approvePurchaseOrders`/`approvalLimit` -> `canApprovePo`/`approvalLimitAmount`; `lastActive` -> `lastActiveAt`; statuses uppercase (`ACTIVE`, `INVITED`, ...). `PLAN_LIMIT_REACHED` blocks invites past the seat limit.
- **Settings and subscription** (`GET/PATCH /company/settings`, `GET /subscription`, `POST /subscription/change-plan`).
- **AI assistant** (`GET /assistant`, `GET /assistant/history`, `POST /assistant/presets`, `POST /assistant/questions`).
- Frontend fixes listed by the backend in `docs/database/08-frontend-data-mapping.md` (the PRD wins in each):
  - F6: employee access splits "Sales rep" and "Can add shops" into two toggles.
  - F20: suppliers are not listed in the employees table; they belong on the Suppliers page.
- Frontend values with no backend value (see `backend-mapping.md`):
  - `GET /members` returns the owner with `role: OWNER`; `TEmployeeRole` gains `OWNER`, and the owner row shows no edit or deactivate action.
  - Subscription status `trial/active/ended` becomes `TRIAL`, `ACTIVE`, `PAST_DUE`, `ENDED`, `CANCELLED`; the plan comes as a `plan` object and usage from `usage`.

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: B06, B04, B12, B13, B28, B29, B30. Not built yet.
- Open questions: Q4 (cancelled invitation), Q25 (test payment for plan change).
- Removed after this change: `dashboard.demo.ts`, `employees.demo.ts`, `reports.demo.ts`, `settings.demo.ts`.
