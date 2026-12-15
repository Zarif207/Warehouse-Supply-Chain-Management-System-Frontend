# Warehouses and storage locations (LOC)

Sources: PRD "Roles and permissions", feature 9 "Warehouse map", "Subscription plans"; project context (zones, racks, bins).

## Business rules

- **BR-LOC-001** Only the owner creates and edits warehouses. A warehouse has a name (unique in the company) and an address. `[PRD]` (owner) `[Derived]` (fields)
- **BR-LOC-002** The number of warehouses cannot exceed the plan limit: Starter 1, Business 5. `[PRD]`
- **BR-LOC-003** Locations form a tree: warehouse → zone → rack → shelf. Stock is stored only on shelves or in quarantine. `[PRD]` `[Derived]` (only shelves hold stock)
- **BR-LOC-004** The owner, or a manager of that warehouse, adds and edits zones, racks and shelves, and places racks on the map grid. `[PRD]`
- **BR-LOC-005** A shelf code is unique inside its warehouse. Codes are shown on pick lists, so they must be short and readable, for example `A-03-12`. `[Derived]`
- **BR-LOC-006** Shelves have a sort order inside the warehouse. Pick lists follow this order. `[PRD]` (pick list in shelf order) `[Derived]` (stored order)
- **BR-LOC-007** A shelf, rack or zone that holds goods cannot be deleted. An empty one can be deleted. `[PRD]` (shelf) `[Derived]` (rack, zone)
- **BR-LOC-008** Each warehouse has one quarantine area. It is created with the warehouse, cannot be deleted, and never appears as a shelf for putaway or picking. `[Derived]` `DEC-11`
- **BR-LOC-009** The map shows each shelf in one of four states, with a colour and a short text label: empty, in use, expiring soon, blocked or expired. If a shelf qualifies for several states, it shows the most severe: blocked or expired, then expiring soon, then in use. `[PRD]` (states) `[Derived]` (priority)
- **BR-LOC-010** Clicking a shelf shows its products, batches and quantities. Searching for a product marks every shelf that holds it. On phones, the map can be shown as a list. `[PRD]`
- **BR-LOC-011** Staff can view the map of their warehouses; they cannot change it. `[PRD]` (used by staff) `[Derived]` (read only)
- **BR-LOC-012** Whether a warehouse can be closed or deactivated is open: `DEC-32`.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-LOC-01 | A manager deletes a shelf holding 5 pieces. | Rejected: "This shelf holds goods." |
| EC-LOC-02 | Two shelves are given the code `A-01-01` in one warehouse. | The second is rejected. The same code in another warehouse is allowed. |
| EC-LOC-03 | A Starter company creates a second warehouse. | Blocked with an upgrade message. |
| EC-LOC-04 | A shelf holds one expiring-soon batch and one blocked batch. | The map shows "blocked or expired". |
| EC-LOC-05 | A user chooses quarantine as a putaway shelf. | Not offered; an API call is rejected. |

## Acceptance criteria

- **AC-LOC-01** Given shelf `A-03-12` with 20 pieces, when a manager tries to delete it, then the request is rejected and the shelf stays.
- **AC-LOC-02** Given product "Mango Juice 1L" on shelves `A-03-12` and `B-01-02`, when a user searches for it on the map, then exactly those two shelves are marked.
- **AC-LOC-03** Given a new warehouse, when it is created, then it has a quarantine area that cannot be deleted.
- **AC-LOC-04** Given a staff member, when they open the map of their warehouse, then they can view shelves but cannot add, move or delete anything.
