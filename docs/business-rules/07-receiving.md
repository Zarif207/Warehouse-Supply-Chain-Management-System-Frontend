# Receiving, quality check and putaway (RCV)

Sources: PRD feature 2, feature 8, "Stock rules"; project context steps 3–5.

## Business rules

- **BR-RCV-001** Goods are received only against a purchase order that is Accepted or Partly received, in the order's warehouse, by the owner or a manager or staff member assigned to that warehouse. `[PRD]` Whether receiving needs a task assignment: `DEC-10`.
- **BR-RCV-002** An order can arrive in several deliveries. Each delivery creates one goods-received note (GRN) with its lines, user and time. `[PRD]` (several deliveries) `[Derived]` (one GRN each)
- **BR-RCV-003** For each product, staff enter good pieces and damaged pieces. The system works out missing pieces. What "missing" is measured against is open: `DEC-12`. `[PRD]`
- **BR-RCV-004** For a line, good + damaged pieces in one delivery cannot be more than the quantity the order still expects. Still expected = ordered − good pieces already received. `[PRD]` (cannot exceed) `[Derived]` (formula, follows "damaged do not count as delivered")
- **BR-RCV-005** For products with batch tracking, staff enter the batch number and expiry date for each batch received. One line may contain several batches. `[PRD]` (batch, expiry) `[Derived]` (several). Batch identity: `DEC-16`.
- **BR-RCV-006** Good pieces go to a shelf chosen by staff and become available only then. Damaged pieces go to quarantine. `[PRD]` Whether choosing the shelf is required in the same step: `DEC-11`.
- **BR-RCV-007** Pieces that are already expired on arrival can only go to quarantine. `[PRD]`
- **BR-RCV-008** A receipt saves the GRN, stock balances, ledger entries, batch records, the order's received quantities and its new status in one transaction. `[PRD]` (`BR-INV-005`)
- **BR-RCV-009** Receipt scans can be made offline and sent later; each scan has its own ID (`BR-SCN-005`). `[PRD]`
- **BR-RCV-010** After a receipt, the order becomes Partly received or Received (`BR-PO-022`). The supplier can see good, damaged and missing quantities. `[PRD]`
- **BR-RCV-011** Damaged pieces do not count as delivered. The manager can wait for new pieces from the supplier or close the order. `[PRD]`
- **BR-RCV-012** No receiving is possible after the trial or plan ends (`BR-PLT-005`). `[PRD]`

## Workflow

1. Staff open an Accepted or Partly received order on a phone.
2. For each product: scan or choose it; enter good and damaged pieces (pieces or cartons); for batch-tracked products, enter batch number and expiry date.
3. Choose a shelf for the good pieces. Damaged and expired pieces go to quarantine automatically.
4. Submit. The system validates `BR-RCV-004` and `BR-RCV-007`, saves everything in one transaction and updates the order status.
5. The manager reviews damaged and missing quantities and decides whether to wait or close the order.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-RCV-01 | 100 ordered; staff enter 95 good and 10 damaged. | Rejected: more than the order still expects. |
| EC-RCV-02 | 100 ordered; first delivery 60 good. | Partly received; 40 still expected. |
| EC-RCV-03 | First delivery 90 good + 10 damaged; supplier later sends 10 replacements. | 10 still expected; the second delivery of 10 good completes the order. |
| EC-RCV-04 | A batch-tracked product is received without an expiry date. | Rejected. |
| EC-RCV-05 | A batch arrives with an expiry date in the past. | Allowed only into quarantine. |
| EC-RCV-06 | Offline receipt scans arrive after the order was closed or cancelled. | Rejected; staff see which scans failed and why. `[Derived]` |
| EC-RCV-07 | Staff try to receive against a Draft, Approved or Declined order. | Rejected: the supplier has not accepted it. |
| EC-RCV-08 | A product not on the order is scanned during receiving. | Rejected with a clear message. `[Derived]` |

## Acceptance criteria

- **AC-RCV-01** Given an Accepted order for 100 pieces, when staff receive 90 good onto shelf `A-03-12` and 10 damaged, then available goes up by 90, quarantine by 10, and the order becomes Partly received.
- **AC-RCV-02** Given an order still expecting 40, when staff enter 41 good, then the receipt is rejected and nothing is saved.
- **AC-RCV-03** Given expired goods, when staff choose a shelf for them, then the system refuses and puts them in quarantine.
- **AC-RCV-04** Given a receipt in progress, when saving the ledger fails, then no stock, GRN or order status change remains.
