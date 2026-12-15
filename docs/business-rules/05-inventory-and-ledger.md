# Inventory engine and stock movement ledger (INV)

Sources: PRD "One complete example", "Stock rules for every feature", "Opening stock and opening dues", features 2, 3, 4, 6; brief "Rules the system must always follow"; project context inventory example.

## Stock model

| Record | Key | Holds |
| --- | --- | --- |
| Stock balance | company, warehouse, product, batch (empty if not tracked), location (a shelf or the quarantine area) | Pieces on hand. A cache of the ledger. |
| Batch | company, product, batch number, expiry date | Status `ACTIVE` or `BLOCKED`, supplier, first receiving date. Expired is worked out from the date (`DEC-17`). |
| Stock movement (ledger) | One row per change | See `BR-INV-004`. Never edited or deleted. |
| Reservation line | Sales order line, warehouse, product, batch, shelf | Pieces held for a confirmed order (`BR-SO-020`). |
| In transit | Transfer line | Pieces that left one warehouse and are not yet confirmed at the other (`BR-TRF-005`). |

## Business rules

- **BR-INV-001** All stock changes go through one shared inventory module. No feature updates a stock figure directly. `[PRD]`
- **BR-INV-002** Stock is recorded per product, batch, shelf and warehouse. A product without batch tracking is recorded without a batch. `[PRD]`
- **BR-INV-003** Stock is counted in whole pieces. Cartons are converted on entry (`BR-CAT-005`). `[PRD]`
- **BR-INV-004** Every stock change writes a ledger entry with: company, warehouse, product, batch, from-location, to-location, signed quantity, movement type, source document (type and ID), user, time and reason. Ledger entries cannot be edited or deleted; a mistake is corrected by a new entry. `[PRD]` (fields, permanence) `[Derived]` (from/to, source document)
- **BR-INV-005** A change with several steps succeeds completely or saves nothing. Example: a receipt saves the goods-received lines, stock balances, ledger entries and the purchase order status together. `[PRD]`
- **BR-INV-006** On-hand, reserved and available can never go below zero, for any stock balance, warehouse or product. `[PRD]`
- **BR-INV-007** **Available = in the warehouse − quarantine − reserved − expired or blocked pieces on shelves.** In-transit pieces belong to neither warehouse. `[PRD]`
- **BR-INV-008** Operations that use the same pieces (confirming orders, sending transfers, approving corrections, blocking batches) are serialised on the affected stock rows. Two operations can never both use the same pieces. `[PRD]` (outcome) `[Derived]` (mechanism)
- **BR-INV-009** Each stock balance always equals the sum of its ledger entries. A daily check reports any difference to the team. `[Derived]`
- **BR-INV-010** Every operation sent from a phone carries a unique operation ID. Sending the same ID twice changes stock once. `[PRD]` (scans) `[Derived]` (all phone operations)
- **BR-INV-011** Goods leave stock when they leave the warehouse (`DISPATCH`, `TRANSFER_OUT`), not when an order is confirmed. `[PRD]`
- **BR-INV-012** Quarantine pieces can never be reserved, picked, transferred or put on a shelf except through a manager's quarantine decision (`BR-RET-010`). `[PRD]`
- **BR-INV-013** Expired or blocked pieces stay on their shelf until moved, but they are not available and cannot be reserved, picked or transferred. `[PRD]`
- **BR-INV-014** Pieces found damaged on a shelf are moved to quarantine with a reason (`QUARANTINE_IN`). `[PRD]`
- **BR-INV-015** Moving goods from one shelf to another without an order, transfer or count is not described in the PRD: `DEC-37`.
- **BR-INV-016** Reservation changes (reserve, release, consume at dispatch) are not stock movements, but each one is logged permanently with the order, user, time and reason. `[Derived]`

### Opening stock

- **BR-INV-020** Before normal work starts, the owner or a manager enters the goods already in a warehouse: product, quantity, shelf, batch, expiry date and buying price. Each entry is a ledger entry of type `OPENING`. `[PRD]`
- **BR-INV-021** After normal work has started, stock changes only through receiving, sales, returns, transfers and stock counts. When opening entry closes is open: `DEC-29`. `[PRD]`
- **BR-INV-022** Opening dues (shops owe the company, the company owes suppliers) are entered as `OPENING` entries in the payment modules (`BR-PAY-020`, `BR-PO-033`). `[PRD]`

## Movement types and their effect

| Movement type | Trigger | Location change | In the warehouse | Quarantine | Available |
| --- | --- | --- | --- | --- | --- |
| `OPENING` | Opening stock | + shelf or + quarantine | Up | Up if quarantine | Up if shelf and sellable |
| `RECEIPT` | Good pieces received and put on a shelf | + shelf | Up | — | Up |
| `RECEIPT_QUARANTINE` | Damaged or expired pieces received | + quarantine | Up | Up | — |
| `QUARANTINE_IN` | Damage or expiry found on a shelf | shelf → quarantine | — | Up | Down if it was available |
| `QUARANTINE_RELEASE` | Manager puts a piece back on a shelf | quarantine → shelf | — | Down | Up |
| `DISPATCH` | Goods leave for delivery | − shelf | Down | — | — (reserved goes down) |
| `CUSTOMER_RETURN` | Shop returns pieces | + quarantine | Up | Up | — |
| `DISPOSAL` | Manager disposes of pieces | − quarantine | Down | Down | — |
| `SUPPLIER_RETURN` | Manager sends pieces back to the supplier | − quarantine | Down | Down | — |
| `TRANSFER_OUT` | Transfer leaves the source | − shelf | Down at source | — | Down at source |
| `TRANSFER_IN` | Good pieces confirmed at the destination | + shelf | Up at destination | — | Up at destination |
| `TRANSFER_IN_QUARANTINE` | Damaged pieces confirmed at the destination | + quarantine | Up at destination | Up | — |
| `TRANSFER_LOSS` | Missing pieces confirmed at the destination | none (leaves the system) | — | — | — |
| `COUNT_ADJUSTMENT` | Approved count difference | ± shelf | ± | — | ± |

`TRANSFER_LOSS` records missing pieces against the transfer for the difference report (`DEC-27`). Blocking a batch is a status change, not a movement (`BR-BAT-003`).

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-INV-01 | Two requests try to take the last 10 pieces at the same moment. | One succeeds; the other sees the new available figure and fails. |
| EC-INV-02 | A receipt fails after the stock balance was updated but before the ledger entry. | The whole receipt is rolled back; no partial change remains. |
| EC-INV-03 | Any user or API tries to edit or delete a ledger entry. | Not possible; there is no such endpoint, and the database refuses it. |
| EC-INV-04 | A correction would make a shelf −3. | Rejected (`BR-INV-006`). |
| EC-INV-05 | A batch expires while 20 pieces of it are reserved. | The reservation is released and another batch is reserved (`BR-SO-024`). |
| EC-INV-06 | The same phone operation arrives twice after a network retry. | Applied once; the second call returns the first result. |

## Acceptance criteria

- **AC-INV-01** Given the PRD example (100 received, 10 damaged; order of 20 confirmed; goods leave; 2 returned; returns checked; batch blocked), when each step runs, then in-the-warehouse, quarantine, reserved and available match the PRD table at every step: (100, 10, 0, 90), (100, 10, 20, 70), (80, 10, 0, 70), (82, 12, 0, 70), (81, 10, 0, 71), (81, 10, 0, 0).
- **AC-INV-02** Given 10 available pieces, when 50 confirmations of 1 piece each run at the same moment, then exactly 10 succeed and available is 0, never negative.
- **AC-INV-03** Given any stock change, when it is saved, then one ledger entry per affected stock balance exists with all fields of `BR-INV-004`.
- **AC-INV-04** Given any stock balance, when its ledger entries are summed, then the sum equals the balance.
- **AC-INV-05** Given a transfer of 50 in transit, when the stock of both warehouses is read, then neither warehouse counts the 50 as available.
