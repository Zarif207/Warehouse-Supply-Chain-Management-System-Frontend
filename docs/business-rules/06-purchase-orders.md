# Purchase orders, supplier portal and payables (PO)

Sources: PRD feature 1, feature 2 "How much the company owes the supplier", "Order statuses: Purchase order", "Subscription plans".

## Business rules

### Creating and approving

- **BR-PO-001** A purchase order has one supplier, one warehouse and one or more lines. Each line has a product, a quantity in pieces (at least 1) and a buying price (at least 0). The total is the sum of quantity × buying price. `[PRD]` (fields) `[Derived]` (limits)
- **BR-PO-002** The owner, or a manager of that warehouse, creates the order as Draft. Inactive products cannot be added. `[PRD]`
- **BR-PO-003** A Draft can be edited and submitted for approval. While Waiting for approval, it cannot be edited; to change it, the approver sends it back to Draft with a reason. `[PRD]` (send back) `[Derived]` (no edit while waiting) `DEC-15`
- **BR-PO-004** The owner can approve any order. `[PRD]`
- **BR-PO-005** A manager with `APPROVE_PURCHASE_ORDERS` can approve orders of their warehouses whose total is at or below their limit, including their own orders. The owner is always notified. An order above the limit waits for the owner. `[PRD]`
- **BR-PO-006** Anyone who may approve an order may also send it back to Draft, with a reason. `[Derived]`
- **BR-PO-007** Whether an order created by the owner still passes through Waiting for approval is open: `DEC-14`.
- **BR-PO-008** An approved order cannot be edited. To change it, the manager cancels it and creates a new one. `[PRD]`
- **BR-PO-009** When an order is approved, the supplier receives an email (`BR-PLT-020`) and can see the order in the portal. `[PRD]`

### Supplier answer

- **BR-PO-010** The supplier accepts with a delivery date, or declines with a reason. The supplier can change the delivery date later, and the manager is told. `[PRD]`
- **BR-PO-011** For a supplier without a login, the owner or a manager records the answer and the date after calling. The order shows "accepted by phone" and who recorded it. Every other step is the same. `[PRD]`
- **BR-PO-012** A declined order cannot change again. The manager can copy it into a new Draft. `[PRD]`
- **BR-PO-013** The supplier cannot change lines, quantities or prices. `[Derived]` Price lists are not in this version (`DEC-04`).

### Cancelling and closing

- **BR-PO-020** An order can be cancelled from Draft, Approved or Accepted, only before any goods have arrived, by the owner or a manager of the warehouse, with a reason. `[PRD]` (statuses) `[Derived]` (reason)
- **BR-PO-021** Once any goods have arrived, the order cannot be cancelled. If the remaining goods will not come, the owner or manager closes it. `[PRD]`
- **BR-PO-022** The order becomes Partly received at the first receipt that leaves any line short, and Received when every line has received its full quantity of good pieces. Damaged pieces do not count as received. `[PRD]`
- **BR-PO-023** No purchase order can be created after the trial or plan ends (`BR-PLT-005`). `[PRD]`

### What the company owes the supplier

- **BR-PO-030** **Amount to pay = good pieces received × buying price − debit notes − payments already made.** It is worked out per order and summed per supplier. `[PRD]`
- **BR-PO-031** Damaged and missing pieces are never added to the amount owed. `[PRD]`
- **BR-PO-032** The owner or a manager records payments made to a supplier: amount, method, date and the person who recorded it. Payments cannot be edited or deleted; a mistake is corrected with a reversing entry. `[PRD]` (record) `[Derived]` (immutability, as for shop payments)
- **BR-PO-033** Opening amounts owed to suppliers are entered as `OPENING` entries (`BR-INV-022`). `[PRD]`
- **BR-PO-034** When damage is found after receiving, the pieces move to quarantine and the owner or a manager creates a debit note with batch, quantity and reason. Its value is quantity × the order's buying price for that product. `[PRD]` (note) `[Derived]` (value)
- **BR-PO-035** A debit note is created only for pieces that were counted as good when received, because damaged pieces were never owed. `[PRD]`
- **BR-PO-036** If the company already paid for the pieces in a debit note, the amount becomes a supplier credit and is taken off the next payment. `[PRD]`
- **BR-PO-037** The supplier sees the good, damaged and missing quantities of every delivery, every debit note, and the total, paid and due. `[PRD]`

## Status workflow

| From | To | Trigger | By | Guards and effects |
| --- | --- | --- | --- | --- |
| — | Draft | Create | Owner; manager (W) | At least one line before submit |
| Draft | Waiting for approval | Submit | Creator | Total frozen while waiting |
| Waiting for approval | Approved | Approve | Owner; manager with permission, total ≤ limit | Supplier email; owner notified if a manager approved |
| Waiting for approval | Draft | Send back with reason | Same as approve | Reason required |
| Draft | Cancelled | Cancel with reason | Owner; manager (W) | — |
| Approved | Accepted | Accept with delivery date | Supplier; owner or manager for a supplier without login | Records "by phone" and recorder when not the supplier |
| Approved | Declined | Decline with reason | Same as accept | Final; can be copied to a new Draft |
| Approved | Cancelled | Cancel with reason | Owner; manager (W) | Supplier notified `[Derived]` |
| Accepted | Partly received | First receipt, some lines short | Staff, manager, owner (W) | Via receiving (`BR-RCV-*`) |
| Accepted | Received | First receipt completes every line | Same | — |
| Accepted | Cancelled | Cancel with reason, no goods yet | Owner; manager (W) | Supplier notified `[Derived]` |
| Partly received | Received | Last short line completed | Same | — |
| Partly received | Closed | Close: stop waiting | Owner; manager (W) | Remaining quantities no longer expected |

Received, Closed, Declined and Cancelled are final.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-PO-01 | A manager with a BDT 50,000 limit approves a BDT 60,000 order. | Rejected; the order keeps waiting for the owner. |
| EC-PO-02 | The supplier accepts at the same moment the manager cancels. | Whichever is saved first wins; the second action fails with the new status shown. |
| EC-PO-03 | A manager tries to cancel a Partly received order. | Rejected; "Close" is offered. |
| EC-PO-04 | A supplier changes the delivery date of a Partly received order. | Allowed; the manager is told. `[Derived]` |
| EC-PO-05 | The supplier opens a Draft or Waiting order by URL. | Not found; suppliers see only Approved orders and later. |
| EC-PO-06 | A debit note is attempted for pieces recorded as damaged at receipt. | Rejected (`BR-PO-035`). |
| EC-PO-07 | A debit note of BDT 500 when only BDT 300 is still due. | Due becomes 0 and BDT 200 becomes supplier credit. |

## Acceptance criteria

- **AC-PO-01** Given a manager's Draft, when it is submitted, approved by the owner and accepted by the supplier with a date, then the status history shows Draft → Waiting for approval → Approved → Accepted with users and times.
- **AC-PO-02** Given a manager with a BDT 50,000 limit, when they approve a BDT 40,000 order, then it is Approved and the owner gets a notice; when they approve a BDT 60,000 order, then it is rejected.
- **AC-PO-03** Given 100 pieces ordered at BDT 50, when 90 good and 10 damaged are received, then BDT 4,500 is owed; when a debit note for 5 pieces is created, then BDT 4,250 is owed.
- **AC-PO-04** Given a supplier without a login, when a manager records acceptance by phone, then the order shows "accepted by phone" and the manager's name.
- **AC-PO-05** Given an order with goods received, when anyone tries to cancel it, then it is rejected, and closing is possible.
- **AC-PO-06** Given an Approved order, when the manager tries to edit a line, then it is rejected.
