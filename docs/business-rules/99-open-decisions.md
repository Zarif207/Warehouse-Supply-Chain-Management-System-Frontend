# Open decisions, ambiguities and document conflicts (DEC)

The PRD does not answer these questions, or the documents disagree. Nothing in the business rules picks an answer; rules that depend on one point here. **Recommendations are suggestions for the team, not decisions.**

To close a decision: the team agrees, the PRD is updated if a rule changes, the affected rules lose their `DEC-nn` tag, and the entry below is marked **Decided** with the date and the answer.

"Needed before" shows the latest safe moment to decide: **Schema** (before the ERD and Prisma schema are frozen), **API** (before the OpenAPI contract of that module), or **Build** (before that feature is coded).

## Document conflicts

| ID | Conflict | Sources | Recommendation | Needed before |
| --- | --- | --- | --- | --- |
| DEC-01 | The proposal (Claude Doc) describes a different product from the PRD: 5 in-company roles (owner, warehouse manager, purchaser, sales staff, floor worker) instead of owner, manager, staff with SR permission and supplier; 12 different features (AI forecaster, Snap-to-Receive, live 3D twin, pick paths, supplier scorecards, no-code approval rules); real payments via SSLCommerz or Stripe; SMS; Socket.IO; Redux Toolkit; Free, Pro and Business plans. The PRD rules these out or differs: 2D map, email only, test-mode payments, polling, TanStack Query, Starter and Business plans. | Proposal vs PRD, `.ai/domain.md` | Align the proposal with the PRD before submission (suggestions laid in the proposal doc). Keep the proposal's "extraordinary" items only where the PRD has them (FEFO, recall, offline scan, AI assistant, reorder planner). | Proposal submission (Dec 16, 10:00) |
| DEC-02 | Backend framework: Express (repo, proposal) or NestJS (brief). | Brief vs repo | Already open in `.ai/domain.md`. Decide before the first API contract. | API |
| DEC-03 | Authentication: undecided in the repo; brief plans Better Auth with email and Google. | Brief vs repo | Already open. PRD needs email and Google sign-in, invitations and immediate logout of inactive users (`BR-TEN-032`); check the chosen tool supports all three. | Schema |
| DEC-04 | Supplier price lists (products, buying price, carton size, minimum order, delivery days per supplier) are proposed but not in the PRD. This also decides which supplier's delivery days the reorder planner uses when a product has several suppliers (`BR-INS-007`). | `.ai/domain.md` | Leave price lists out of this version; add one "main supplier" per product for the planner. | Schema |
| DEC-35 | The project context (older) has 4 roles, no supplier login, separate putaway and quality tasks assigned by managers, and Platform Admin activation. The PRD has 5 roles with supplier login, receiving and putaway in one step, and an automatic trial. | Context vs PRD | Follow the PRD (team decision of 2026-12-15 already settles supplier login and SR). Treat the context as background only. | — |

## Tenancy, accounts and plans

| ID | Question | Options | Recommendation | Affects | Needed before |
| --- | --- | --- | --- | --- | --- |
| DEC-05 | What does the Platform Admin "activate or suspend" do, given that registration starts the trial at once? | a) No suspension in this version; b) suspension = read-only like an ended plan; c) suspension = no login | (b): reuses the ended-plan rules, easy to explain. | `BR-TEN-010`, `BR-PLT-006`, matrix | Schema |
| DEC-06 | Can one person (one email) be an employee of two companies, or an employee and a supplier? | a) One company per employee account, never also a supplier; b) many companies with a company switcher | (a) for this version; suppliers already have multi-company accounts. | `BR-ROLE-003`, `BR-TEN-025`, `BR-PTY-004` | Schema |
| DEC-07 | Can the company owner change (transfer ownership) or leave? | a) Not in this version; b) Platform Admin can reassign the owner | (a); owner cannot be made inactive. | `BR-TEN-012`, `BR-TEN-034` | Build |
| DEC-08 | How are plan limits counted and enforced? Do inactive employees count as users? What limits apply during the trial? What happens when a company moves to a plan with lower limits than it uses? | — | Count active employees only; trial = Business limits; on downgrade, block new invitations and warehouses but never deactivate anything automatically. | `BR-TEN-024`, `BR-LOC-002`, `BR-PLT-001`, `BR-PLT-002`, `BR-PLT-004` | Build |
| DEC-09 | After the trial or plan ends, which actions besides the PRD list are allowed: new sales orders, transfers, stock counts, invitations, returns? | — | Allow returns, counts and quarantine decisions (they protect stock accuracy); block new sales orders, transfers and invitations. | `BR-PLT-005` | Build |
| DEC-33 | When a user asks for another company's or another warehouse's record, does the API answer "not found" (404) or "forbidden" (403)? | — | 404 for records outside the user's company or warehouses (hides existence); 403 for actions the role cannot do on visible records. | `BR-TEN-003`, `EC-ROLE-01` | API |

## Warehouse operations

| ID | Question | Options | Recommendation | Affects | Needed before |
| --- | --- | --- | --- | --- | --- |
| DEC-10 | Which operations need an explicit task assigned to a staff member? The PRD assigns counts and deliveries; the context also assigns receiving, putaway and picking. | a) Only counts and deliveries; others open to any staff of the warehouse; b) every operation is a task | (a), with "Today's tasks" listing open receipts and pick lists for the warehouse. | `BR-RCV-001`, `BR-FUL-002`, staff dashboard | Schema |
| DEC-11 | Is quarantine one area per warehouse, and must staff choose a shelf in the same receiving step, or can good pieces wait in a receiving area? | a) One quarantine per warehouse, shelf chosen in the same step; b) add a receiving area as a third location type | (a); simpler and matches "become available only after staff choose a shelf". | `BR-LOC-008`, `BR-RCV-006`, `BR-INV-*` | Schema |
| DEC-12 | At receiving, "missing" is measured against what: the order's remaining quantity, or the quantity on the supplier's delivery note (challan)? | a) Missing = remaining expected − good − damaged; b) staff enter the challan quantity, missing = challan − good − damaged | (b) for partial deliveries to make sense; otherwise every partial delivery shows large "missing" figures. | `BR-RCV-003`, supplier scorecards | Schema |
| DEC-13 | Is disposing of pieces that arrived damaged (never paid for) a company loss? | — | No: report them separately as "supplier damage", not in the loss value. | `BR-RET-010`, loss report | Build |
| DEC-16 | What identifies a batch: product + batch number, or product + batch number + expiry date (+ supplier)? | — | Product + batch number + expiry date; reject a known batch number arriving with a different expiry date unless a manager confirms. | `BR-RCV-005`, batch table | Schema |
| DEC-17 | Is the expiry date itself still sellable, and in which time zone is "expired" calculated? | — | Sellable through the end of the expiry date, Bangladesh time; expired from 00:00 the next day. | `BR-BAT-002`, `BR-INV-013` | Build |
| DEC-18 | When the FEFO batch is on several shelves, or two batches share an expiry date, which is reserved first? | — | Earliest expiry, then earliest receiving date, then shelf sort order (fewest shelves). | `BR-SO-022` | Build |
| DEC-19 | How is an order shown when re-reservation after a block or expiry leaves it short? | a) New status "Short"; b) a flag and alert, status unchanged | (b): keeps the PRD status list unchanged. | `BR-SO-024`, `BR-BAT-004` | API |
| DEC-20 | When an order is cancelled during Picking or Packed, where are the picked goods? The PRD has no staging location. | a) Goods stay recorded on their shelf; staff get a "return to shelf" task; b) picking moves stock to a packing area | (a) for this version. | `BR-SO-030` | Build |
| DEC-26 | Does a Draft transfer hold stock? Must the creating manager also manage the destination? | — | Draft holds nothing; availability checked at send. Source manager only; destination staff and managers confirm arrival. | `BR-TRF-002`, `BR-TRF-003` | Build |
| DEC-27 | How are missing transfer pieces accounted for: loss at buying price, and who is responsible? | — | Record as transfer loss at buying price in the loss report, linked to the transfer; no automatic blame. | `BR-TRF-007` | Build |
| DEC-28 | During a count, is the shelf frozen? Are quarantine areas counted? Does a "missing from shelf" report during picking start a count automatically? | — | No freeze (the PRD recount rule covers movement); quarantine counted only in whole-warehouse counts; a missing-from-shelf report suggests a count, does not start one. | `BR-CNT-008`, `BR-CNT-010`, `BR-FUL-006` | Build |
| DEC-29 | When does opening stock entry close for a warehouse? | a) Owner presses "Finish opening stock" per warehouse; b) closes at the first receipt or sale | (a): explicit and easy to test. | `BR-INV-021` | Schema |
| DEC-30 | Does scanning a carton barcode add a full carton? Do products have separate piece and carton barcodes? | — | One barcode per product in this version; a scan adds one piece; staff type cartons. | `BR-SCN-007` | Schema |
| DEC-31 | Can batch tracking be switched on or off after a product has stock? Can a never-used product be deleted? | — | Lock the setting once any stock or order exists; allow deleting products with no records at all. | `BR-CAT-007`, `BR-CAT-008` | Schema |
| DEC-32 | Can a warehouse be closed or deactivated, and what happens to its stock and staff? | — | Not in this version; a warehouse with stock cannot be closed. | `BR-LOC-012` | Build |
| DEC-36 | A manager may block a batch, and the block applies in all warehouses. Can a manager of one warehouse block a batch stored in warehouses they do not manage, and see those warehouses on the batch page? | a) Yes, blocking is company-wide safety; b) owner only when the batch is in other warehouses | (a) for blocking (safety first), but show other warehouses' quantities only as totals. | `BR-BAT-001`, `BR-BAT-003`, matrix | API |
| DEC-37 | Can staff move goods from one shelf to another outside orders, transfers and counts? | — | Add a simple "move" by managers (ledger `MOVE`), or leave out; the PRD does not include it. | `BR-INV-015` | Schema |

## Orders and money

| ID | Question | Options | Recommendation | Affects | Needed before |
| --- | --- | --- | --- | --- | --- |
| DEC-14 | Does a purchase order created by the owner still go through Waiting for approval? | — | Owner's orders go straight from Draft to Approved, recorded as "approved by owner". | `BR-PO-007` | API |
| DEC-15 | Who may edit a Waiting-for-approval purchase order, and may an SR edit or cancel their own Pending sales order? | — | Nobody edits while waiting (send back first). An SR may edit or cancel their own Pending order; nobody else's. | `BR-PO-003`, `BR-SO-007`, matrix | API |
| DEC-21 | Do shops belong to a warehouse ("the shops of their warehouse"), and can an SR have more than one warehouse? | a) Shops are company-wide, SR sees all; b) each shop has a home warehouse, SR sees shops of their warehouse | (b), and an SR has exactly one warehouse. | `BR-ROLE-006`, `BR-SO-002`, `BR-PTY-016` | Schema |
| DEC-22 | Prices and costs: are selling and buying prices per company or per warehouse? Which buying price is used for stock value, loss value and the below-cost warning: the product's current buying price or the batch's purchase-order price? | — | Company-wide prices. Use the receiving price of the batch for stock value and loss (more accurate), and the product's buying price for the warning. | `BR-CAT-006`, `BR-SO-012`, `BR-INS-021`, `BR-RET-010` | Schema |
| DEC-23 | Credit limit check: what counts towards the limit? | — | Shop due + this order's total − shop balance, compared at confirmation. | `BR-SO-025` | Build |
| DEC-24 | Is there a time limit for shop returns after delivery? | — | No time limit in this version. Expired returned pieces use the reason "expired" and can only be disposed of or sent back (`BR-RET-011`). | `BR-RET-001` | Build |
| DEC-25 | Do pieces returned at the shop enter quarantine (and stock) when staff record them at the shop, or when they are brought back to the warehouse? | — | When recorded at the shop, matching the PRD example table; a missing return is then found by counting quarantine. | `BR-RET-005` | Build |
| DEC-38 | Can a shop's balance be paid back to the shop in cash? | — | Not in this version; balance is only used for future orders. | `BR-PAY-016` | Build |

## Platform

| ID | Question | Options | Recommendation | Affects | Needed before |
| --- | --- | --- | --- | --- | --- |
| DEC-34 | Live updates: polling every few seconds (brief) or Socket.IO (proposal)? | — | Polling every 10 seconds on open dashboards (brief, PRD wording); reconsider only if time allows. | `BR-INS-025` | Build |
