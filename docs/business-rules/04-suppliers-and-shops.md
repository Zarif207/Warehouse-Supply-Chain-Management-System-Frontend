# Suppliers and shops (PTY)

Sources: PRD "Roles and permissions", features 1, 3, 4, "Registration", "Opening stock and opening dues"; brief "Who will use it".

## Suppliers

- **BR-PTY-001** A supplier record belongs to one company. It has a name, a phone number, an optional email address and delivery days (used by the reorder planner). The owner or a manager adds and edits it. `[PRD]` (who, delivery days) `[Derived]` (fields)
- **BR-PTY-002** A supplier record may be linked to a supplier account through an invitation (`BR-TEN-021`). A supplier without an account stays a business record; the owner or a manager records its answers (`BR-PO-011`). `[PRD]`
- **BR-PTY-003** One supplier account can be linked to supplier records in many companies. Each link gives access only to that company's purchase orders, payments and debit notes for that supplier. `[PRD]`
- **BR-PTY-004** A supplier account cannot be an employee account at the same time. `[Derived]` `DEC-06`
- **BR-PTY-005** The supplier page shows total owed, paid and due, every debit note, and good, damaged and missing quantities per delivery. The supplier sees the same in the portal. `[PRD]`
- **BR-PTY-006** Supplier price lists are not in this version. `DEC-04`

## Shops (customers)

- **BR-PTY-010** A shop is a business record and never logs in. It has a name, an address, a phone number and an optional email address. `[PRD]` `[Derived]` (fields)
- **BR-PTY-011** Two shops in one company cannot have the same phone number. Phone numbers are compared after normalising to the Bangladesh format, for example `+8801712345678`. `[PRD]` (uniqueness) `[Derived]` (normalising)
- **BR-PTY-012** The owner, a manager, or an SR with `ADD_SHOPS` adds shops. An SR without it asks a manager. `[PRD]`
- **BR-PTY-013** The owner or a manager sets each shop's credit limit (BDT) and payment days. Default payment days: 15 after delivery. With no credit limit set, no credit warning is shown. `[PRD]` (default 15) `[Derived]` (no limit = no warning)
- **BR-PTY-014** The shop page shows all its orders, payments, returns, its balance and its total due. `[PRD]`
- **BR-PTY-015** If a shop has no email address, every email action (tracking link, delivery code, recall) shows its phone number instead, so the user can call or send a message. `[PRD]`
- **BR-PTY-016** Whether shops belong to a warehouse, which decides which shops an SR sees, is open: `DEC-21`.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-PTY-01 | An SR adds a shop with `01712-345678` and another shop already has `+8801712345678`. | Rejected as a duplicate; the existing shop is shown. |
| EC-PTY-02 | A supplier is invited by a second company. | The same account gets a second company link (`BR-TEN-023`). |
| EC-PTY-03 | A shop has no email when a recall is sent. | The shop appears in the recall list with its phone number. |

## Acceptance criteria

- **AC-PTY-01** Given a shop with phone `+8801712345678`, when an SR adds another shop with `01712345678`, then it is rejected.
- **AC-PTY-02** Given a supplier with BDT 4,500 owed, BDT 250 in debit notes and BDT 1,000 paid, when the supplier opens the portal, then it shows BDT 3,250 due for that company.
- **AC-PTY-03** Given a shop without a credit limit, when an order of any size is confirmed, then no credit warning appears.
