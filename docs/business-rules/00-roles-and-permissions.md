# Roles and permissions (ROLE)

Sources: PRD "Roles and permissions", PRD feature rules, brief "Who will use it".

## Roles

| Role | Code | Belongs to | Scope |
| --- | --- | --- | --- |
| Platform Admin | `PLATFORM_ADMIN` | The platform | Companies, plans, limits, problem reports, system health. No company stock or orders. |
| Company Owner | `OWNER` | One company | Everything in the company, all warehouses. |
| Warehouse Manager | `MANAGER` | One company | Assigned warehouses only. |
| Warehouse Staff | `STAFF` | One company | Assigned warehouses only; own tasks. |
| Supplier | `SUPPLIER` | A supplier account linked to one or more companies | Only purchase orders sent to that supplier, per company. |

Customers (shops) and visitors are not roles. Shops never log in; visitors see public pages, the tracking page and registration. `[PRD]`

## Business rules

- **BR-ROLE-001** There are exactly five roles. An SR is a staff member with the `TAKE_SALES_ORDERS` permission, not a sixth role. `[PRD]`
- **BR-ROLE-002** Permission flags are set by the owner per employee, inside one company. `[PRD]`

  | Flag | Given to | Effect |
  | --- | --- | --- |
  | `TAKE_SALES_ORDERS` | Staff | Works as an SR: enters sales orders, records shop payments, sees SR data (`BR-ROLE-006`). |
  | `ADD_SHOPS` | Staff with `TAKE_SALES_ORDERS` | Can add new shops. `[PRD]` Requiring `TAKE_SALES_ORDERS` first is `[Derived]`. |
  | `APPROVE_PURCHASE_ORDERS` + `approvalLimit` (BDT) | Manager | Can approve purchase orders whose total is at or below the limit, including their own. `[PRD]` |

- **BR-ROLE-003** An employee has exactly one role in a company. Changing the role or flags takes effect on the employee's next request; it does not log them out. `[Derived]` Whether one person can work for two companies is open: `DEC-06`.
- **BR-ROLE-004** Managers and staff can read and act only in warehouses assigned to them. The owner can act in all warehouses. Assignment is a list; it may hold more than one warehouse. `[PRD]`
- **BR-ROLE-005** Company-level records (products, suppliers, shops, prices) are visible to all employees of the company, within what their role may see. Creating or changing them follows the matrix below. `[Derived]` Whether shops belong to a warehouse is open: `DEC-21`.
- **BR-ROLE-006** An SR sees the shops, products, selling prices and available stock of their warehouse, and how much each shop owes. An SR sees only the sales orders they entered. `[PRD]`
- **BR-ROLE-007** A supplier sees only purchase orders sent to them, plus their payments, dues and debit notes. With several companies, each company's data is shown separately and never combined. `[PRD]`
- **BR-ROLE-008** The Platform Admin manages companies and plans and cannot read or change any company's stock, orders, shops or suppliers. A problem report shows the admin only what is in the report. `[PRD]`
- **BR-ROLE-009** Every permission is checked on the server for every request: company, role, flags and warehouse. Hiding a button is never the only protection. `[PRD]`
- **BR-ROLE-010** Inactive employees cannot log in, and their open sessions end at once. `[PRD]`
- **BR-ROLE-011** Nobody approves their own work where the PRD says so: stock counts (`BR-CNT-006`). A manager may approve their own purchase order within their limit (`BR-PO-006`). `[PRD]`

## Permission matrix

Legend: **✓** allowed in the user's scope · **W** only in assigned warehouses · **Own** only records the user created or is assigned to · **P** only with the named permission flag · **—** not allowed. "SR" means staff with `TAKE_SALES_ORDERS`. A blank Platform Admin column means "—".

### Company, users and setup

| Action | Owner | Manager | Staff | SR | Supplier | Platform Admin |
| --- | --- | --- | --- | --- | --- | --- |
| View and edit company settings | ✓ | — | — | — | — | — |
| Create, edit warehouses | ✓ | — | — | — | — | — |
| Invite employees, set role, flags and warehouses | ✓ | — | — | — | — | — |
| Make an employee inactive | ✓ | — | — | — | — | — |
| Invite a supplier to the portal | ✓ | ✓ `[Derived]` | — | — | — | — |
| Change subscription plan | ✓ | — | — | — | — | — |
| Activate or suspend a company, change plans and limits | — | — | — | — | — | ✓ (`DEC-05`) |
| Enter opening stock and opening dues | ✓ | W | — | — | — | — |
| Remove demo data | ✓ `[Derived]` | — | — | — | — | — |

### Catalog, locations and business partners

| Action | Owner | Manager | Staff | SR | Supplier | Platform Admin |
| --- | --- | --- | --- | --- | --- | --- |
| View products | ✓ | ✓ | ✓ | ✓ | — | — |
| Add or edit products, prices, barcodes | ✓ | ✓ | — | — | — | — |
| Make a product inactive | ✓ | — | — | — | — | — |
| Add or edit zones, racks, shelves | ✓ | W | — | — | — | — |
| View warehouse map | ✓ | W | W | — | — | — |
| Add or edit suppliers | ✓ | ✓ | — | — | — | — |
| View shops and their dues | ✓ | ✓ | — | W | — | — |
| Add shops | ✓ | ✓ | — | P `ADD_SHOPS` | — | — |
| Set a shop's credit limit and payment days | ✓ | ✓ | — | — | — | — |

### Buying and receiving

| Action | Owner | Manager | Staff | SR | Supplier | Platform Admin |
| --- | --- | --- | --- | --- | --- | --- |
| View purchase orders | ✓ | W | W (Accepted or Partly received only, for receiving) `[Derived]` | — | Own | — |
| Create, edit Draft, submit purchase order | ✓ | W | — | — | — | — |
| Approve or send back purchase order | ✓ | P (≤ limit) W | — | — | — | — |
| Cancel or close purchase order | ✓ | W | — | — | — | — |
| Accept or decline purchase order, set or change delivery date | For a supplier without login | W, for a supplier without login | — | — | Own | — |
| Receive goods and record quality check | ✓ | W | W | — | — | — |
| Record supplier payment, create debit note | ✓ | W `[Derived]` | — | — | — | — |
| View payables and debit notes | ✓ | W | — | — | Own | — |

### Selling, delivering and money

| Action | Owner | Manager | Staff | SR | Supplier | Platform Admin |
| --- | --- | --- | --- | --- | --- | --- |
| Enter a sales order | ✓ | W | — | W, Own | — | — |
| View sales orders | ✓ | W | W (tasks only) | Own | — | — |
| Edit or cancel a Pending sales order | ✓ | W | — | `DEC-15` | — | — |
| Confirm a sales order | ✓ | W | — | — | — | — |
| Cancel a Confirmed, Picking or Packed order | ✓ | W | — | — | — | — |
| Change a line price or give a discount | ✓ | W | — | — | — | — |
| Pick and pack | ✓ | W | W | — | — | — |
| Assign a delivery to staff | ✓ | W | — | — | — | — |
| Deliver, enter delivery code, record returns at the shop | ✓ | W | Own (assigned delivery) | — | — | — |
| Complete a delivery after 5 wrong codes | ✓ | W | — | — | — | — |
| Print or download an invoice | ✓ | W | Own | Own | — | — |
| Record a shop payment | ✓ | W | Own (at delivery) | W (shops of their warehouse) | — | — |
| Confirm cash handed in by a collector | ✓ | W | — | — | — | — |
| Record returned goods | ✓ | W | W | — | — | — |
| Decide what happens to quarantined goods | ✓ | W | — | — | — | — |

### Warehouse operations and insight

| Action | Owner | Manager | Staff | SR | Supplier | Platform Admin |
| --- | --- | --- | --- | --- | --- | --- |
| Create and send a transfer | ✓ | W (source) | — | — | — | — |
| Confirm transfer arrival | ✓ | W (destination) | W (destination) | — | — | — |
| Start and assign a stock count | ✓ | W | — | — | — | — |
| Count stock | ✓ | W | W (assigned) | — | — | — |
| Approve a count difference | ✓ | W, not own count | — | — | — | — |
| Block, unblock a batch, send a recall | ✓ | W; the block applies in all warehouses (`DEC-36`) | — | — | — | — |
| Link an unknown barcode to a product | ✓ | ✓ | — | — | — | — |
| Use reorder planner, AI assistant | ✓ | W | — | — | — | — |
| View activity page | ✓ (company) | W | — | — | — | — |
| Report a problem | ✓ | ✓ | ✓ | ✓ | ✓ `[Derived]` | — |
| Answer problem reports, view system health | — | — | — | — | — | ✓ |

Delete is not in the matrix because business records are never hard-deleted: employees and products become inactive, orders are cancelled, and history is corrected with new entries (`BR-INV-004`, `BR-CAT-008`). Empty shelves and draft records follow their own module rules.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-ROLE-01 | A manager calls an API for a warehouse they are not assigned to, using a valid record ID. | Rejected as not found; nothing is read or changed. (`DEC-33`) |
| EC-ROLE-02 | A staff member without `TAKE_SALES_ORDERS` posts a sales order. | Rejected as forbidden. |
| EC-ROLE-03 | The owner removes `TAKE_SALES_ORDERS` from an SR who has Pending orders. | Existing orders stay; the SR can no longer see or create them; managers handle them. `[Derived]` |
| EC-ROLE-04 | A manager's approval limit is lowered while a purchase order waits. | The limit at the moment of approval applies. `[Derived]` |
| EC-ROLE-05 | A supplier serving two companies opens the portal. | Orders, payments and debit notes are grouped per company; no totals across companies. |
| EC-ROLE-06 | The Platform Admin opens a company's problem report. | Sees the report, its screenshot and the auto-saved page, user and time only. |

## Acceptance criteria

- **AC-ROLE-01** Given a manager assigned only to Dhaka, when they request the stock list of Chattogram, then the server returns not found and the response contains no Chattogram data.
- **AC-ROLE-02** Given a staff member with `TAKE_SALES_ORDERS` but not `ADD_SHOPS`, when they try to add a shop, then the request is forbidden.
- **AC-ROLE-03** Given an SR who entered order A and another SR who entered order B, when the first SR lists orders, then only order A is returned.
- **AC-ROLE-04** Given the Platform Admin, when they request any company's sales orders or stock, then the request is forbidden.
- **AC-ROLE-05** Given a supplier linked to companies X and Y, when they list purchase orders, then each order shows its company and no order from a third company appears.
- **AC-ROLE-06** Given a hidden button in the UI, when the matching API is called directly without permission, then it is rejected.
