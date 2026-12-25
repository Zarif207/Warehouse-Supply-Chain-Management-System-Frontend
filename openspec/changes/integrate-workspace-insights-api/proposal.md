## Why

The dashboard, my tasks, alerts, reports, employees, settings, subscription and AI assistant pages show fixed demo numbers. They depend on almost every other module, so they are connected last among company pages, after the records they summarise come from the backend.

## What Changes

- **Dashboard** (`GET /dashboard`): one endpoint that answers by role replaces `dashboard.demo.ts`.
- **My tasks** (`GET /tasks`). Missing: **alerts** (API-17-2), **reports** (API-17-3), **activity** (API-17-4).
- **Employees** (`GET /members`, `POST /members/invitations`, resend; change, stop and start access is API-4-1): `warehouseIds` -> `warehouses` refs; `takeSalesOrders` -> `isSalesRep`; `approvePurchaseOrders`/`approvalLimit` -> `canApprovePo`/`approvalLimitAmount`; `lastActive` -> `lastActiveAt`; statuses uppercase (`ACTIVE`, `INVITED`, ...). An invitation past the plan limit answers 409.
- **Settings and subscription**: missing, API-5-1 to API-5-3. **Help**: missing, API-5-4.
- **AI assistant**: missing, API-17-5.
- Fixes where the older screens differ from the PRD (the PRD wins):
  - F6: employee access splits "Sales rep" and "Can add shops" into two toggles.
  - F20: suppliers are not listed in the employees table; they belong on the Suppliers page.
- Frontend values with no backend value (see `backend-mapping.md`):
  - `GET /members` returns the owner with `role: OWNER`; `TEmployeeRole` gains `OWNER`, and the owner row shows no edit or deactivate action.
  - Subscription status `trial/active/ended` becomes `TRIAL`, `ACTIVE`, `PAST_DUE`, `ENDED`, `CANCELLED`; the plan comes as a `plan` object and usage from `usage`.

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 15 of the 99:

- **Module 4, Team and access:** 4.1 Team members; 4.2 Invite a team member; 4.3 Invitation link and resend; 4.4 Member access and roles
- **Module 5, Settings, plan and help:** 5.1 Company settings; 5.2 Plan and trial; 5.3 Help and report a problem
- **Module 17, Dashboards, tasks and reports:** 17.1 Owner dashboard; 17.2 Manager dashboard; 17.3 Staff home; 17.4 My tasks; 17.5 Alerts; 17.6 Reports; 17.7 Activity history; 17.8 AI assistant

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Backend state on 2026-12-25: the backend publishes `openapi.json` with 85 endpoints. The table "Corrections to the older plan text" in design.md lists where this change differed; missing endpoints are in `docs/planning/missing-apis.md`. Mock data is a switch for development only.
- Removed after this change: `dashboard.demo.ts`, `employees.demo.ts`, `reports.demo.ts`, `settings.demo.ts`.
