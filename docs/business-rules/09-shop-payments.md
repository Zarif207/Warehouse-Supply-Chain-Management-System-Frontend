# Shop payments and dues (PAY)

Sources: PRD feature 4 "Shop payments and dues (baki)", feature 5 "When a shop sends goods back", "Opening stock and opening dues", "Registration".

## Business rules

- **BR-PAY-001** StockFlow records payments; it never takes them. Money is paid outside the system by cash, bKash, Nagad or bank transfer. `[PRD]`
- **BR-PAY-002** Each payment stores amount (more than 0), method, date, the person who received it and the shop. Payments cannot be edited or deleted; a mistake is corrected with a reversing entry that points to the original. `[PRD]` (fields, immutability) `[Derived]` (reversal link)
- **BR-PAY-003** A shop can pay an advance when it orders; the SR or manager records it. `[PRD]`
- **BR-PAY-004** At delivery, staff enter how much the shop paid: all, part or nothing. The unpaid amount is added to the shop's due. `[PRD]`
- **BR-PAY-005** Later payments are recorded by an SR (shops of their warehouse), a manager or the owner. `[PRD]`
- **BR-PAY-006** A payment is applied to the oldest unpaid order first, unless the user chooses an order. `[PRD]`
- **BR-PAY-007** An order's amount due = order total after returns − payments applied to it. The shop's due = sum of its orders' amounts due + opening due still unpaid. The shop's balance (money it has paid in advance or overpaid) is kept separately and is used automatically for its next order. `[PRD]` (concept) `[Derived]` (formula)
- **BR-PAY-008** Each order's due date = delivery date + the shop's payment days (default 15). `[PRD]`

### Payment status per order

| Status | Rule |
| --- | --- |
| Unpaid | Nothing applied to the order. |
| Partly paid | Some applied; some still due; due date not passed. |
| Paid | Nothing due. |
| Overdue | Due date passed and some money still due. |

- **BR-PAY-010** Payment status is worked out from the amounts and the due date, separately from order status. An order can be Delivered and Unpaid. `[PRD]`
- **BR-PAY-011** An order that is not yet delivered has no due date and cannot be Overdue. `[Derived]`
- **BR-PAY-012** Money collected by staff or an SR is shown as "with the collector" until the owner or a manager confirms it was handed in. The shop's due goes down when the payment is recorded, not when it is handed in. `[PRD]` (collector) `[Derived]` (when due changes)
- **BR-PAY-013** If a shop pays more than it owes, the extra becomes its balance and is used for its next order. `[PRD]`
- **BR-PAY-014** If an order with an advance is cancelled, the advance becomes the shop's balance. `[PRD]`
- **BR-PAY-015** When a shop returns goods, their value (at the order's price after discount) is taken off its due. If the shop already paid for them, the value is added to its balance. `[PRD]` (rule) `[Derived]` (price after discount)
- **BR-PAY-016** Paying a shop's balance back in cash is not described: `DEC-38`.

### Opening dues

- **BR-PAY-020** The owner or a manager enters how much each shop owed before the company started using StockFlow. It is saved as `OPENING`, is due at once, and payments apply to it first as the oldest item. `[PRD]` (opening) `[Derived]` (order of use)

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-PAY-01 | A user tries to edit a payment from BDT 5,000 to BDT 500. | Not possible; a reversing entry of −5,000 and a new entry of 500 are recorded. |
| EC-PAY-02 | A shop pays BDT 12,000 while owing BDT 10,000. | BDT 10,000 settles its orders oldest first; BDT 2,000 becomes balance. |
| EC-PAY-03 | Staff collected BDT 3,000 and have not handed it in. | Shown as "with the collector" on the manager's dashboard and the SR's dashboard. |
| EC-PAY-04 | A payment is recorded for a shop of another warehouse by an SR. | Rejected (`DEC-21`). |
| EC-PAY-05 | A payment of 0 or a negative payment. | Rejected; corrections use reversing entries. |

## Acceptance criteria

- **AC-PAY-01** Given a BDT 10,000 order, when the shop pays BDT 4,000 at delivery and BDT 5,000 a week later, then BDT 1,000 is due and the payment history adds up to BDT 9,000 paid.
- **AC-PAY-02** Given an order delivered 16 days ago with payment days 15 and money still due, when the shop page is opened, then the order is Overdue.
- **AC-PAY-03** Given a shop that paid an advance of BDT 500 on a Pending order, when the order is cancelled, then the shop's balance is BDT 500.
- **AC-PAY-04** Given a payment recorded by an SR, when a manager confirms the handover, then it is no longer "with the collector".
