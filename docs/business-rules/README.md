# StockFlow (Mojud) business rules

This folder defines how the business and the system must behave, module by module. Data modeling, the database schema, OpenSpec specifications and OpenAPI contracts build on it. It contains no code.

**Status:** Draft 1, 2026-12-15. Waiting for team review. Nothing here changes `docs/PRD.md`; it makes the PRD rules exact and lists what the PRD leaves open.

## Sources and precedence

1. `docs/PRD.md` (version 1.0) wins over every other source.
2. `docs/brief.md` is background. It is used only where the PRD is silent.
3. The team project context (4 roles, 11-step workflow, inventory example) and the submitted proposal are older. Their conflicts with the PRD are listed in [99-open-decisions.md](99-open-decisions.md#document-conflicts).
4. Where all sources are silent, the rule is marked **Derived** (needed to build the feature and follows from a PRD rule) or points to an open decision (`DEC-nn`). Derived rules need team confirmation before the schema is frozen; nothing else in this folder is invented.

## Tags on every rule

| Tag | Meaning |
| --- | --- |
| `[PRD]` | Stated in the PRD. Do not change without updating the PRD first. |
| `[Brief]` | Stated in the brief and not contradicted by the PRD. |
| `[Derived]` | Not stated, but required for a PRD rule to work. Confirm in review. |
| `[DEC-nn]` | Blocked by an open decision. Build only the agreed part. |

## ID scheme

- Business rule: `BR-<MODULE>-<nnn>`, for example `BR-SO-004`.
- Acceptance criterion: `AC-<MODULE>-<nn>`, written as Given–When–Then.
- Edge case: `EC-<MODULE>-<nn>`.
- Open decision: `DEC-<nn>`, defined only in `99-open-decisions.md`.

IDs are permanent. A removed rule keeps its ID and is marked **Withdrawn**. A new rule takes the next free number in its module.

## Modules

| Code | File | Covers |
| --- | --- | --- |
| ROLE | [00-roles-and-permissions.md](00-roles-and-permissions.md) | Roles, permission flags, access scopes and the company-wide permission matrix |
| TEN | [01-tenancy-and-accounts.md](01-tenancy-and-accounts.md) | Company isolation, registration, invitations, employees, warehouse access |
| LOC | [02-warehouses-and-locations.md](02-warehouses-and-locations.md) | Warehouses, zones, racks, shelves, quarantine area, warehouse map |
| CAT | [03-products.md](03-products.md) | Products, codes, barcodes, cartons, prices, batch tracking, inactive products |
| PTY | [04-suppliers-and-shops.md](04-suppliers-and-shops.md) | Supplier records and accounts, shops, credit limits |
| INV | [05-inventory-and-ledger.md](05-inventory-and-ledger.md) | Stock buckets, available stock, ledger, atomic changes, opening stock, quarantine |
| PO | [06-purchase-orders.md](06-purchase-orders.md) | Purchase orders, approval, supplier portal, supplier payables, debit notes |
| RCV | [07-receiving.md](07-receiving.md) | Receiving, quality check and putaway |
| SO | [08-sales-orders.md](08-sales-orders.md) | Sales orders, confirmation, FEFO reservation, prices, discounts, credit warning |
| PAY | [09-shop-payments.md](09-shop-payments.md) | Shop payments, dues, balances, cash handover |
| FUL | [10-fulfilment.md](10-fulfilment.md) | Picking, packing, delivery, delivery code, invoice |
| RET | [11-returns-and-quarantine.md](11-returns-and-quarantine.md) | Shop returns and quarantine decisions |
| BAT | [12-batches-and-recall.md](12-batches-and-recall.md) | Batch page, expiry, block, unblock, recall |
| TRF | [13-transfers.md](13-transfers.md) | Warehouse transfers and transfer suggestions |
| CNT | [14-stock-counts.md](14-stock-counts.md) | Stock counts and corrections |
| SCN | [15-scanning.md](15-scanning.md) | Barcode scanning and offline scan sync |
| INS | [16-insights.md](16-insights.md) | Reorder planner, AI assistant, dashboard, alerts, activity page |
| PLT | [17-platform.md](17-platform.md) | Plans, trial, demo data, demo login, emails, help and support |
| DEC | [99-open-decisions.md](99-open-decisions.md) | Open decisions, ambiguities and document conflicts |

## Rules that apply to every module

These are repeated here because every endpoint and table must follow them.

- **Company isolation.** Every company-owned record carries a company ID. The server finds the company, role, permissions and warehouses from the session on every request, never from the URL or the request body. See `BR-TEN-001` to `BR-TEN-006`.
- **Warehouse scope.** Managers and staff act only in their assigned warehouses; the owner acts in all of them. See `BR-ROLE-004`.
- **One stock module.** Only the inventory module changes stock, and every change writes a permanent ledger entry in one transaction. See `BR-INV-001` to `BR-INV-010`.
- **History is never rewritten.** Stock movements, payments, status changes and debit notes are never edited or deleted. A mistake is corrected by a new entry. The only exception is removing demo data (`BR-PLT-012`).
- **Status names are fixed.** Every screen, API and table uses the status names in this folder, which are the PRD names. The API uses the same words in `UPPER_SNAKE_CASE`, for example `WAITING_FOR_APPROVAL`.
- **Every status change is recorded** with the old status, new status, user, time and, where required, a reason.
- **Dangerous actions ask for confirmation:** cancelling an order, blocking a batch and removing demo data. `[PRD]`
- **Money** is in BDT, stored with two decimal places. **Quantities** are whole pieces. **Times** are stored in UTC and shown in Bangladesh time (UTC+6). `[PRD]` `[Derived]`

## Words

Terms follow the PRD glossary. Three terms are made exact here because the schema depends on them:

| Term | Exact meaning |
| --- | --- |
| In the warehouse (on-hand) | Pieces physically recorded in a warehouse, on shelves and in quarantine. Goods in transit and goods that have left for delivery are not included. |
| Reserved | Pieces held by reservation lines of confirmed sales orders that have not left the warehouse. |
| Available | In the warehouse − quarantine − reserved − expired or blocked pieces on shelves. Never below zero. |
| Shelf | The PRD word for a bin: the smallest storage location. Racks contain shelves; zones contain racks. |
| Quarantine | A non-sellable area of each warehouse for damaged, returned, expired or suspicious pieces. See `DEC-11`. |
