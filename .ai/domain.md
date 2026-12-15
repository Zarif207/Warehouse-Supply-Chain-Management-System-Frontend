# StockFlow domain

## Requirement sources
- `docs/PRD.md` (version 1.0) holds the business rules: roles and permissions, stock rules, order statuses, and each feature's steps, rules, examples and "Done when" checks. Read only the section the task needs; list its headings with `rg "^#" docs/PRD.md`.
- `docs/business-rules/` (draft, 2026-12-15) makes the PRD exact per module: rule IDs (`BR-SO-021`), permission matrix, status workflows, edge cases and acceptance criteria. Rules tagged `[Derived]` or `DEC-nn` still need team confirmation; open questions are in `docs/business-rules/99-open-decisions.md`. The PRD wins over this folder.
- `docs/brief.md` is the earlier background: problem, goals, stack plan, risks and demo story. Where it differs from the PRD, the PRD wins.
- This file is a short orientation summary. If it disagrees with the PRD, follow the PRD, unless the point is listed under Open conflicts; then ask the team and report it.

## Workflow
Supplier > Purchase Order > Goods Receiving > Quality Inspection > Putaway > Inventory > Sales Order > Stock Reservation > Picking > Packing > Dispatch. Transfers, stock counts and adjustments, returns, batch recall, shop payments, alerts and reports support this flow.

## MVP roles and actions
- **Platform Admin:** manage companies, plans and limits; activate or suspend workspaces.
- **Company Owner:** manage company settings; create warehouses; assign managers; invite staff and roles; view company-wide reports.
- **Warehouse Manager:** manage zones, racks, bins, SKUs, suppliers and customers; run purchase orders, receiving, quality checks, putaway, sales orders, reservations, transfers, picking/packing/dispatch assignments, stock counts, discrepancies and alerts.
- **Warehouse Staff:** complete assigned tasks; receive, inspect, put away, pick, pack, dispatch, transfer, count stock and report exceptions. With the owner's "Take sales orders" permission, a staff member works as an SR: enters sales orders, records shop payments and, with "Add shops", adds shops. SR is a permission, not a sixth role.
- **Supplier:** logs in to the supplier portal; accepts or declines purchase orders, gives delivery dates, and sees payments, dues and debit notes. One account can serve several companies. A supplier who does not log in stays a business record, and the owner or a manager records the answer given by phone.

Customers (shops) are business records, never accounts; they get only a tracking link and a delivery code. Visitors can view public pages and register a company.

## Later roles
Platform Super Admin; Company Admin; Procurement Manager; Inventory Manager; Sales & Order Manager; Goods Receiving Staff; Quality Control Inspector; Picking Staff; Packing Staff; Dispatch Staff; Finance Manager; Inventory Auditor; Customer.

## Core modules
Company/Users/Permissions; Warehouse & Storage Locations; Product Catalog; Suppliers & Customers; Inventory Engine & Stock Movement Ledger; Purchase Orders; Receiving, Quality Check & Putaway; Sales Orders & Stock Reservation; Picking, Packing & Dispatch; Warehouse Transfers; Stock Counts, Adjustments & Audit.

## System behavior
Inventory updates create stock movements and audit history. Prevent overselling. Surface alerts for actionable exceptions. Rules that shape most screens (details and examples in `docs/PRD.md`):
- A sales order stays Pending until a manager or owner confirms it; only confirmation reserves stock, and dispatch removes it. Reservation takes the batch that expires first.
- Payment status is separate from order status. Shops can pay in full, in part or later; the app records payments and dues, it does not take online payments.
- Damaged, returned and suspicious goods go to quarantine first. Suppliers are owed only for good pieces.
- Stock records are never edited or deleted; a mistake is corrected with a new record. Employees and products are made inactive, not deleted.

## Glossary
- **PO:** Purchase Order.
- **GRN:** Goods Received Note, the record of received goods.
- **SKU:** Stock Keeping Unit, a product identifier.
- **Putaway:** moving checked goods into assigned storage locations.
- **Reservation:** stock allocated to an order but not yet dispatched.
- **Bin / rack / zone:** storage location / shelving structure / warehouse area. The PRD calls a bin a "shelf".
- **On-hand:** physically recorded stock; **reserved:** allocated stock; **available:** on-hand minus quarantine, reserved, and expired or blocked stock.
- **Batch:** goods made together with one expiry date; batch tracking can be turned off per product. **FEFO:** first expiry, first out.
- **Quarantine:** goods that cannot be sold until a manager decides what happens to them.
- **SR:** a staff member with permission to take sales orders from shops.
- **Due (baki):** money a shop still owes. **Debit note:** a record that reduces what the company owes a supplier because goods were bad.

## Settled differences (team, 2026-12-15)
- Product name: not final yet. StockFlow (this repository) and Mojud (brief and PRD) mean the same product; do not rename anything until the team decides.
- Data fetching: keep TanStack Query, as recorded in this repository, even though the brief names RTK Query.
- Supplier login and the SR permission are in the MVP, as the PRD says.
- Missing PRD screens are listed as planned routes in `.ai/rules/routing.md`.

## Open conflicts
Do not choose one; ask the team.
1. Backend: the backend has its own repository, which has no code yet. This repository says Express; the brief says NestJS. Record contracts in `.ai/memory/backend-sync.md` only when a teammate shares them.
2. Authentication: undecided here; the brief plans Better Auth with email and Google login.
3. Supplier price lists (products, buying price, carton size, minimum order and delivery days per supplier) are proposed but not yet in the PRD.
