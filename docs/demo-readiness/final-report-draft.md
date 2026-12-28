# StockFlow: Final Demo-Readiness Report (DRAFT)

> This is a skeleton. The main agent fills in every `TBD` at the end of the audit.
> Rule: do not write a number that was not measured. If something was not checked in a browser, say so.
> Source of truth for the numbers: `functional-audit-and-fix-plan.md` (run `node docs/demo-readiness/update-progress.mjs` first).
> Statuses in the issue tables below were copied from the master plan when this file was created. Re-check them before the report is final.

Report date: TBD
Environment audited: local only (frontend `next dev` on port 3000, backend on port 5000, local embedded PostgreSQL, local demo mail). Production was not written to.

---

## 1. Summary in one look

| Item | Value |
|---|---|
| Roles audited | TBD of 6 (Platform owner, Company owner, Warehouse manager, Warehouse staff, Shop sales, Supplier) |
| Screens (routes) checked | TBD of 71 routes listed in the master plan |
| Functional checks verified (passed or fixed and verified) | 177 of 204 (plan snapshot 2026-12-28 08:02 UTC; TBD at final) |
| Checks failed | 0 (plan snapshot; TBD at final) |
| Checks blocked (not built) | 3 (plan snapshot; TBD at final) |
| Checks not done | 24 pending or in progress (plan snapshot; TBD at final) |
| Issues found | 16 IDs in the plan (PO-001..PO-005, CO-001..CO-012, of which 3 are observations or not-built notes); TBD at final |
| Issues fixed and verified (local) | 13 in the plan (PO-001..004, CO-001,002,003,005,006,007,008,011,012); TBD at final |
| Missing APIs implemented | TBD |
| Final classification | TBD (READY FOR DEMO / READY WITH LIMITATIONS / NOT READY) |

---

## 2. Roles audited

| Role | Checks total | Passed | Fixed and verified | Failed | Blocked | Not done |
|---|---|---|---|---|---|---|
| Platform owner | TBD | TBD | TBD | TBD | TBD | TBD |
| Company owner | TBD | TBD | TBD | TBD | TBD | TBD |
| Warehouse manager | TBD | TBD | TBD | TBD | TBD | TBD |
| Warehouse staff | TBD | TBD | TBD | TBD | TBD | TBD |
| Shop sales | TBD | TBD | TBD | TBD | TBD | TBD |
| Supplier (portal) | TBD | TBD | TBD | TBD | TBD | TBD |
| Cross-role workflows (A to G) | TBD | TBD | TBD | TBD | TBD | TBD |
| Final regression | TBD | TBD | TBD | TBD | TBD | TBD |
| **Total** | TBD | TBD | TBD | TBD | TBD | TBD |

Note: shops have no login. The "Shop" role is served by the demo account Shop sales (staff with a sales permission).

## 3. Screens

| Area | Routes in the app | Routes opened in a browser | Routes with a failed API call |
|---|---|---|---|
| Platform (`/platform/*`) | 7 (6 sidebar pages + 1 detail) | TBD | TBD |
| Company workspace (`/workspace/[companySlug]/*`) | TBD | TBD | TBD |
| Supplier portal (`/portal/*`) | 4 | TBD | TBD |
| Public and sign-in pages | TBD | TBD | TBD |

## 4. Functionalities tested and working

| Module | Tested | Working | Notes |
|---|---|---|---|
| Platform: dashboard, companies, plans, subscriptions, problem reports, system | TBD | TBD | TBD |
| Warehouses and locations | TBD | TBD | TBD |
| Team and invitations | TBD | TBD | TBD |
| Suppliers | TBD | TBD | TBD |
| Products and categories | TBD | TBD | TBD |
| Inventory, batches, movements | TBD | TBD | TBD |
| Purchase orders and receiving | TBD | TBD | TBD |
| Sales orders, picking, packing, dispatch, invoices | TBD | TBD | TBD |
| Shops, dues and payments | TBD | TBD | TBD |
| Transfers, stock counts, returns and quarantine | TBD | TBD | TBD |
| Alerts, reports, activity, assistant, scan | TBD | TBD | TBD |
| Settings, subscription, help | TBD | TBD | TBD |
| Manager, staff, shop sales and supplier flows | TBD | TBD | TBD |

---

## 5. Issues found, fixed and verified

Status words used: FIXED & VERIFIED (locally), OPEN, NOT BUILT (recorded), OBSERVATION (not a defect).
"Production" is the same for every fixed row: **fixed locally only, pending deployment** (see section 9).

### 5.1 Platform owner

| ID | Title | Status (from master plan) | Final status |
|---|---|---|---|
| PO-001 | Dashboard: "Waiting for you" fails and three platform calls return 404 | FIXED & VERIFIED (locally) | TBD |
| PO-002 | Plans screen: "Plans are not available yet", trial card errors | FIXED & VERIFIED (locally) | TBD |
| PO-003 | Problem reports: list, detail and commands do not exist on the server | FIXED & VERIFIED (locally) | TBD |
| PO-004 | System screen: service health and platform settings fail | FIXED & VERIFIED (locally) | TBD |
| PO-005 | Observations (read-only Subscriptions screen, suspend reason not saved, no Profile page, dev-only Next.js message) | OBSERVATION | TBD |

### 5.2 Company owner

| ID | Title | Status (from master plan) | Final status |
|---|---|---|---|
| CO-001 | Eleven owner/manager screens call backend routes that do not exist (404) | FIXED & VERIFIED (locally) | TBD |
| CO-002 | Start a count: the "Counter" list is empty (list limit 200 above the backend cap of 100) | FIXED & VERIFIED (locally) | TBD |
| CO-003 | Reports and Activity: supplier dues disagree with the dashboard; Activity fails with an empty warehouse filter | FIXED & VERIFIED (locally) | TBD |
| CO-004 | Observations that are not defects, or are limits of this build | OBSERVATION | TBD |
| CO-005 | Plan limits not enforced when a warehouse is created or a person is invited | FIXED & VERIFIED (locally) | TBD |
| CO-006 | Shop page does not reconcile after a return (credit missing from history) | FIXED & VERIFIED (locally) | TBD |
| CO-007 | Help: "Report a problem" is a local demo and never reaches Platform support | FIXED & VERIFIED for the company side | TBD |
| CO-008 | A product cannot be deactivated or reactivated | FIXED & VERIFIED (locally) | TBD |
| CO-009 | Features the spec lists that neither the UI nor the API offers (not built, recorded) | NOT BUILT (recorded) | TBD |
| CO-010 | Opening stock and opening dues screen is demo-only; nothing is saved | OPEN | TBD |
| CO-011 | Allowing a blocked batch again leaves the orders it freed short for good | FIXED & VERIFIED (locally) | TBD |
| CO-012 | Small copy and link fixes (dashboard "Use soon" link, recall "1 shops") | FIXED & VERIFIED (locally) | TBD |

### 5.3 Issues found in later phases (Manager, Staff, Shop sales, Supplier, workflows, regression)

| ID | Title | Status | Final status |
|---|---|---|---|
| TBD | TBD | TBD | TBD |

### 5.4 Counts

| Measure | Count |
|---|---|
| Issues found | TBD |
| Fixed and verified locally | TBD |
| Open | TBD |
| Not built (recorded as limitations) | TBD |
| Observations (not defects) | TBD |

---

## 6. Missing APIs implemented

Both lists come from the master plan section 9. Counts are TBD.

| Group | What was added | Issue |
|---|---|---|
| Platform | `GET /platform/problem-reports`, `GET /platform/problem-reports/:id`, `GET /platform/plans`, `PATCH /platform/plans/:id`, `GET/PATCH /platform/settings`, `GET /platform/health` | PO-001 to PO-004 |
| Problem reports (company side) | `POST /problem-reports`, `GET /problem-reports`, `POST /problem-reports/:id/start`, `/solve`, `/replies` | PO-003, CO-007 |
| Company settings | settings, subscription, plans, change plan | CO-001 |
| Operations | transfers, stock counts, returns and quarantine, batches (block, unblock, recall), alerts, reports, activities, reorder suggestions, scan, assistant | CO-001 |
| Products and shelves | `PATCH /products/:id` (owner-only `isActive`), `GET /shelves/:id` | CO-001, CO-008 |
| Rules added to existing APIs | plan limits on warehouses and invitations, shop ledger with returns, batch unblock top-up, supplier dues from `balanceDue`, empty warehouse filter accepted | CO-003, CO-005, CO-006, CO-011 |
| Added in later phases | TBD | TBD |

Total new endpoints: TBD. New database tables: TBD (the master plan lists 2 tables from the first migration and 11 from the second).

## 7. Seed data added

| Data | Where | Why | Local only? |
|---|---|---|---|
| TBD | TBD | TBD | TBD |

Local demo accounts (password `stockflow-demo-2026`, local demo database only): platform@example.com, owner@example.com, manager@example.com, staff@example.com, sales@example.com, supplier@example.com.

## 8. Remaining failures and blockers

| ID | What | Type (failed / blocked / not built / not verified) | Impact on a demo | Workaround |
|---|---|---|---|---|
| CO-INV-05 | Opening balances (stock, shop dues, supplier dues) | FAILED at the time of writing (see CO-010) | TBD | TBD |
| CO-WH-04 | Edit a warehouse after creation | BLOCKED (not built) | TBD | TBD |
| CO-TEAM-07 | Change a team member's role, warehouses or status | BLOCKED (not built) | TBD | TBD |
| CO-SUP-05 | Record a payment to a supplier | BLOCKED (not built) | TBD | TBD |
| TBD | TBD | TBD | TBD | TBD |

The full list of known limitations is in the companion file (see section 9).

## 9. Pending deployment

Nothing is deployed. Production is still broken for the screens fixed in this audit.
Full list of backend and frontend items, the two migrations and the advice on how to deploy safely:
[known-limitations-and-production-pending.md](./known-limitations-and-production-pending.md)

| Item | Value |
|---|---|
| Backend migrations pending | 2 (`20261228100000_add_problem_reports`, `20261228120000_add_operations_tables`), plus TBD from later phases |
| Backend deploy before frontend | Yes (advice) |
| Anything run against production | None (to be confirmed by the main agent at the end) |

---

## 10. Localhost links

Ports: frontend http://localhost:3000, backend http://localhost:5000, demo mail http://localhost:8025.
Company slug used below: `city-traders` (to be confirmed by the main agent against the demo database).
Demo password for every account: `stockflow-demo-2026` (local only).

### 10.1 General

| What | Link |
|---|---|
| Login (use the "Demo logins" control, then press Log in) | http://localhost:3000/login |
| Backend health | http://localhost:5000/health/ready |
| Demo mail (captures invitations and reset mails) | http://localhost:8025 |

### 10.2 Platform owner (platform@example.com)

| Page | Link |
|---|---|
| Dashboard | http://localhost:3000/platform/dashboard |
| Companies | http://localhost:3000/platform/companies |
| Plans | http://localhost:3000/platform/plans |
| Subscriptions | http://localhost:3000/platform/subscriptions |
| Problem reports | http://localhost:3000/platform/problem-reports |
| One problem report | http://localhost:3000/platform/problem-reports/REPORT_ID |
| System | http://localhost:3000/platform/system |

### 10.3 Company owner (owner@example.com)

| Page | Link |
|---|---|
| Dashboard | http://localhost:3000/workspace/city-traders/dashboard |
| My tasks | http://localhost:3000/workspace/city-traders/my-tasks |
| Warehouses | http://localhost:3000/workspace/city-traders/warehouses |
| Team | http://localhost:3000/workspace/city-traders/employees |
| Suppliers | http://localhost:3000/workspace/city-traders/suppliers |
| Products | http://localhost:3000/workspace/city-traders/products |
| Inventory | http://localhost:3000/workspace/city-traders/inventory |
| Stock movements | http://localhost:3000/workspace/city-traders/inventory/movements |
| Batches | http://localhost:3000/workspace/city-traders/batches |
| Purchase orders | http://localhost:3000/workspace/city-traders/purchase-orders |
| Receiving | http://localhost:3000/workspace/city-traders/receiving |
| Reorder planner | http://localhost:3000/workspace/city-traders/reorder-planner |
| Sales orders | http://localhost:3000/workspace/city-traders/sales-orders |
| Picking | http://localhost:3000/workspace/city-traders/picking |
| Packing | http://localhost:3000/workspace/city-traders/packing |
| Dispatch | http://localhost:3000/workspace/city-traders/dispatch |
| Invoices | http://localhost:3000/workspace/city-traders/invoices |
| Shops and dues | http://localhost:3000/workspace/city-traders/customers |
| Transfers | http://localhost:3000/workspace/city-traders/transfers |
| Stock counts | http://localhost:3000/workspace/city-traders/stock-adjustments |
| Returns and quarantine | http://localhost:3000/workspace/city-traders/returns |
| Alerts | http://localhost:3000/workspace/city-traders/alerts |
| Reports | http://localhost:3000/workspace/city-traders/reports |
| Activity | http://localhost:3000/workspace/city-traders/activity |
| Assistant | http://localhost:3000/workspace/city-traders/ai-assistant |
| Scan | http://localhost:3000/workspace/city-traders/scan |
| Opening balances (demo-only screen, see CO-010) | http://localhost:3000/workspace/city-traders/opening-balances |
| Settings | http://localhost:3000/workspace/city-traders/settings |
| Subscription | http://localhost:3000/workspace/city-traders/settings/subscription |
| Help | http://localhost:3000/workspace/city-traders/help |

### 10.4 Warehouse manager (manager@example.com)

Same pages as the owner, except Settings and Subscription. Purchase orders, suppliers and the reorder planner are for owner and manager only.
Exact list to be confirmed by the main agent after the Manager phase.

### 10.5 Warehouse staff (staff@example.com)

| Page | Link |
|---|---|
| Dashboard | http://localhost:3000/workspace/city-traders/dashboard |
| My tasks | http://localhost:3000/workspace/city-traders/my-tasks |
| Scan | http://localhost:3000/workspace/city-traders/scan |
| Receiving | http://localhost:3000/workspace/city-traders/receiving |
| Picking | http://localhost:3000/workspace/city-traders/picking |
| Packing | http://localhost:3000/workspace/city-traders/packing |
| Dispatch (deliver) | http://localhost:3000/workspace/city-traders/dispatch |

Exact list to be confirmed by the main agent after the Staff phase.

### 10.6 Shop sales (sales@example.com)

| Page | Link |
|---|---|
| Sales orders | http://localhost:3000/workspace/city-traders/sales-orders |
| New sales order | http://localhost:3000/workspace/city-traders/sales-orders/new |
| Shops and dues | http://localhost:3000/workspace/city-traders/customers |

Exact list to be confirmed by the main agent after the Shop sales phase.

### 10.7 Supplier (supplier@example.com)

| Page | Link |
|---|---|
| Dashboard | http://localhost:3000/portal/dashboard |
| Purchase orders | http://localhost:3000/portal/purchase-orders |
| Payments | http://localhost:3000/portal/payments |

---

## 11. Recommended demo walkthrough (9 steps)

Tip: use one browser window and log out between roles. Keep the demo mail page (http://localhost:8025) open in another tab.
Every step below must be re-checked by the main agent before the demo. Mark each one: TBD.

| Step | Who | What to show | Where | Checked |
|---|---|---|---|---|
| 1 | Platform owner | Companies, their plans and trial dates; the plans and limits page | `/platform/dashboard`, `/platform/companies`, `/platform/plans` | TBD |
| 2 | Company owner | Dashboard: stock, orders, money owed, "Use soon" card | `/workspace/city-traders/dashboard` | TBD |
| 3 | Company owner (or Shop sales) | Create a sales order, then confirm, pick, pack, invoice, create the delivery, complete it, record the shop payment | `sales-orders`, `picking`, `invoices`, `dispatch`, `customers` | TBD |
| 4 | Warehouse manager | Create a purchase order, submit it, approve it within the approval limit, receive the goods and put them on a shelf | `purchase-orders`, `receiving` | TBD |
| 5 | Company owner or manager | Stock transfer between two warehouses: draft, send, receive | `transfers` | TBD |
| 6 | Company owner or manager | Stock count: start, count, approve | `stock-adjustments` | TBD |
| 7 | Company owner or manager | Shop return and the quarantine decision | `returns` | TBD |
| 8 | Company owner, then Platform owner | Owner reports a problem from Help. Platform owner opens it, answers it, marks it solved | `help`, then `/platform/problem-reports` | TBD |
| 9 | Supplier | Supplier portal: see an order, accept it with a promised date | `/portal/dashboard`, `/portal/purchase-orders` | TBD |

Do not show in a demo (not built, see the companion file): editing a warehouse, changing a team member, recording a supplier payment, a screenshot on a problem report.
Opening balances is a demo-only screen unless CO-010 is closed: TBD.

---

## 12. Readiness classification

Allowed words (pick exactly one): READY FOR DEMO, READY WITH LIMITATIONS, NOT READY.

| Question | Answer |
|---|---|
| Classification | TBD |
| Why (two or three short sentences, with numbers) | TBD |
| What a presenter must avoid | TBD (start from the "Do not show" line in section 11) |
| What must happen before production | See section 9 |

---

## 🔴 Red flags

Draft items known from the master plan when this file was created. The main agent confirms, edits or removes each one.

- Nothing is deployed. Production is still broken for the platform dashboard, plans, system, problem reports and eleven owner screens until the backend and two migrations are deployed.
- Everything was verified on a local setup only. Production was not tested. Browser checks used an isolated browser, not the owner's own Chrome session.
- Opening balances is a demo-only screen and saves nothing (CO-010 was OPEN, checklist CO-INV-05 FAILED at the time of writing).
- Three spec features are not built: edit warehouse, change team member, record supplier payment.
- Subscription-inactive enforcement and the opening-stock lock are not enforced.
- The backend `.env` `DATABASE_URL` points at the same host as production. It must not be used for tests.
- What was NOT verified in a browser: TBD.
- Anything else the main agent finds: TBD.

### TO ADD

- (nothing added yet)
