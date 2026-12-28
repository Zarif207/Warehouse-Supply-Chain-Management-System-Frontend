# StockFlow: Recorded Demo Walkthrough (about 12 minutes)

Local only. Frontend http://localhost:3000, mail capture http://localhost:8025.
Password for every account: `stockflow-demo-2026`. Login page: http://localhost:3000/login, open "Demo logins" (bottom-right), pick the role, press **Log in**.
Company slug `city-traders` is TBD (confirm against the demo database before recording).
Log out between roles (account menu, Log out). Keep the mail tab open.

Accounts: platform@, owner@, manager@, staff@, sales@, supplier@ (all `@example.com`), plus tania.sultana@example.com (Chattogram staff).

Do not show (not built): edit a warehouse, change a team member, record a supplier payment, screenshot on a problem report.

## 1. Platform owner, platform@example.com (1.5 min)
1. Log in; you land on `/platform/dashboard`; point at companies, trials and "Problems waiting".
2. Open Companies (`/platform/companies`); show owner, plan, status; open one company drawer.
3. Open Plans (`/platform/plans`); show price, limits and the free-trial length.
4. Open Problem reports (`/platform/problem-reports`); show the Open tab. Do not answer yet.
5. Log out.

## 2. Company owner, owner@example.com (2.5 min)
1. Log in; show the dashboard (`/workspace/city-traders/dashboard`): stock, orders, money owed, "Use soon" card.
2. Open Purchase orders; open PO-16, which waits for the owner's approval because it is above the manager's BDT 50,000 limit.
3. Approve PO-16.
4. Open Team (`/employees`); show roles, status and invitations.
5. Open Batches; open one batch and show its status.
6. Open Opening balances (`/opening-balances`); show stock, shop dues and supplier dues entries.
7. Log out.

## 3. Warehouse manager, manager@example.com (3 min)
1. Log in; show the manager dashboard.
2. Purchase orders: create a new PO within the BDT 50,000 limit and submit it.
3. Receiving: count the delivery of an approved PO (good and damaged, batch, expiry).
4. Receiving, Put away: place the goods on a shelf.
5. Sales orders: open a new order and confirm it.
6. Dispatch: create the delivery and assign it to a staff member.
7. Transfers: create a transfer to Chattogram; pick it from the new destinations list; send it.
8. Stock counts: open a finished count and approve it.
9. Log out.

## 4. Warehouse staff, staff@example.com, then tania.sultana@example.com (2 min)
1. Log in as staff; open My tasks.
2. Picking: pick the order lines by scanning products.
3. Packing: pack the order.
4. Dispatch: complete the delivery by entering the delivery code.
5. Stock counts: count one shelf (blind count) and submit.
6. Log out; log in as tania.sultana@example.com.
7. Transfers: receive the incoming transfer from the manager; enter received pieces.
8. Log out.

## 5. Shop sales, sales@example.com (1 min)
1. Log in; open Shops and dues (`/customers`); only assigned shops show.
2. Sales orders, New (`/sales-orders/new`): take an order for a shop.
3. Open the shop and record a payment (it stays "with collector").
4. Log out.

## 6. Supplier, supplier@example.com (0.5 min)
1. Log in; you land on `/portal/dashboard`; open Purchase orders.
2. Open the new order and say yes: accept with a promised date. (To show no: decline with a reason on another order.)
3. Log out.

## 7. Close the loop: problem report (1.5 min)
1. Log in as owner@example.com; open Help (`/help`), Report a problem, send it; it shows as Open.
2. Log out; log in as platform@example.com; open Problem reports; open the new report.
3. Start working, then Send answer; status shows Answered.
4. Log out; log in as owner@example.com; open Help; the answer is shown on the report.
5. Optional: log in as platform@example.com again and Mark as solved.

## Notes for the presenter
- Mail capture (http://localhost:8025) shows invitation and reset mails; it is cleared whenever the backend restarts.
- Every step must be rehearsed once before recording. Checked: TBD.
