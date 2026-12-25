# Priority plan: from sign-up to the shop's payment

The first build pass covers one complete business flow and nothing else: a company signs up, buys goods, receives them, sells them, delivers them and gets paid. It has 65 of the 99 screens, in ten steps. The other 34 wait.

A screen is in this pass when it is a step of the flow, or when a step cannot be reached or its record cannot be found again without it. Every action of these 65 screens runs on an endpoint that is in `openapi.json` today. The database needs one step first: the setup script below.

## Rules of this pass

1. Work step by step, 1 to 10. Two people may work on screens of the same step. Start the next step when the check of the step passes.
2. The full plan of a screen is behind its link; its task is in `tasks.md` of the same change.
3. **Do not build a gap in this pass.** Where a screen names an ID of [missing-apis.md](missing-apis.md), do what "Until then" says there: leave the part out. This wins over the sentence in the tasks that says to build the entry in the backend.
4. A button, link, card or menu item that leads to a later screen is not shown. A menu area without a ready page is not shown.
5. Pages of later screens that exist in the code stay as they are. They are out of the menu, and nobody works on them.
6. **Start page after log in**, until the dashboards are built: the owner sees 3.3 until the setup is finished; after that the owner and managers open Purchase orders (10.1), staff open Arrivals (11.1), suppliers open their portal (18.2).
7. **Phone menu for staff**, until 15.1 and 17.4 are built: Receive (11.1), Shelves (11.5), Pick (15.2), Deliver (15.6), More.
8. Codes are typed (a hand scanner types too). The camera and scans without internet come with 15.1.
9. Do the contract tasks of a change (group "Contract alignment") before its first screen, only for the endpoints of the current step. The group "Finish" stays open until the later screens of that change are built.
10. The design rules do not change: [index.md](spec-planning/index.md), [ui-corrections.md](../design/ui-corrections.md) and [ui-references.md](ui-references.md).

## The ten steps

**Step 0, in the backend repo.** Run the setup script `pnpm db:setup` once on every database (written on 2026-12-25; it still has to be committed and reviewed there). Running it again changes nothing. It creates:

- the platform settings with a trial of 30 days; without them `POST /companies` answers 503, so step 2 cannot finish
- the two plans, Starter and Business, with the prices and limits of the PRD (Subscription plans)
- the first Platform Admin, with a confirmed email; no form creates this person

The pages of the Platform Admin (19.1 to 19.8) are later. Nobody has to approve a new company, so the flow does not wait for them.

Before step 1, compare the error codes and the envelope (task 6.2 of `add-api-client-and-env`). Its task 6.1, removing the old auth rewrite, follows at the end of step 2, when every auth call uses the new path.

### Step 1. Foundation

The frame, list, form and the four states that every later step uses.

Change: `integrate-session-and-company`

1. [1.1 App shell](../../openspec/changes/integrate-session-and-company/screens/01-shared-layout.md)
2. [1.2 Data table](../../openspec/changes/integrate-session-and-company/screens/01-shared-layout.md)
3. [1.3 Form](../../openspec/changes/integrate-session-and-company/screens/01-shared-layout.md)
4. [1.4 Empty, loading, error and not allowed](../../openspec/changes/integrate-session-and-company/screens/01-shared-layout.md)

**Check:** A signed-in person sees the frame with only the ready pages in the menu.

### Step 2. Sign up, log in and company

An owner signs up, confirms the email, logs in, creates the company and sets up the first warehouse.

Change: `integrate-session-and-company`

1. [2.1 Sign up](../../openspec/changes/integrate-session-and-company/screens/02-sign-up-and-log-in.md)
2. [2.2 Verify email](../../openspec/changes/integrate-session-and-company/screens/02-sign-up-and-log-in.md)
3. [2.3 Log in](../../openspec/changes/integrate-session-and-company/screens/02-sign-up-and-log-in.md)
4. [2.4 Forgot password](../../openspec/changes/integrate-session-and-company/screens/02-sign-up-and-log-in.md)
5. [2.5 Reset password](../../openspec/changes/integrate-session-and-company/screens/02-sign-up-and-log-in.md)
6. [2.6 Choose a workspace](../../openspec/changes/integrate-session-and-company/screens/02-sign-up-and-log-in.md)
7. [3.1 Create company](../../openspec/changes/integrate-session-and-company/screens/03-company-setup.md)
8. [3.2 Set up the first warehouse](../../openspec/changes/integrate-session-and-company/screens/03-company-setup.md)
9. [3.3 Trial started and setup checklist](../../openspec/changes/integrate-session-and-company/screens/03-company-setup.md)

**Check:** A new owner lands on the checklist (3.3) of their own company.

### Step 3. Warehouse and team

More warehouses, zones, racks and shelves, then the people who work there.

Change: `integrate-master-data-api`, `integrate-workspace-insights-api`, `integrate-session-and-company`

1. [6.1 Warehouses](../../openspec/changes/integrate-master-data-api/screens/06-warehouses-and-shelves.md)
2. [6.2 New warehouse](../../openspec/changes/integrate-master-data-api/screens/06-warehouses-and-shelves.md)
3. [6.3 Warehouse detail](../../openspec/changes/integrate-master-data-api/screens/06-warehouses-and-shelves.md)
4. [6.4 Zones, racks and shelves](../../openspec/changes/integrate-master-data-api/screens/06-warehouses-and-shelves.md)
5. [4.1 Team members](../../openspec/changes/integrate-workspace-insights-api/screens/04-team-and-access.md)
6. [4.2 Invite a team member](../../openspec/changes/integrate-workspace-insights-api/screens/04-team-and-access.md)
7. [4.3 Invitation link and resend](../../openspec/changes/integrate-workspace-insights-api/screens/04-team-and-access.md)
8. [2.7 Accept an invitation](../../openspec/changes/integrate-session-and-company/screens/02-sign-up-and-log-in.md)

**Check:** A manager and a staff member accept their invitation and see only their warehouse.

### Step 4. Suppliers and products

Who the company buys from and what it buys and sells.

Change: `integrate-master-data-api`, `integrate-platform-and-portal-api`

1. [8.1 Suppliers](../../openspec/changes/integrate-master-data-api/screens/08-suppliers.md)
2. [8.2 New supplier](../../openspec/changes/integrate-master-data-api/screens/08-suppliers.md)
3. [8.3 Supplier detail](../../openspec/changes/integrate-master-data-api/screens/08-suppliers.md)
4. [8.4 Invite a supplier to the portal](../../openspec/changes/integrate-master-data-api/screens/08-suppliers.md)
5. [18.1 Supplier accepts the invitation](../../openspec/changes/integrate-platform-and-portal-api/screens/18-supplier-portal.md)
6. [7.1 Product catalog](../../openspec/changes/integrate-master-data-api/screens/07-products.md)
7. [7.2 New product](../../openspec/changes/integrate-master-data-api/screens/07-products.md)

**Check:** A product with a main supplier exists; the supplier has a portal login, or none is needed.

### Step 5. Purchase order and supplier answer

Order, approval, and the answer of the supplier in the portal or by phone.

Change: `integrate-stock-and-purchasing-api`, `integrate-platform-and-portal-api`

1. [10.1 Purchase orders](../../openspec/changes/integrate-stock-and-purchasing-api/screens/10-purchase-orders.md)
2. [10.2 New purchase order](../../openspec/changes/integrate-stock-and-purchasing-api/screens/10-purchase-orders.md)
3. [10.3 Purchase order draft: send for approval](../../openspec/changes/integrate-stock-and-purchasing-api/screens/10-purchase-orders.md)
4. [10.4 Approve or send back](../../openspec/changes/integrate-stock-and-purchasing-api/screens/10-purchase-orders.md)
5. [18.2 Portal home and company picker](../../openspec/changes/integrate-platform-and-portal-api/screens/18-supplier-portal.md)
6. [18.3 Portal: purchase orders](../../openspec/changes/integrate-platform-and-portal-api/screens/18-supplier-portal.md)
7. [18.4 Portal: accept or decline an order](../../openspec/changes/integrate-platform-and-portal-api/screens/18-supplier-portal.md)
8. [10.5 Record the supplier’s answer](../../openspec/changes/integrate-stock-and-purchasing-api/screens/10-purchase-orders.md)
9. [10.6 Follow a purchase order and close it](../../openspec/changes/integrate-stock-and-purchasing-api/screens/10-purchase-orders.md)

**Check:** An order goes from draft to accepted with a promised day; a manager cannot approve above their limit.

### Step 6. Receive and put on a shelf

Count, check batch and damage, print the receipt, put the good pieces on a shelf.

Change: `integrate-stock-and-purchasing-api`, `integrate-platform-and-portal-api`

1. [11.1 Arrivals](../../openspec/changes/integrate-stock-and-purchasing-api/screens/11-receiving-and-putaway.md)
2. [11.2 Count a delivery](../../openspec/changes/integrate-stock-and-purchasing-api/screens/11-receiving-and-putaway.md)
3. [11.3 Quality check: batch, expiry, damage](../../openspec/changes/integrate-stock-and-purchasing-api/screens/11-receiving-and-putaway.md)
4. [11.4 Goods receipt](../../openspec/changes/integrate-stock-and-purchasing-api/screens/11-receiving-and-putaway.md)
5. [11.5 Waiting for a shelf](../../openspec/changes/integrate-stock-and-purchasing-api/screens/11-receiving-and-putaway.md)
6. [11.6 Put goods on a shelf](../../openspec/changes/integrate-stock-and-purchasing-api/screens/11-receiving-and-putaway.md)
7. [18.5 Portal: what arrived](../../openspec/changes/integrate-platform-and-portal-api/screens/18-supplier-portal.md)

**Check:** Good pieces are free to sell only after they stand on a shelf; damaged ones stay in quarantine.

### Step 7. Shops and sales orders

The shop with its credit terms, the order, and the reservation by a manager.

Change: `integrate-master-data-api`, `integrate-sales-fulfillment-api`

1. [9.1 Shops and dues](../../openspec/changes/integrate-master-data-api/screens/09-shops.md)
2. [9.2 New shop](../../openspec/changes/integrate-master-data-api/screens/09-shops.md)
3. [9.3 Shop detail](../../openspec/changes/integrate-master-data-api/screens/09-shops.md)
4. [9.4 Credit limit and payment days](../../openspec/changes/integrate-master-data-api/screens/09-shops.md)
5. [13.1 Sales orders](../../openspec/changes/integrate-sales-fulfillment-api/screens/13-sales-orders.md)
6. [13.2 New sales order](../../openspec/changes/integrate-sales-fulfillment-api/screens/13-sales-orders.md)
7. [13.3 Pending sales order](../../openspec/changes/integrate-sales-fulfillment-api/screens/13-sales-orders.md)
8. [13.4 Confirm and reserve stock](../../openspec/changes/integrate-sales-fulfillment-api/screens/13-sales-orders.md)
9. [13.5 Delivered order](../../openspec/changes/integrate-sales-fulfillment-api/screens/13-sales-orders.md)

**Check:** A confirmed order holds its pieces; too little stock is refused; over the limit needs a reason.

### Step 8. Pick, pack and invoice

Collect, pack, and the invoice that packing makes.

Change: `integrate-sales-fulfillment-api`

1. [15.2 Orders to pick](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)
2. [15.3 Pick an order](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)
3. [15.4 Pack an order](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)
4. [14.1 Invoices](../../openspec/changes/integrate-sales-fulfillment-api/screens/14-invoices-and-payments.md)
5. [14.2 Invoice](../../openspec/changes/integrate-sales-fulfillment-api/screens/14-invoices-and-payments.md)

**Check:** A packed order has one invoice that can be opened and printed.

### Step 9. Deliver

Give it to a staff member, send it out, deliver it and take money, or mark it as failed and try again.

Change: `integrate-sales-fulfillment-api`

1. [15.5 Assign a delivery](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)
2. [15.6 Dispatch](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)
3. [15.7 Send the goods out](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)
4. [15.8 Complete a delivery and take payment](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)
5. [15.9 Failed delivery and new attempt](../../openspec/changes/integrate-sales-fulfillment-api/screens/15-picking-packing-and-delivery.md)

**Check:** A delivered order raises what the shop owes; a failed one can go out again.

### Step 10. Shop payment

Money the shop pays later, split over its open orders.

Change: `integrate-sales-fulfillment-api`

1. [14.3 Record a payment and split it](../../openspec/changes/integrate-sales-fulfillment-api/screens/14-invoices-and-payments.md)
2. [14.4 Shop ledger: bills and payments](../../openspec/changes/integrate-sales-fulfillment-api/screens/14-invoices-and-payments.md)

**Check:** The ledger shows the payment, and the due of the shop is 0.

## What these screens leave out for now

| Screen | Left out until the gap is built |
|---|---|
| 1.1 App shell | trial card (API-5-2); number at the bell (API-17-2) |
| 3.3 Trial started and setup checklist | "Your free trial runs until…" (API-5-2) |
| 6.1 Warehouses | "Your trial allows 5" (API-5-2) |
| 6.2 New warehouse | limit of the plan before saving (API-5-2) |
| 6.4 Zones, racks and shelves | delete an empty shelf (API-6-2) |
| 4.1 Team members | Change access (opens 4.4) (API-4-1) |
| 8.3 Supplier detail | payments, debit notes, day to pay (API-8-2) |
| 8.4 Invite a supplier to the portal | typing or changing the address (API-8-1) |
| 7.1 Product catalog | category chips (API-7-1) |
| 10.1 Purchase orders | one call per column, "726 of 1,208" (API-10-1) |
| 18.3 Portal: purchase orders | "Change the day" on an accepted order (API-18-1) |
| 18.4 Portal: accept or decline an order | another day after saying yes (API-18-1) |
| 10.6 Follow a purchase order and close it | Record a payment for this order (API-8-2) |
| 9.3 Shop detail | open orders in the time line (API-9-1) |
| 13.1 Sales orders | chips Open and Delivered, not paid (API-13-1) |
| 13.2 New sales order | category chips in the grid (API-7-1) |
| 13.3 Pending sales order | "Reduce to 14" on a short line (owner, manager) (API-13-2) |
| 13.4 Confirm and reserve stock | "Reduce to 14 and confirm" (API-13-2) |
| 15.3 Pick an order | "Less is there" (API-15-1); the manager’s answer: another shelf or fewer pieces (API-15-2) |
| 14.1 Invoices | stamps, chips and the two parts of a bar as of today (API-14-1) |
| 14.2 Invoice | state in the left list (API-14-1) |
| 15.6 Dispatch | "Copy link and code" (API-15-3) |
| 15.7 Send the goods out | email with link and code when leaving (API-15-3) |
| 15.8 Complete a delivery and take payment | code, "Some came back", manager’s override (API-15-4) |
| 15.9 Failed delivery and new attempt | "Bring it back to the warehouse" (API-15-5) |
| 14.4 Shop ledger: bills and payments | "Correct this payment" (API-14-2); "Money was handed in" (API-14-3); credit for returned goods (API-16-5) |

Links to later screens that are drawn on these screens and are not shown now: trial card, help, assistant and bell (1.1), "Enter opening stock" (3.3), the link to the plan page (6.2), "See batches" and "Decide" (6.3), "Change access" (4.1), the product page (7.1).

What the backend refuses in this pass, so the UI must not promise it:

- A payment above what the shop owes, or before the delivery (14.3, 15.8).
- A delivery where the shop takes only a part (15.8).
- A delivery for somebody who is not staff of that warehouse, or for an order that is not packed (15.5).
- A portal invitation for a supplier without a saved email (8.4). Ask for the email in 8.2.

## The last check: one story from start to end

Run it with four logins (owner, manager, staff, supplier) on the real backend, on a computer and on a phone. No page may show demo data.

| Do | Expect |
|---|---|
| Order 100 bottles at BDT 50, approve, let the supplier accept | Order is accepted; nothing is owed |
| Receive 90 good and 10 damaged | 90 wait for a shelf, 10 are in quarantine; BDT 4,500 is owed to the supplier |
| Put the 90 on a shelf | 90 are free to sell |
| Enter an order of 20 at BDT 70 and confirm it | 20 are held, 70 are free |
| Pick and pack | One invoice of BDT 1,400 |
| Send it out and deliver it, take BDT 1,000 | The shop owes BDT 400; the order is partly paid |
| Record BDT 400 later | The shop owes 0; the order is paid |

## Later, in this order

Do not start these before step 10 is checked.

| Order | What | Screens | Why there |
|---|---|---|---|
| 1 | Bring failed goods back | part of 15.9 (API-15-5) | Without it, goods of a delivery that fails for good never return to stock |
| 2 | Start pages, tasks and stock pages | 17.1, 17.2, 17.3, 17.4, 12.1, 12.2, 12.3, 7.3 | Most of the API exists |
| 3 | Returns, part deliveries, delivery code and quarantine | 16.3, parts of 15.6, 15.7, 15.8 | The PRD wants returns in the first version |
| 4 | Scanning with the camera and without internet, warehouse map | 15.1, 6.5 | The PRD wants scanning in the first version |
| 5 | Money that is left: advances, extra payments, corrections, hand-in, supplier payments | parts of 14.3, 14.4, 8.3, 10.6; 18.6 | Advances and extra payments (PRD, Shop payments and dues) have no entry in missing-apis.md yet; write it first |
| 6 | Opening stock, access of members, company settings | 3.4, 4.4, 5.1 | |
| 7 | Transfers, counts, batches and recall, reorder planner | 16.1, 16.2, 12.4, 12.5, 12.6 | |
| 8 | Plan, trial and platform admin | 5.2, 19.1, 19.2, 19.3, 19.4, 19.5, 19.8 | Stopping new purchase orders and receiving after the trial, and the limits of a plan (PRD, Subscription plans), have no entry yet; write it first |
| 9 | Alerts, reports, history, assistant, help and problem reports | 17.5, 17.6, 17.7, 17.8, 5.3, 19.6, 19.7 | |
