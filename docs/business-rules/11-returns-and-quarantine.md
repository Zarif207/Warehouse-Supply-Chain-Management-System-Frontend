# Shop returns and quarantine decisions (RET)

Sources: PRD feature 5 "When a shop sends goods back", feature 3 step 5, feature 2 debit notes, "Stock rules".

## Business rules

- **BR-RET-001** Returns are recorded at delivery (Partly delivered) or later against a Delivered or Partly delivered order. The same steps apply. `[PRD]` Return time limit: `DEC-24`.
- **BR-RET-002** Staff, a manager or the owner records returned pieces per line with a reason: damaged, not wanted, wrong product or expired. `[PRD]`
- **BR-RET-003** A shop cannot return more pieces of a line than it accepted, minus pieces already returned. `[PRD]` (cannot exceed) `[Derived]` (minus earlier returns)
- **BR-RET-004** A returned piece keeps its batch number and expiry date. `[PRD]`
- **BR-RET-005** All returned pieces go to quarantine first (`CUSTOMER_RETURN`). None can be sold yet. When they enter quarantine is open: `DEC-25`. `[PRD]`
- **BR-RET-006** The shop pays only for accepted pieces. The value of returned pieces comes off its due or goes to its balance (`BR-PAY-015`). `[PRD]`

### Quarantine decisions

- **BR-RET-010** The owner or a manager checks quarantined pieces (from returns, receiving, transfers or shelf damage) and chooses one result per piece. `[PRD]`

| Result | Allowed when | Stock effect | Money effect |
| --- | --- | --- | --- |
| Put back on a shelf | Piece is good, not expired, batch not blocked | `QUARANTINE_RELEASE`: available goes up | None |
| Dispose | Piece cannot be sold | `DISPOSAL`: leaves stock | Loss at buying price (`DEC-13`, `DEC-22`) |
| Send back to supplier | Supplier caused the problem | `SUPPLIER_RETURN`: leaves stock | Debit note only if the piece was counted good at receiving (`BR-PO-035`) |

- **BR-RET-011** An expired or blocked piece cannot go back on a shelf. `[PRD]`
- **BR-RET-012** The loss report shows disposed pieces and their value. `[PRD]`
- **BR-RET-013** Every decision records the user, time and reason. `[Derived]`

## Workflow

1. At the shop: enter accepted and returned pieces per line, with a reason for each returned piece.
2. The shop pays for accepted pieces only; the invoice is revised.
3. Pieces enter quarantine.
4. A manager decides for each piece: put back, dispose or send back to the supplier.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-RET-01 | A shop that accepted 18 pieces tries to return 20. | Rejected. |
| EC-RET-02 | A returned piece's batch is now blocked. | "Put back" is not allowed; dispose or send back. |
| EC-RET-03 | A piece damaged on arrival from the supplier is sent back to the supplier. | No debit note (it was never owed). |
| EC-RET-04 | A piece counted good at receiving and later returned damaged by a shop is sent back to the supplier. | Debit note created at the order's buying price. |
| EC-RET-05 | Staff try to decide a quarantine result. | Forbidden. |

## Acceptance criteria

- **AC-RET-01** Given an order of 10 pieces at BDT 100, when the shop accepts 8 and returns 2 (one damaged, one not wanted), then the bill is BDT 800 and quarantine goes up by 2.
- **AC-RET-02** Given those 2 pieces, when the manager disposes of the damaged one and puts the other back, then available goes up by 1 and the loss report shows 1 piece.
- **AC-RET-03** Given an expired returned piece, when the manager tries to put it on a shelf, then it is rejected.
