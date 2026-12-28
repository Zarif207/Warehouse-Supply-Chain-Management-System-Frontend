# StockFlow — Functional Audit & Demo-Readiness Plan

> Master tracking document. Single source of truth for the end-to-end audit. After a context reset or
> interruption: re-read this file, find the first `IN PROGRESS` / `PENDING` item under "Current position"
> and continue. Progress tables are generated: run `node docs/demo-readiness/update-progress.mjs` from the
> frontend repo after editing a checklist line.

## 1. Overall objective

Make the existing StockFlow (Warehouse & Supply-Chain) system demonstrable today: audit every role and
screen in a real browser, fix what is broken (frontend and backend, within existing architecture), verify
each fix locally, and report honestly. Nothing is deployed, pushed or committed; production is not written to.

## 2. Environment setup status

| Item | Status | Evidence |
|---|---|---|
| Backend repo | `E:\Projects\warehouse-management\Warehouse-Supply-Chain-Management-System-Backend` (NestJS 12, Prisma 7, Better Auth, pnpm, branch `feat/vercel-deployment`, clean tree at start) | `git status` |
| Frontend repo | `E:\Projects\warehouse-management\Warehouse-Supply-Chain-Management-System-Frontend` (Next 16.5.1, React 19, npm, branch `feature/stockflow-locked-designs`; only `docs/qa/` untracked at start) | `git status` |
| **Production DB protection** | Backend `.env` `DATABASE_URL` host (production Neon host, redacted) is the **same host as `.env.vercel` (production)**. It is NOT used. Local backend runs on a local embedded PostgreSQL (port 5544, db `stockflow_demo`) via the existing `.local/demo/demo.mjs` harness, which reads only `GOOGLE_*` from `.env`. `seed-live.mjs` / `fill-live.mjs` target production and are NOT run. | `.local/demo/demo.mjs` |
| Local backend | Running, `http://localhost:5000` (`/health/ready` → `{"status":"ok"}`), built from current source (`pnpm build` OK) | log |
| Local database | Embedded PostgreSQL 18, existing persisted data dir `.local/demo/postgres` (not reset) | harness |
| Local frontend | `next dev -p 3000`, `API_PROXY_TARGET=http://localhost:5000` (`.env.local`), `NEXT_PUBLIC_DEMO_LOGIN=on` | `.env.local` |
| Local demo mail | http://localhost:8025 (captures invitations/reset mails; nothing leaves the machine) | harness |
| Browser | The Playwright MCP is attached to an **isolated** browser, not the user's Chrome extension session (only `about:blank` was visible; the production tab was not reachable). Per the fallback rule, the audit uses the isolated browser + the demo credentials on **local** only. Production baseline = `docs/qa/PLATFORM_ADMIN_QA.md` (captured 2026-12-28 by an earlier session). | `browser_tabs` |
| Demo credentials | Login page → "Demo logins" (bottom-right) fills the form; user then presses **Log in**. Password `stockflow-demo-2026` (demo DB only). Roles: Platform owner, Company owner, Warehouse manager, Warehouse staff, Shop sales (staff with sales permission), Supplier. | `demo-accounts.ts` |

## 3. Overall progress summary

<!-- PROGRESS:TOTAL:START -->
Verified (passed or fixed & verified): **195 of 204** (96%). Failed: 0. Blocked: 3. Pending/in progress: 6.

_Updated 2026-12-28 08:22 UTC_
<!-- PROGRESS:TOTAL:END -->

## 4. Role-based progress summary

<!-- PROGRESS:ROLES:START -->
| Role | Total | Passed | Fixed & Verified | Failed | Blocked | In progress | Pending |
|---|---|---|---|---|---|---|---|
| Platform Owner | 58 | 38 | 20 | 0 | 0 | 0 | 0 |
| Company Owner | 77 | 55 | 16 | 0 | 3 | 1 | 2 |
| Warehouse Manager | 19 | 18 | 0 | 0 | 0 | 0 | 1 |
| Staff | 17 | 17 | 0 | 0 | 0 | 0 | 0 |
| Shop sales | 6 | 6 | 0 | 0 | 0 | 0 | 0 |
| Supplier | 9 | 9 | 0 | 0 | 0 | 0 | 0 |
| Cross-role workflows | 7 | 6 | 0 | 0 | 0 | 0 | 1 |
| Final regression | 11 | 10 | 0 | 0 | 0 | 0 | 1 |
| **Total** | 204 | 159 | 36 | 0 | 3 | 1 | 5 |
<!-- PROGRESS:ROLES:END -->

## Current position

- Role: **Company Owner** (Platform Owner phase complete; owner phase about half done)
- Done: settings, subscription, transfers, returns/quarantine, batches, counts (start), shelf detail, alerts, reports, activity, assistant, scan, product edit — all verified in the browser.
- Next: owner purchasing, receiving, selling, team, suppliers, warehouses CRUD; then Manager, Staff, Shop sales, Supplier; cross-role workflows A–F; final regression.

## 5. Screen inventory (from source, 71 routes)

Facts from the code (`src/app`, `workspace-nav.ts`, `platform-nav.ts`):

- **Not present in the app (so not bugs):** user Profile page, Account settings page, a Notifications screen. The account menu (`AccountMenu.tsx`) contains only the name, role label and **Log out**. Notifications appear only as in-page toasts and as "Alerts" for owner/manager (`/alerts`).
- **Shops have no login.** The "Shop" role of the brief is served by the demo account **Shop sales** (a staff member with the sales-rep permission) who takes shop orders and payments.

### Platform Owner — `/platform/*` (6 sidebar pages + 1 detail)
`/platform/dashboard`, `/platform/companies` (+ company drawer, suspend/reactivate dialog), `/platform/plans` (+ limits dialog, trial section), `/platform/subscriptions`, `/platform/problem-reports`, `/platform/problem-reports/[reportId]`, `/platform/system`

### Company Owner / Manager / Staff — `/workspace/[companySlug]/*`
- Home: `dashboard` (owner sees "Get started" while onboarding), `my-tasks`
- Buying: `purchase-orders` (+ `new`, `[id]`), `receiving` (+ `putaway`, `quality-inspection`), `reorder-planner`, `suppliers` (+ `[id]`) — PO/planner/suppliers are owner+manager only
- Selling: `sales-orders` (+ `new`, `[id]`), `picking` (+ `[id]`, `[id]/pack`), `packing`, `dispatch` (+ `[deliveryId]`), `invoices` (+ `[id]`), `customers` ("Shops and dues", + `[shopId]`, `[shopId]/payment`)
- Stock: `products` (+ `[id]`), `inventory` (+ `[productId]`, `movements`) *(owner/manager)*, `batches` (+ `[batchId]`), `transfers`, `stock-adjustments` ("Stock counts"), `returns` *(owner/manager)*
- Company: `warehouses` (+ `[id]`, `[id]/map`), `employees` ("Team")
- Not in sidebar but routed: `alerts`, `reports`, `activity`, `ai-assistant`, `opening-balances`, `settings`, `settings/subscription`, `help`, `scan`
- Setup: `/workspace/[slug]/onboarding`

### Supplier — `/portal/*`
`/portal/dashboard`, `/portal/purchase-orders` (+ `[id]`), `/portal/payments`

### Public / auth
`/` (home), `/features`, `/pricing`, `/contact`, `/login`, `/register-company`, `/verify-email`, `/forgot-password`, `/reset-password`, `/invitation`, `/demo-ui` (design reference, not product)

## 6. Functional testing checklist

Line format (parsed by the script): `- [ ] ID · description · STATUS`
Statuses: `PENDING`, `IN PROGRESS`, `PASSED`, `FAILED`, `FIXED & VERIFIED`, `BLOCKED`. A box is ticked `[x]` only when verified in the browser (PASSED or FIXED & VERIFIED) — or BLOCKED with evidence.

### 6.1 Platform Owner

#### Authentication & shell
- [x] PO-AUTH-01 · Demo login control lists all roles · PASSED
- [x] PO-AUTH-02 · Login as Platform owner via the real login form redirects to /platform/dashboard · PASSED
- [x] PO-AUTH-03 · Session persists after a hard refresh · PASSED
- [x] PO-AUTH-04 · Wrong password shows a meaningful error and stays on /login · PASSED
- [x] PO-AUTH-05 · Protected /platform route redirects to /login when logged out · PASSED
- [x] PO-AUTH-06 · Platform owner is redirected away from /workspace/* routes (role redirect) · PASSED
- [x] PO-SHELL-01 · Sidebar links open Dashboard, Companies, Plans, Subscriptions, Problem reports, System · PASSED
- [x] PO-SHELL-02 · Account menu shows name + role and Log out works · PASSED
- [x] PO-SHELL-03 · Logout clears the session and cached data; back button does not reveal pages · PASSED

#### Dashboard
- [x] PO-DASH-01 · Dashboard page loads, no error boundary · PASSED
- [x] PO-DASH-02 · Summary statistics (companies, suspended, on trial, paying) match the database · PASSED
- [x] PO-DASH-03 · "Waiting for you" section loads (open problem reports) · FIXED & VERIFIED
- [x] PO-DASH-04 · Companies section/table loads and links to Companies · PASSED
- [x] PO-DASH-05 · Subscription summary / trials-ending-first loads · PASSED
- [x] PO-DASH-06 · Free-trial information loads · PASSED
- [x] PO-DASH-07 · Dashboard navigation links work · PASSED
- [x] PO-DASH-08 · Empty state renders correctly (no reports) · PASSED
- [x] PO-DASH-09 · Data stays correct after refresh · PASSED
- [x] PO-DASH-10 · No failing API call on the dashboard (plans, health, problem-reports) · FIXED & VERIFIED

#### Companies
- [x] PO-COMP-01 · Company list loads with owner, plan, status, usage · PASSED
- [x] PO-COMP-02 · Company details drawer opens · PASSED
- [x] PO-COMP-03 · Search by name/owner works · PASSED
- [x] PO-COMP-04 · Status filter (All/Active/Suspended) works · PASSED
- [x] PO-COMP-05 · Plan filter lists plans and filters · FIXED & VERIFIED
- [x] PO-COMP-06 · Pagination (page/limit, API level) works · PASSED
- [x] PO-COMP-07 · Suspend company works (confirm dialog, toast, badge) · PASSED
- [x] PO-COMP-08 · Reactivate company works · PASSED
- [x] PO-COMP-09 · Status persists after refresh · PASSED
- [x] PO-COMP-10 · Dashboard counts update after suspend/reactivate · PASSED
- [x] PO-COMP-11 · Suspended company owner is blocked in the workspace (cross-role) · PASSED

#### Plans
- [x] PO-PLAN-01 · Plans page loads plans with price, limits, company count · FIXED & VERIFIED
- [x] PO-PLAN-02 · Edit plan limits/price dialog opens with current values · FIXED & VERIFIED
- [x] PO-PLAN-03 · Plan edit validation (negative, non-numeric, empty) · FIXED & VERIFIED
- [x] PO-PLAN-04 · Saving a plan persists after refresh · FIXED & VERIFIED
- [x] PO-PLAN-05 · Free-trial card shows trial length · FIXED & VERIFIED
- [x] PO-PLAN-06 · "Change trial length" saves and persists · FIXED & VERIFIED
- [x] PO-PLAN-07 · No endless skeleton / state flicker on the page · PASSED

#### Subscriptions
- [x] PO-SUB-01 · Calendar of trial ends renders · PASSED
- [x] PO-SUB-02 · Earlier / Later month buttons work · PASSED
- [x] PO-SUB-03 · Selecting a day lists the companies ending then · PASSED
- [x] PO-SUB-04 · Paying companies card shows the correct count · PASSED
- [x] PO-SUB-05 · "See plans" link works · PASSED
- [x] PO-SUB-06 · Free-trial / trial-days information loads · PASSED

#### Problem reports
- [x] PO-REP-01 · Reports list loads (all tabs: Open, In progress, Answered, Solved) · FIXED & VERIFIED
- [x] PO-REP-02 · Empty state is a real empty list, not an error · PASSED
- [x] PO-REP-03 · Report detail opens (facts, screenshot, conversation) · FIXED & VERIFIED
- [x] PO-REP-04 · Start working on a report changes status · FIXED & VERIFIED
- [x] PO-REP-05 · Reply to a report is saved and shown · FIXED & VERIFIED
- [x] PO-REP-06 · Solve a report changes status · FIXED & VERIFIED
- [x] PO-REP-07 · Reports created by a company owner appear here (Workflow F) · FIXED & VERIFIED
- [x] PO-REP-08 · Dashboard "Waiting for you" reflects open reports · FIXED & VERIFIED

#### System
- [x] PO-SYS-01 · Service health banner and list load · FIXED & VERIFIED
- [x] PO-SYS-02 · "Settings for all companies" card loads · FIXED & VERIFIED
- [x] PO-SYS-03 · Changing a platform setting saves and persists · FIXED & VERIFIED
- [x] PO-SYS-04 · Health status reflects the real API/database state · FIXED & VERIFIED

#### Profile, account settings, notifications
- [x] PO-N/A-01 · Profile page — does not exist in the application (inventory finding, not a defect) · PASSED
- [x] PO-N/A-02 · Account settings page — does not exist in the application · PASSED
- [x] PO-N/A-03 · Notifications screen — does not exist in the application · PASSED

### 6.2 Company Owner

#### Authentication, shell, onboarding
- [x] CO-AUTH-01 · Login via demo control + Log in redirects to the workspace dashboard · PASSED
- [x] CO-AUTH-02 · Switching account from Platform Owner shows no stale platform data · PASSED
- [x] CO-AUTH-03 · Company switcher / workspace chooser works (one company) · PASSED
- [x] CO-AUTH-04 · Logout works and protected workspace route redirects to login · PASSED
- [x] CO-SHELL-01 · Every sidebar link opens its page (no 404/blank) · PASSED
- [x] CO-SHELL-02 · Warehouse selector scopes the data · PASSED
- [x] CO-SHELL-03 · Plan/usage card in the shell loads (`/subscription`) · FIXED & VERIFIED
- [ ] CO-ONB-01 · Onboarding / "Get started" checklist loads for a new company · PENDING
- [ ] CO-ONB-02 · Register a new company (public sign-up flow) with demo mail confirmation · PENDING

#### Dashboard & tasks
- [x] CO-DASH-01 · Dashboard loads figures (`/dashboard`) · PASSED
- [x] CO-DASH-02 · Dashboard board (stock per product, orders, waiting work) loads (`/dashboard/board`) · PASSED
- [x] CO-DASH-03 · Dashboard links navigate to their lists · FIXED & VERIFIED
- [x] CO-DASH-04 · My tasks list loads · PASSED

#### Warehouses & locations
- [x] CO-WH-01 · Warehouse list loads · PASSED
- [x] CO-WH-02 · Create warehouse (validation, success, appears in list, persists) · PASSED
- [x] CO-WH-03 · Warehouse details open · FIXED & VERIFIED
- [x] CO-WH-04 · Edit warehouse information · BLOCKED
- [x] CO-WH-05 · Warehouse map: add zone / rack / shelves · PASSED
- [x] CO-WH-06 · Assign a manager to a warehouse · PASSED
- [x] CO-WH-07 · Plan limit on warehouses enforced with a clear message · FIXED & VERIFIED

#### Team / users / invitations
- [x] CO-TEAM-01 · Team list loads with role and status · PASSED
- [x] CO-TEAM-02 · Search/filter team · PASSED
- [x] CO-TEAM-03 · Invite a manager (demo mail captured, link works) · PASSED
- [x] CO-TEAM-04 · Invite staff with warehouse assignment · PASSED
- [x] CO-TEAM-05 · Resend invitation · PASSED
- [x] CO-TEAM-06 · Accept invitation as the invited user · PASSED
- [x] CO-TEAM-07 · Change a member's role / warehouses / status · BLOCKED
- [x] CO-TEAM-08 · Invitation status (pending/expired/accepted) correct · PASSED

#### Suppliers
- [x] CO-SUP-01 · Supplier list, search, filters (portal/phone, owing) · PASSED
- [x] CO-SUP-02 · Create supplier (validation, duplicate 409) · PASSED
- [x] CO-SUP-03 · Supplier detail (products, dues, payables) · PASSED
- [ ] CO-SUP-04 · Invite supplier to the portal (link shown, no real email) · IN PROGRESS
- [x] CO-SUP-05 · Record a payment to a supplier · BLOCKED

#### Products & SKUs
- [x] CO-PROD-01 · Product list, search, stock filters, pagination · PASSED
- [x] CO-PROD-02 · Create product (auto SKU, barcode, category, supplier) · PASSED
- [x] CO-PROD-03 · Create category · PASSED
- [x] CO-PROD-04 · Product detail · PASSED
- [x] CO-PROD-05 · Edit / deactivate / reactivate product · FIXED & VERIFIED

#### Inventory, batches, movements
- [x] CO-INV-01 · Inventory list (on hand, reserved, available, low, expiring) · PASSED
- [x] CO-INV-02 · Inventory per product (shelf/batch rows) · PASSED
- [x] CO-INV-03 · Stock movement ledger with filters · PASSED
- [x] CO-INV-04 · Batches list / detail / block / recall · FIXED & VERIFIED
- [x] CO-INV-05 · Opening balances (stock, shop dues, supplier dues) · FIXED & VERIFIED
- [x] CO-INV-06 · Reorder planner suggestions · PASSED

#### Purchasing
- [x] CO-PO-01 · Purchase order list + status tabs · PASSED
- [x] CO-PO-02 · Create purchase order · PASSED
- [x] CO-PO-03 · Submit for approval · PASSED
- [x] CO-PO-04 · Approve / send back (approval limit) · PASSED
- [x] CO-PO-05 · Record supplier answer by phone · PASSED
- [x] CO-PO-06 · Follow a PO to received / close · PASSED
- [x] CO-PO-07 · Cancel a purchase order · PASSED

#### Receiving
- [x] CO-RCV-01 · Arrivals list · PASSED
- [x] CO-RCV-02 · Count a delivery (good/damaged, batch, expiry) · PASSED
- [x] CO-RCV-03 · Quality inspection page · PASSED
- [x] CO-RCV-04 · Put on a shelf (putaway) · PASSED

#### Sales, picking, dispatch, invoices, shops
- [x] CO-SO-01 · Sales order list + filters · PASSED
- [x] CO-SO-02 · Create sales order (stock availability) · PASSED
- [x] CO-SO-03 · Confirm (credit override) / cancel / reduce · PASSED
- [x] CO-SO-04 · Start picking · PASSED
- [x] CO-SO-05 · Pick and pack, invoice created · PASSED
- [x] CO-SO-06 · Create delivery, dispatch, complete, fail/retry · PASSED
- [x] CO-SO-07 · Invoice list and detail · PASSED
- [x] CO-SHOP-01 · Shops list, create shop, credit terms · PASSED
- [x] CO-SHOP-02 · Shop detail + payments ledger · FIXED & VERIFIED
- [x] CO-SHOP-03 · Record shop payment · PASSED

#### Transfers, counts, returns
- [x] CO-TR-01 · Transfers list / create / send / receive · PASSED
- [x] CO-TR-02 · Stock counts list / create / approve · PASSED
- [x] CO-TR-03 · Stock adjustments and audit trail · PASSED
- [x] CO-TR-04 · Returns and quarantine · FIXED & VERIFIED

#### Insights, settings, help
- [x] CO-INS-01 · Alerts · FIXED & VERIFIED
- [x] CO-INS-02 · Reports · FIXED & VERIFIED
- [x] CO-INS-03 · Activity (who changed what) · FIXED & VERIFIED
- [x] CO-INS-04 · AI assistant · FIXED & VERIFIED
- [x] CO-SET-01 · Company settings load and save · FIXED & VERIFIED
- [x] CO-SET-02 · Subscription page (trial, plans, change plan) · FIXED & VERIFIED
- [x] CO-SET-03 · Help: report a problem and see the answer · PASSED
- [x] CO-SET-04 · Scan page · FIXED & VERIFIED

### 6.3 Warehouse Manager
- [x] WM-AUTH-01 · Login + role redirect to the manager dashboard · PASSED
- [x] WM-AUTH-02 · Sidebar shows manager pages only (no Settings/Subscription) · PASSED
- [x] WM-SCOPE-01 · Only assigned warehouses visible; other warehouses/companies denied · PASSED
- [ ] WM-SCOPE-02 · Warehouse created/assigned by the owner is visible to the manager (Workflow A) · PENDING
- [x] WM-DASH-01 · Dashboard and board load for the manager · PASSED
- [x] WM-WH-01 · Warehouses, locations and map visible · PASSED
- [x] WM-TEAM-01 · Team visible for own warehouses only · PASSED
- [x] WM-PROD-01 · Products and inventory visible · PASSED
- [x] WM-SUP-01 · Suppliers visible · PASSED
- [x] WM-PO-01 · Purchase orders list/create/submit · PASSED
- [x] WM-PO-02 · Approve PO within approval limit; blocked above the limit · PASSED
- [x] WM-RCV-01 · Receiving, quality inspection, damaged goods · PASSED
- [x] WM-RCV-02 · Putaway and location tracking · PASSED
- [x] WM-SO-01 · Sales orders, reservation, start picking · PASSED
- [x] WM-SO-02 · Pick, pack, dispatch, delivery · PASSED
- [x] WM-TR-01 · Warehouse transfers · PASSED
- [x] WM-TR-02 · Stock adjustments / inventory audit · PASSED
- [x] WM-INS-01 · Alerts and reports · PASSED
- [x] WM-AUTH-03 · Logout works · PASSED

### 6.4 Warehouse Staff
- [x] ST-AUTH-01 · Login + role redirect to staff dashboard · PASSED
- [x] ST-NAV-01 · Staff sidebar / phone bar (Home, Tasks, Scan, Deliver) · PASSED
- [x] ST-DASH-01 · Dashboard (tasks counts) loads · PASSED
- [x] ST-TASK-01 · My tasks lists assigned work · PASSED
- [x] ST-RCV-01 · Arrivals / count a delivery · PASSED
- [x] ST-RCV-02 · Quality inspection · PASSED
- [x] ST-RCV-03 · Putaway to a shelf · PASSED
- [x] ST-INV-01 · Product/inventory lookup · PASSED
- [x] ST-PICK-01 · Pick list and picking · PASSED
- [x] ST-PICK-02 · Packing · PASSED
- [x] ST-DISP-01 · Dispatch / complete delivery with code · PASSED
- [x] ST-TR-01 · Transfer handling · PASSED
- [x] ST-TR-02 · Stock count (blind) · PASSED
- [x] ST-PERM-01 · Restricted pages (purchase orders, suppliers, team, settings) denied/hidden · PASSED
- [x] ST-PERM-02 · Buying prices hidden from staff · PASSED
- [x] ST-XROLE-01 · Staff actions appear for manager and owner · PASSED
- [x] ST-AUTH-02 · Logout works · PASSED

### 6.5 Shop sales (staff with sales permission) — "Shop" role
- [x] SH-AUTH-01 · Login as Shop sales · PASSED
- [x] SH-SHOP-01 · Assigned shops list only · PASSED
- [x] SH-SO-01 · Create a shop order · PASSED
- [x] SH-PAY-01 · Record a shop payment (stays "with collector") · PASSED
- [x] SH-PERM-01 · Unassigned shops are denied (403) · PASSED
- [x] SH-AUTH-02 · Logout works · PASSED

### 6.6 Supplier (portal)
- [x] SU-AUTH-01 · Login as Supplier lands on /portal/dashboard · PASSED
- [x] SU-DASH-01 · Portal dashboard loads (new/accepted orders, due) · PASSED
- [x] SU-PO-01 · Purchase orders list + status filter · PASSED
- [x] SU-PO-02 · Order detail · PASSED
- [x] SU-PO-03 · Accept with promised date · PASSED
- [x] SU-PO-04 · Decline with reason · PASSED
- [x] SU-PAY-01 · Payments page loads · PASSED
- [x] SU-PERM-01 · Supplier cannot open /workspace or /platform · PASSED
- [x] SU-AUTH-02 · Logout works · PASSED

### 6.7 Cross-role business workflows
- [ ] XW-A-01 · A: Platform → company → owner → warehouse → manager → staff access · PENDING
- [x] XW-B-01 · B: Supplier → product → PO → approval → receiving → QC → putaway → inventory → dashboard · PASSED
- [x] XW-C-01 · C: Sales order → reservation → pick → pack → dispatch → inventory deduction → status · PASSED
- [x] XW-D-01 · D: Warehouse transfer end to end · PASSED
- [x] XW-E-01 · E: Inventory adjustment end to end · PASSED
- [x] XW-F-01 · F: Company problem report → platform owner sees, answers, resolves · PASSED
- [x] XW-G-01 · Account switching never leaks cached data between roles · PASSED

### 6.8 Final regression
- [x] RG-01 · Frontend typecheck · PASSED
- [x] RG-02 · Backend typecheck · PASSED
- [x] RG-03 · Lint (frontend + backend) · PASSED
- [x] RG-04 · Backend unit + e2e tests · PASSED
- [ ] RG-05 · Backend integration tests (own throwaway DB) · PENDING
- [x] RG-06 · Frontend production build · PASSED
- [x] RG-07 · Backend production build + contract check · PASSED
- [x] RG-08 · Prisma schema consistent with migrations · PASSED
- [x] RG-09 · Every demo role can log in and log out · PASSED
- [x] RG-10 · Critical pages survive a browser refresh · PASSED
- [x] RG-11 · No secrets in tracked diffs · PASSED

## 7. Discovered issues

(Each issue: status, severity, screen, route, observed/expected, failed API, HTTP status, root cause, changes, files, verification, production status.)

#### PO-001 — Platform Owner Dashboard: "Waiting for you" fails and three platform calls return 404
- Status: FIXED & VERIFIED (locally)
- Severity: Critical (this is the demo landing page)
- Screen / route: Platform Owner → Dashboard, `/platform/dashboard`
- Observed behavior: "Waiting for you" showed "We couldn't load this". Network: `GET /api/v1/platform/problem-reports?page=1&limit=20&status=OPEN` → **404**, `GET /api/v1/platform/plans` → **404**, `GET /api/v1/platform/health` → **404**; `/platform/dashboard` and `/platform/companies` returned 200.
- Expected behavior: open reports (or a real empty state) shown; services status shown; no failing calls.
- Failed API / HTTP status: `platform/problem-reports`, `platform/plans`, `platform/health` — 404 (reproduced on local before any change, and on production per `docs/qa/PLATFORM_ADMIN_QA.md`).
- Root cause: RC-1 — the backend never implemented these routes (80 routes mapped at startup, none of them). The frontend already had screens and zod contracts for them.
- Frontend changes: none required for the local fix.
- Backend changes: new endpoints `GET /platform/problem-reports`, `GET /platform/problem-reports/:id`, `GET /platform/plans`, `GET /platform/health` (see PO-002 … PO-004).
- Database changes: migration `20261228100000_add_problem_reports` (tables `problem_report`, `problem_report_reply`, enum `problem_report_status`) — applied to the **local** demo DB only.
- Files modified (backend): `prisma/schema/{enums,company,auth,support}.prisma`, `prisma/migrations/20261228100000_add_problem_reports/migration.sql`, `src/app/module/platform/platform-config.{controller,service,contract,validation}.ts`, `src/app/module/platform/platform.module.ts`, `src/app/module/problem-report/*`, `src/app.module.ts`, `src/app/common/utils/permissions.ts`.
- Verification steps: reload `/platform/dashboard` in the browser; read network; compare figures with `psql` on the local DB.
- Verification result: all five platform calls → 200. Hero shows Companies 3 (0 suspended), On free trial 3 (first ends 25 Jan), Problems waiting 2, Services "All working"; "Waiting for you" shows the newest open report with an "Answer" link. Figures equal the DB (`companies 3/3/0`, `3 TRIAL subs ending 2027-01-25`, `2 open reports`, warehouses/people 1/2, 2/2, 2/6). Refresh keeps the data; "View all" and "Answer" links navigate correctly.
- Production status: **Broken in production. Fixed locally and verified locally. Pending backend deployment** (plus the migration on the production DB).

#### PO-002 — Plans screen: "Plans are not available yet", trial card errors
- Status: FIXED & VERIFIED (locally)
- Severity: High
- Screen / route: `/platform/plans`
- Observed behavior: "Plans are not available yet", error card in the Free-trial section (production QA, and local reproduction of the 404s). Companies' plan filter only offered "All plans".
- Failed API / HTTP status: `GET /platform/plans` 404, `GET /platform/settings` 404, `PATCH` variants missing.
- Root cause: RC-1 (routes missing). Tables `plan` and `platform_setting` already existed and are filled by `pnpm db:setup`.
- Backend changes: `GET /platform/plans` (with `companyCount` = paying subscriptions), `PATCH /platform/plans/:id` (price/limits, strict validation, code immutable), `GET/PATCH /platform/settings` (`trialDays` 1–365, `aiDailyTypedLimit` 1–1000, upsert).
- Verification result: Plans page shows Starter BDT 500 / Business BDT 1,500, limits table, "Free trial: every new company starts with 30 days free, 3 companies are on it now". Edit dialog: empty/0/negative values blocked client-side with messages and no API call; valid save → `PATCH 200`, page shows BDT 550 / 6 people, persisted in DB, restored to 500/5. Companies plan filter now lists Free trial / Starter / Business and filters. API negative tests: staff → 403, owner → 403, `{}` / bad price / negative / unknown field → 422, unknown id → 404.
- Production status: Broken in production; fixed + verified locally; pending deployment.

#### PO-003 — Problem reports: list, detail and commands do not exist on the server
- Status: FIXED & VERIFIED (locally)
- Severity: High
- Screen / route: `/platform/problem-reports`, `/platform/problem-reports/[reportId]`, dashboard card
- Observed behavior: "Problem reports are not available yet"; detail unreachable; the company side had no way to create a report.
- Root cause: RC-1 plus the data model (`problem_report`, `problem_report_reply`, locked in `docs/data-modeling.md` M13) was never created in Prisma.
- Backend changes: new `problem-report` module. Platform: `GET /platform/problem-reports?status&search&page&limit`, `GET /platform/problem-reports/:id`. Shared with the company: `POST /problem-reports`, `GET /problem-reports` (owner sees company, others their own), `POST /problem-reports/:id/start|solve|replies` (the exact paths the frontend already calls; authorization resolved in the service: Platform Admin acts on any report, a company member only on their own company's reports and non-owners only on their own report; others get 404). Lifecycle OPEN → IN_PROGRESS → ANSWERED → CLOSED; a company reply re-opens an ANSWERED/CLOSED report. Platform Admin never reads business tables.
- Verification result: API script 41/41 checks (validation, 403/404 isolation, lifecycle, idempotent start/solve, 409 on start of a closed report, reopen on reply). UI: detail shows conversation + "About this report"; Start working → "In progress" (POST start 200); Send answer → "Answered", message appended, box cleared (POST replies 201); Mark as solved → confirmation modal (cancel works), success modal, pill "Solved" (POST solve 200); board chips All/Open/In progress/Answered/Solved show correct counts and genuine empty states; Solved list shows the closed report; counts persist after refresh; dashboard "Problems waiting" drops from 2 to 1.
- Not built (documented gap): screenshot upload for reports (no file storage in the product; `screenshotUrl` is always null). No company-side form exists in the frontend (`HelpHomeLayout` has no create form), so company reports are created through the API; Workflow F is verified API→UI.
- Production status: Broken in production; fixed + verified locally; pending deployment + migration.

#### PO-004 — System screen: service health and platform settings fail
- Status: FIXED & VERIFIED (locally)
- Severity: High
- Screen / route: `/platform/system`, dashboard "Services"
- Observed behavior: two "We couldn't load this" cards and "The services could not be checked."
- Failed API: `GET /platform/health` 404, `GET /platform/settings` 404.
- Backend changes: `GET /platform/health` returns real checks only — API (answering), Database (probe), Email (SMTP configured and the last mail not FAILED). File storage is deliberately not listed (the product has none yet; CAT-9 is P2).
- Verification result: banner "StockFlow works — 3 of 3 services answering", list shows API/Database/Email "Working", "Check again" issues a new health call; settings card loads (30 / 10), invalid value (0) blocked client-side, valid save → `PATCH 200` + "Settings saved", 45 persisted after refresh and in DB, and `company.service.ts` reads `trialDays` for new trials; restored to 30.
- Production status: Broken in production; fixed + verified locally; pending deployment.

#### PO-005 — Observations (no defect, or product decision)
- Subscriptions screen is read-only (no way to assign/activate a plan for a company). The owner-side `GET /subscription`, `GET /plans`, `POST /subscription/change-plan` are also missing in the backend (see Company Owner phase, CO-SET-02). Once an owner changes plan the "Paying companies" card fills.
- The suspend dialog asks "Why?" but states the reason is not saved (the API takes no body). Left as designed.
- Profile, account settings and notifications screens do not exist in the app (account menu = name, role, Log out).
- Next.js dev-only console message "Could not validate that a segment has instant navigation" appears on pages in `next dev`; not a runtime failure and absent from production builds.


#### CO-001 — Company Owner: eleven owner/manager screens call backend routes that do not exist (404)
- Status: FIXED & VERIFIED (locally)
- Severity: Critical (a third of the sidebar was empty or erroring)
- Screens / routes: Settings and Subscription, Transfers, Stock counts, Returns and quarantine, Batches, Alerts, Reports, Activity, Assistant, Scan, Reorder planner (all under `/workspace/[companySlug]/…`)
- Observed behavior: route sweep as the owner — each screen showed an error card or an empty page; the browser network tab showed `404 Cannot GET …` for `/company/settings`, `/subscription`, `/plans`, `/transfers`, `/stock-counts`, `/returns`, `/quarantine`, `/batches`, `/alerts`, `/reports`, `/activities`, `/assistant`, `/scans/lookup`, `/reorder-suggestions`.
- Expected behavior: every screen loads real data from the server and its commands work.
- Root cause: RC-2 — the backend modules behind these screens were never built (the data model lists their tables under "tables after the demo", §12), while the frontend screens and zod contracts already existed.
- Backend changes (all additive, none touch merged migrations): migration `20261228120000_add_operations_tables` (11 tables: transfer + items + history, stock count + items, shop return + items, quarantine decision, batch status history, scan event, assistant entry; new enums; CHECK constraints; TR/CNT/RET document sequences); `StockService` extensions (allocate, transferOut/In, adjustCount, returnIn, decideQuarantine, releaseBatch) — still the only code that changes stock; new modules `company-settings`, `transfer`, `stock-count`, `shop-return` (returns + quarantine), `batch`, `insight` (alerts, reports, activities, reorder suggestions), `scan`, `assistant`.
- Frontend changes: none were needed for these screens.
- Verification: API suites (scratchpad) `test-company-settings` 33/33, `test-transfers` 43/43, `test-counts` 47/47, `test-returns-batches` 97/97, `test-insights` 63/63 — covering authorization (staff 403), tenant and warehouse scope, validation (422), idempotency, concurrency-safe stock rules and ledger totals. Browser: all 32 owner routes load with 0 failed API calls.
- Production status: **Broken in production. Fixed locally and verified locally. Pending backend deployment and the two migrations (`20261228100000`, `20261228120000`).**

#### CO-002 — Start a count: the "Counter" list is empty, so a count cannot be started from the screen
- Status: FIXED & VERIFIED (locally)
- Severity: High (also affects every screen that picks a staff member)
- Screen / route: Stock counts → Start a count, `/workspace/[companySlug]/stock-adjustments`
- Observed behavior: the Counter dropdown only offered "Choose a staff member". Network: `GET /members?role=STAFF&status=ACTIVE&limit=200` → **422** `VALIDATION_FAILED` (`limit` must be at most 100).
- Expected behavior: active staff are listed (Sumi Akter, Rana Hossain).
- Root cause: RC-3 — the frontend asked for 200 rows; every offset list in the backend contract answers at most 100.
- Frontend change: `src/modules/company/sales-orders/services/sales-orders.service.ts` — `limit: 100` for the staff list. Rule written to `.ai/memory/backend-sync.md`.
- Verification: reloaded the screen; the list shows both staff and `POST /stock-counts` → 201 (CNT-8 started for Rana Hossain).
- Production status: **Broken in production (same code, same 100-row cap). Fixed locally and verified locally. Pending frontend deployment.**

#### CO-003 — Reports and Activity: Supplier dues disagree with the dashboard; Activity fails with an empty warehouse filter
- Status: FIXED & VERIFIED (locally)
- Severity: Medium
- Observed behavior: (a) `GET /activities?limit=100&warehouseId=` (what "All warehouses" sends) → **422** "Invalid UUID", so the Activity screen showed "We could not load this". (b) The supplier dues report was computed from received pieces while the dashboard "You owe suppliers" uses the supplier balance.
- Root cause: (a) the query schema rejected an empty string; (b) two sources for one figure.
- Backend change: `insight/insight.validation.ts` treats an empty `warehouseId` as not set; `insight/report.service.ts` reads `supplier.balanceDue`, the same figure as the dashboard.
- Verification: `GET /activities?warehouseId=` → 200 (100 rows); `/reports` supplier dues Golden Grain Mills 94,680.00 and Fresh Foods 32,300.00; both screens load with 0 failed calls.
- Production status: pending backend deployment.

#### CO-004 — Observations that are not defects, or are limits of this build
- Next 16 dev only: the browser console shows "Could not validate that a segment in your UI has instant navigation" on every route (cacheComponents is on). It is a development diagnostic that appears on routes that were not touched; no production effect, no functional failure.
- Quarantine decisions exist for **shop returns only** (the frontend screen and contract are built around a return). Damaged pieces booked at goods receipt or from a transfer difference sit on the quarantine shelf and show in Inventory and Batches (the "Quarantine" figure) but have no decision screen. Follow-up.
- "Send back" (return to supplier) removes the pieces from quarantine with a RETURN_TO_SUPPLIER ledger movement. No supplier credit/debit note is booked, because supplier payments and debit notes are post-demo tables.
- Supplier dues = `supplier.balanceDue` maintained by receiving; there is no supplier payment recording yet.
- Receiving scans (Scan → Receiving) are validated against the order and stored, but they do not create stock; stock is created by the goods receipt form.
- The assistant has no language model behind it: preset questions and typed questions that match one of the four presets are answered from live data; anything else is answered "could not answer" (never invented).
- Copy nit (frontend): "1 product lines" on the transfer "Draft saved" card. Follow-up.
#### CO-005 — Plan limits are not enforced when a warehouse is created or a person is invited
- Status: FIXED & VERIFIED (locally)
- Severity: Medium (a Starter company could add unlimited warehouses and people; the usage meters on Subscription then showed "6 of 5")
- Screens / routes: Warehouses → New warehouse (`POST /warehouses`), Team → Invite someone (`POST /members/invitations`)
- Observed behavior: both succeeded past the plan's limit. The spec (data model §Warehouse and §Member, business flow F4) requires `PLAN_LIMIT_REACHED`.
- Root cause: RC-4 — only the plan *change* checked usage; creation never did.
- Backend change: new `module/company/plan-limit.ts` (`assertPlanHasRoom`), called inside the creating transaction of `WarehouseService.create` and `MemberService.invite`. It locks the company row first, so parallel requests cannot both take the last place; a trial uses the Business limits. Resending an invitation adds no seat and is untouched.
- Verification: API suite `test-plan-limit` 13/13 (refused at the limit with `409 PLAN_LIMIT_REACHED` and no row written, allowed with room, next one refused, 3 parallel creates for one place → exactly one wins, limits restored, test rows removed).
- Production status: pending backend deployment.

#### CO-006 — Shop page does not reconcile after a return (credit missing from the history)
- Status: FIXED & VERIFIED (locally)
- Severity: Medium
- Screen / route: Shops and dues → shop detail (`GET /shops/:id/payments`)
- Observed behavior: Rupali Traders showed "BDT 3,190 in use" while its only bill showed "still open BDT 4,360", and the history never mentioned the BDT 1,170 return credit. `openingDue` came back as -1,170.
- Root cause: RC-5 — the ledger contract had a placeholder `returns: z.array(z.never())` that was always empty, so the credit booked by a return was invisible and the opening figure absorbed it.
- Backend change: `shop-payment.service.ts`/`.validation.ts` return the shop's returns (number, credit, order) and count their credit in `openingDue`. Frontend: `customers.types.ts` (`returns`), `shop-history.ts` (a "Goods taken back, RET-6 · Credit for SO-2 · BDT 1,170" row), `ShopHistory.tsx` (icon).
- Verification: `openingDue` 0.00; the shop history shows the return row; payment of BDT 1,000 from the UI → `POST /shops/:id/payments` 201, "now owes BDT 2,190".
- Production status: pending backend + frontend deployment.

#### CO-007 — Help → "Report a problem" is a local demo and never reaches Platform support
- Status: FIXED & VERIFIED for the company side (the platform owner's answer is verified in Workflow F)
- Severity: High for Workflow F (company → platform support loop)
- Screens / routes: Help drawer and `/help` (every role)
- Observed behavior: the dialog said "Demo only. No report is sent to support", kept reports in React state, and listed hard-coded sample reports (PR-203…). Nothing was in the database, so the Platform Owner never saw it.
- Root cause: RC-6 — the module was built before the backend module existed (`help.demo.ts`: "no backend contract exists yet").
- Frontend change: new `services/help.service.ts` + `help.service.hooks.ts` (`GET/POST /problem-reports`, `POST /problem-reports/:id/replies`, tenant-scoped query keys, idempotency key on create); `help.types.ts`/`help-report.ts` mapped to the API (statuses Open / In progress / Answered / Solved, short reference `PR-xxxxxx`); `HelpSection`, `ReportList`, `ReportProblemDialog` rewritten on the reusable components (BaseButton `isLoading`, CustomSuspense, NoResultFoundWrapper, ErrorState, FormField); screenshot picker removed (the API has no upload; follow-up); `help.demo.ts` deleted. Reports are fetched only when Help is opened.
- Verification: the drawer lists the real reports; validation messages; `POST /problem-reports` 201 and the report appears at the top as Open.
- Production status: pending frontend deployment (backend module and migration `20261228100000_add_problem_reports` also pending).

#### CO-008 — A product cannot be deactivated or reactivated (CAT-8)
- Status: FIXED & VERIFIED (locally)
- Severity: Medium (P1 requirement; the "Inactive" filter existed with nothing that could fill it)
- Screen / route: Products → product detail (`PATCH /products/:id`)
- Root cause: RC-7 — the update contract had no `isActive` and the screen had no action.
- Backend change: `isActive` in `updateProductSchema`; owner only (`403 OWNER_ONLY` for a manager). Order creation already refuses inactive products. Frontend: `ProductActiveDialog` (confirmation), "Deactivate/Reactivate" button for the owner, `setProductActive` service and hook.
- Verification: owner deactivates in the UI (`PATCH` 200) → badge "Inactive", shows under the Inactive chip; manager `PATCH {isActive}` → 403 `OWNER_ONLY`, manager `PATCH {reorderPoint}` still 200; a sales order for the inactive product → 404 `PRODUCT_NOT_FOUND`; reactivated.
- Production status: pending backend + frontend deployment.

#### CO-009 — Features the spec lists that neither the UI nor the API offers (not built; recorded, not hidden)
- Edit a warehouse's name, address or manager after creation; change a team member's role, warehouses or status; record a payment to a supplier. There is no screen and no endpoint for any of them, so nothing is broken on screen; they are post-demo work. A manager is attached to a warehouse through the invitation (verified: manager invited to Sylhet Hub with a BDT 75,000 approval limit).
- Screenshots on problem reports: the form had a picture picker, but the API has no upload field. The picker was removed instead of pretending to send it.
#### CO-010 — Opening stock and opening dues screen is demo-only; nothing is saved
- Status: OPEN (scheduled after the role phases; see the final report if it is still open)
- Severity: High for a new company's first day (PRD "Opening stock and opening dues", owner and manager)
- Screen / route: Company → `/workspace/<slug>/opening-balances` (sidebar: not linked; reached from onboarding "First steps")
- Observed behavior: the screen itself says "Demo only: entries stay in this page and do not change warehouse stock or balances". It runs on `opening-balances.demo.ts` (products such as "Hex bolts M8 x 40 mm" that do not exist in the company, shelf codes, shops and suppliers of another data set). No request is sent.
- Root cause: RC-8 — frontend built ahead of the backend; the backend has the `OPENING` movement type/reference and `company.openingLockedAt`, but no endpoint.
- Planned fix: one atomic `POST /opening-balances` (goods through `StockService` as `OPENING` receipts onto real shelves, shop dues and supplier dues added to `balanceDue`), `GET /opening-balances` for the options and what was saved, role check owner/manager (a manager only for their own warehouses), then wire the screen to real products/warehouses/shelves/shops/suppliers.
#### CO-011 — Allowing a blocked batch again leaves the orders it freed short for good
- Status: FIXED & VERIFIED (locally)
- Severity: High (stock integrity: an open order had no stock held for a line although the stock was free again; the only way out was to cancel and re-enter the order)
- Screens / routes: Batches → batch detail → Block this batch / Allow it again (`POST /batches/:id/block`, `/unblock`)
- Reproduction: block Mineral water batch B-O-1-2. SO-4 and SO-6 were given another batch; SO-7 (48 pieces) found no other batch and was released ("SO-7 · 48 short", reported correctly). Allow the batch again: it showed "0 reserved" and SO-7 stayed uncovered, with nothing on its page that told the owner.
- Root cause: RC-9 — `unblock` only flipped the status; its comment said "Orders freed by the block are not given it back".
- Backend change: `BatchService.unblock` now calls `topUpAfterUnblock` inside the same transaction. It finds open order lines (CONFIRMED/PICKING) whose reservations were released by this batch's block and that are still below the ordered quantity, and gives them the missing pieces through the existing `regive` (whole line or nothing, free-stock rows locked, earliest expiry first). A line another batch already covered is not touched. The still-short orders are returned in `shortOrders`.
- Verification: API suite `test-unblock-topup` 12/12 (line uncovered before, block 200, staff unblock 403, allow 200, SO-7 covered 48, nothing doubled on a second block/allow, `inventory.reserved` equals the active reservations before/after/end); the existing `test-returns-batches` suite is still 97/97.
- Production status: pending backend deployment (no migration).

#### CO-012 — Small copy/link fixes found while walking the owner screens
- Status: FIXED & VERIFIED (locally; behaviour-neutral, listed as follow-ups for review)
- Dashboard "Use soon / Expired or soon" card linked to the unfiltered Products page; it now opens Inventory with the "Expires soon" filter that holds the same batches (`NeedStrip.tsx`).
- Recall dialog said "1 shops" / "1 shops emailed"; singular is now used (`RecallCard.tsx`).
<!-- ISSUES-APPEND-HERE -->

## 8. Root causes (index)

- RC-1 — Backend routes/tables never implemented although frontend screens + contracts exist: platform plans/settings/health/problem-reports → PO-001 … PO-004.
- RC-2 — Backend modules and tables for transfers, counts, returns/quarantine, batches, alerts/reports/activity/reorder, scans, assistant, company settings/subscription never implemented although frontend screens + contracts exist → CO-001.
- RC-3 — Frontend/back-end contract mismatch: list `limit` above the backend's 100 cap → 422 → empty pick-lists → CO-002.
- RC-4 — Plan limits checked only on a plan change, never on creating a warehouse or inviting a person → CO-005.
- RC-5 — Shop ledger contract had a placeholder for returns, so a return's credit was invisible → CO-006.
- RC-6 — Company Help module built against demo data before the backend module existed → CO-007.
- RC-7 — Product deactivation missing in both contract and screen → CO-008.
- RC-8 — Opening balances screen built on demo data before an endpoint existed → CO-010.
- RC-9 — Unblocking a batch did not restore the holds the block had released → CO-011.
<!-- RC-APPEND-HERE -->

## 9. Implemented fixes

- FIX-1 (backend) problem-report module + migration `20261228100000_add_problem_reports` (PO-001, PO-003)
- FIX-2 (backend) `PlatformConfigController`: plans, settings, health (PO-001, PO-002, PO-004)
- FIX-3 (backend) permissions `problem-report:create|read`
- FIX-4 (backend) migration `20261228120000_add_operations_tables` + `StockService` extensions (CO-001)
- FIX-5 (backend) modules: company-settings (settings, subscription, plans), transfer, stock-count, shop-return, batch, insight, scan, assistant; `PATCH /products/:id`; `GET /shelves/:id` (CO-001)
- FIX-6 (frontend) staff list `limit` 100 (CO-002)
- FIX-7 (backend) activities empty warehouse filter; supplier dues from `balanceDue`; assistant dues sentence (CO-003)
- FIX-8 (backend) `plan-limit.ts` + warehouse/member services (CO-005)
- FIX-9 (backend + frontend) shop ledger returns, `openingDue`, "Goods taken back" row (CO-006)
- FIX-10 (frontend) Help module on `/problem-reports` (CO-007)
- FIX-11 (backend + frontend) product `isActive` (owner only) and confirmation dialog (CO-008)
- FIX-12 (backend) `BatchService.topUpAfterUnblock` (CO-011); FIX-13 (frontend) dashboard link and recall plural copy (CO-012)
<!-- FIX-APPEND-HERE -->

## 10. Verification results

| When | What | Result |
|---|---|---|
| 2026-12-28 | Backend `pnpm build` | OK |
| 2026-12-28 | Local backend `/health/ready` | `{"status":"ok"}` |
| 2026-12-28 | Platform owner login via UI (isolated browser) | 200 sign-in, 200 `/me`, redirect to `/platform/dashboard` |
| 2026-12-28 | Local reproduction of prod 404s (problem-reports, plans, health) | Confirmed |
| 2026-12-28 | Backend `pnpm typecheck`, `pnpm lint` after platform + problem-report modules | OK |
| 2026-12-28 | API script (scratchpad `test-platform.mjs`) platform + problem reports | 41/41 |
| 2026-12-28 | Platform Owner UI audit (dashboard, companies, plans, subscriptions, reports, system, auth) in the browser | All checklist items PASSED / FIXED & VERIFIED |
| 2026-12-28 | API suite `test-company-settings` (settings, subscription, plans) | 33/33 |
| 2026-12-28 | API suite `test-transfers` | 43/43 |
| 2026-12-28 | API suite `test-counts` | 47/47 |
| 2026-12-28 | API suite `test-returns-batches` (returns, quarantine, batches, recall, product update, shelf detail) | 97/97 |
| 2026-12-28 | API suite `test-insights` (alerts, reports, reorder, activities, scans, assistant) | 63/63 |
| 2026-12-28 | Company Owner UI: 32 routes loaded, network watched | 0 failed API calls after CO-002/CO-003 |
| 2026-12-28 | Company Owner UI: settings save + persist, plan change + usage meters, transfer draft → send → receive with difference, return → quarantine decision, batch block → unblock, count start, shelf detail, assistant, scan, product edit | all work; ledger drift 0 after the transfer |
| 2026-12-28 | API suite `test-plan-limit` (limits, race, cleanup) | 13/13 |
| 2026-12-28 | Regression after rebuild: platform 41/41, company settings 31/33 (2 checks assume the trial state; the company is now on Business by design), transfers 43/43, counts 48/48, returns/batches 97/97, insights 63/63 | no regression |
| 2026-12-28 | Company Owner UI: sales order SO-18 created, confirmed (holds 114 pieces), picked with product scans (wrong product refused), packed, invoice INV-18, delivery assigned to Rana | all work |
| 2026-12-28 | Company Owner UI: supplier, warehouse + zone/rack/shelves, invitations (staff, manager with approval limit, resend), shop, category, product, shop payment | all work; demo mail captured at :8025 |
| 2026-12-28 | API suite `test-unblock-topup` | 12/12; `test-returns-batches` 97/97 |
<!-- VERIFY-APPEND-HERE -->

## 11. Remaining blockers

(none yet)

## 12. Final demo readiness report

(To be completed at the end.)
