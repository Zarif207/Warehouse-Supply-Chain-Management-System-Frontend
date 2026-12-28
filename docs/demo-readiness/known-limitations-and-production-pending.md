# StockFlow: Known Limitations and Production Pending

> Companion to `functional-audit-and-fix-plan.md` (the master plan). This file is plain-English and short.
> Nothing in this file has been deployed. Everything marked "fixed" was fixed and verified on the **local**
> demo setup only. Production has not been written to.

Last checked against the master plan and the two repos on 2026-12-28.

---

## 1. Known limitations (not built, not hidden)

These things do not exist in this build. We list them so nobody is surprised in a demo.
None of them is a broken screen. Each one is either missing on purpose or left for after the demo.

| # | Limitation | What it means in plain words | Reference |
|---|---|---|---|
| a | No way to edit a warehouse after it is created | There is no screen and no endpoint to change a warehouse's name, address or manager later. | Checklist CO-WH-04 (BLOCKED); master plan CO-009 |
| b | No way to change a team member | There is no screen and no endpoint to change a member's role, warehouses or status. | Checklist CO-TEAM-07 (BLOCKED); master plan CO-009 |
| c | No supplier payment recording | The owner cannot record a payment made to a supplier. Supplier dues come from the supplier balance kept by receiving. | Checklist CO-SUP-05 (BLOCKED); master plan CO-004, CO-009 |
| d | No screenshot on problem reports | The picture picker was removed because the API has no upload field. We did not pretend to send a picture. | Master plan CO-007, CO-009 |
| e | Problem-report reference has no sequence | The reference `PR-xxxxxx` is made from the first six characters of the report id (upper case). There is no running number. | `src/modules/company/help/help-report.ts` |
| f | No per-staff "Take sales orders" switch | The spec asks for a switch per staff member. It does not exist. The backend rule `sales-order:create` is open to all staff (`EVERYONE`) and there is no database column for it. | `src/app/common/utils/permissions.ts` in the backend repo |
| g | Quarantine decisions for shop returns only | Damaged goods from goods receiving or from a transfer difference sit on the quarantine shelf and show in Inventory and Batches. They have no decision screen. | Master plan CO-004 |
| h | The assistant has no language model | It answers from fixed rules and live data. Preset questions work. Anything it cannot match gets "could not answer". It never makes an answer up. | Master plan CO-004 |
| i | Subscription-inactive rule not enforced | The code `SUBSCRIPTION_INACTIVE` is not implemented in the backend. An inactive subscription does not block the workspace. | Checked: no match in backend `src` |
| j | Opening-stock lock not enforced | `company.openingLockedAt` is read and returned by the settings API, but nothing checks it. Also, the Opening balances screen is demo-only (see master plan CO-010, status OPEN at the time of writing). | Checked: backend `company-settings.service.ts` only reads it |
| k | Two kinds of warehouse filter | The warehouse selector in the header controls: dashboard, activity, assistant, alerts, reports and sales orders. **Inventory** and **Stock movements** use their own warehouse filter inside the page. | Master plan CO-SHELL-02 |
| l | Staff can open two stock pages by URL | Staff can type `/inventory` and `/inventory/movements` and open them. They only see their own warehouse, so no data leaks. These pages are not in their menu. | To be confirmed by the main agent (Staff phase) |
| m | Recall email does not track goods back | After a recall email goes out, the goods are not tracked back automatically. Shops with no email are shown as "call by phone". | Master plan CO-INV-04 |
| n | Emails only land in the local demo mail page | Invitation and confirmation mails are captured by the local demo mail page at http://localhost:8025. Nothing leaves the machine in this environment. | Master plan section 2 |

Other things the master plan already records (not defects):

- There is no Profile page, Account settings page or Notifications screen. The account menu has the name, the role and **Log out** only.
- Shops have no login. The "Shop" role is served by the demo account **Shop sales** (staff with a sales permission).
- "Send back" (return to supplier) removes the pieces from quarantine and writes a ledger movement. No supplier credit note is booked.
- Receiving scans are checked and stored. They do not create stock. Stock is created by the goods receipt form.
- The suspend-company dialog asks "Why?" but says the reason is not saved.
- The Subscriptions screen for the platform owner is read-only.

### TO ADD

> For the main agent to append to. Add new limitations here as the audit continues (Manager, Staff, Shop sales,
> Supplier, workflows, final regression). Use the same table format.

- (nothing added yet)

---

## 2. Pending on production (nothing is deployed)

Production is **broken today** for the screens below. The fixes exist only on the local machine.
Nothing has been committed, pushed or deployed.

### 2.1 Backend

Repo: `E:\Projects\warehouse-management\Warehouse-Supply-Chain-Management-System-Backend`

**New database migrations** (both are in `prisma/migrations`, both are additive):

| Migration | What it adds | Why |
|---|---|---|
| `20261228100000_add_problem_reports` | Enum `problem_report_status` (OPEN, IN_PROGRESS, ANSWERED, CLOSED). Tables `problem_report` and `problem_report_reply`. | Problem reports: company sends, platform owner answers. |
| `20261228120000_add_operations_tables` | 13 new enums and 11 tables: `transfer`, `transfer_item`, `transfer_status_history`, `stock_count`, `stock_count_item`, `shop_return`, `shop_return_item`, `quarantine_decision`, `batch_status_history`, `scan_event`, `assistant_entry`. | Transfers, stock counts, returns and quarantine, batch history, scans and assistant. The master plan also says it adds the TR / CNT / RET document sequences and check constraints (not re-checked in the SQL for this file). |

**New or changed backend code:**

| Item | Why (one line) |
|---|---|
| Module `problem-report` | Company reports reach the platform owner (`/problem-reports`, `/platform/problem-reports`). |
| Platform config (plans, settings, health) | The platform dashboard, Plans and System screens called routes that did not exist (404). |
| Company settings, subscription and plans | Settings and Subscription screens (and the plan card in the shell) had no backend. |
| Module `transfer` | Warehouse transfers screen had no backend. |
| Module `stock-count` | Stock counts screen had no backend. |
| Module `shop-return` (returns and quarantine) | Returns and quarantine screen had no backend. |
| Module `batch` | Batches screen (block, unblock, recall) had no backend. |
| Module `insight` | Alerts, reports, activity and reorder suggestions had no backend. |
| Module `scan` | Scan page had no backend. |
| Module `assistant` | The assistant screen had no backend. |
| `PATCH /products/:id` with owner-only `isActive` | Lets the owner deactivate and reactivate a product. A manager gets 403 `OWNER_ONLY`. |
| `GET /shelves/:id` | Shelf detail page needs it. |
| Plan limits on creating warehouses and inviting people (`module/company/plan-limit.ts`) | Before, a Starter company could add unlimited warehouses and people. Now `409 PLAN_LIMIT_REACHED`. |
| Shop ledger now includes returns | The credit from a return was invisible on the shop page. |
| Batch unblock gives held stock back (`BatchService.topUpAfterUnblock`) | Before, allowing a blocked batch again left the orders it freed short for good. No migration. |
| Supplier dues read from `balanceDue` | The Reports screen now shows the same figure as the dashboard. |

Also pending (smaller backend fixes from the master plan): the activities list accepts an empty warehouse filter, and the new permissions `problem-report:create` and `problem-report:read`.

### 2.2 Frontend

Repo: `E:\Projects\warehouse-management\Warehouse-Supply-Chain-Management-System-Frontend`

| Item | Why (one line) |
|---|---|
| Help module now uses `/problem-reports` | Before, "Report a problem" was a local demo and never reached the platform owner. |
| Product Deactivate / Reactivate (owner only) | New button and confirmation dialog for the new backend `isActive` field. |
| Shop history shows returns | New "Goods taken back" row on the shop page. |
| Staff list in the sales-orders service uses `limit: 100` | The backend allows at most 100 rows. Asking for 200 returned 422 and left the "Counter" pick-list empty (master plan CO-002). |
| Dashboard "Use soon" card links to Inventory "Expires soon" | The card used to open the unfiltered Products page. |
| Recall dialog singular and plural copy | It said "1 shops". |

### 2.3 How to deploy safely (advice only, nothing here was run)

1. **Do nothing against production until the owner decides.** No migration, no deploy, no seed.
2. **Take a backup** of the production database first.
3. **Run the two migrations on a copy first** (a restored backup). Check they apply cleanly.
4. **Deploy the backend before the frontend.** The new screens need the new backend routes.
5. Run the migrations on production only after the copy test passed and a backup exists.
6. After the deploy, check `/health/ready`, then log in as each role and open the main screens.
7. Do **not** run `seed-live.mjs` or `fill-live.mjs`. The master plan says they target production.
8. Be careful with the backend `.env`: its `DATABASE_URL` points at the same host as `.env.vercel` (production), so do not use it for tests.

---

## 3. Seed and demo data notes

- The local demo database is an embedded PostgreSQL (port 5544, database `stockflow_demo`), started by the existing `.local/demo/demo.mjs` harness in the backend repo. It was **not reset** for this audit.
- The demo login control on the login page ("Demo logins", bottom-right) fills the form. You then press **Log in**. It is only on when `NEXT_PUBLIC_DEMO_LOGIN=on`.

**Local-only demo credentials.** All six accounts use the same password: `stockflow-demo-2026`.
These exist in the local demo database only. They are not production accounts.

| Role | Email |
|---|---|
| Platform owner | platform@example.com |
| Company owner | owner@example.com |
| Warehouse manager | manager@example.com |
| Warehouse staff | staff@example.com |
| Shop sales (staff with sales permission) | sales@example.com |
| Supplier | supplier@example.com |

Seed data added during the audit: to be confirmed by the main agent (see `final-report-draft.md`).

## Added 2026-12-28 (late)

1. Opening balances: the company opening-lock (`openingLockedAt`) is not enforced, so entries can be repeated. A repeated dues-only request with the same Idempotency-Key adds the dues twice.
2. Staff can open `/inventory` and `/inventory/movements` by URL. The data is scoped to their own warehouse, so nothing leaks.
3. There is no per-staff "Take sales orders" switch; any staff member can create sales orders.
4. After the last stock-count line is approved, the page jumps to another count (minor).
5. The mail capture page at http://localhost:8025 is in-memory and is cleared on every backend restart.
