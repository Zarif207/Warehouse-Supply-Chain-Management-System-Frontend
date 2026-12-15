# Sales orders and stock reservation (SO)

Sources: PRD feature 4 (with "Discounts"), "Stock rules", "Order statuses: Sales order", feature 3 rules on blocking.

## Business rules

### Entering an order

- **BR-SO-001** A sales order has one shop, one warehouse and one or more lines (product, quantity in pieces of at least 1, unit price). Each order is sent from one warehouse. If goods are in two warehouses, the manager creates two orders or transfers the goods first. `[PRD]`
- **BR-SO-002** An SR enters orders on a phone for the warehouse assigned to them. A manager enters phone or message orders on the same screen for their warehouses. The owner can enter for any warehouse. `[PRD]` SR with several warehouses: `DEC-21`.
- **BR-SO-003** The unit price is taken from the product's selling price and saved on the line when the order is entered. Only the owner or a manager can change a line price. `[PRD]`
- **BR-SO-004** A new order is saved as Pending. Pending reserves nothing. The SR sees available pieces while entering, as information only. `[PRD]`
- **BR-SO-005** The order stores who entered it and, later, who confirmed it. `[PRD]`
- **BR-SO-006** The shop must exist and be active in the company. A new shop is added first (`BR-PTY-012`). `[PRD]` `[Derived]` (active)
- **BR-SO-007** Who may edit or cancel a Pending order, and whether an SR may change their own Pending order: `DEC-15`. Owner and manager may. `[Derived]`

### Discounts and totals

- **BR-SO-010** The owner or a manager can give one discount per order, as an amount or a percentage. An SR cannot. `[PRD]`
- **BR-SO-011** Order total = sum of (quantity × unit price) − discount. The total cannot be below 0. `[PRD]` (formula) `[Derived]` (≥ 0)
- **BR-SO-012** If the final price of a line, after the discount is spread over lines in proportion to their value, is below the product's buying price, the system shows a warning but allows saving. `[PRD]` (warning) `[Derived]` (spreading) `DEC-22`
- **BR-SO-013** Prices are kept on the order even if product prices change later. `[PRD]`

### Confirming and reserving

- **BR-SO-020** The owner or a manager confirms a Pending order. Confirmation reserves every line at once by creating reservation lines at batch and shelf level. `[PRD]` (reserve on confirm) `[Derived]` (batch and shelf level, needed by the pick list)
- **BR-SO-021** If any line does not have enough available pieces, the order cannot be confirmed; nothing is reserved. The system shows the available quantity per line, and the manager can reduce quantities and try again. `[PRD]` (cannot confirm) `[Derived]` (all lines or nothing)
- **BR-SO-022** Reservation takes the batch that expires first (FEFO). It never takes expired, blocked, quarantined or in-transit pieces. Products without batch tracking are reserved without a batch. `[PRD]` Shelf choice and ties: `DEC-18`.
- **BR-SO-023** Two orders confirmed at the same moment can never reserve the same pieces. `[PRD]` (`BR-INV-008`)
- **BR-SO-024** If reserved pieces expire, or their batch is blocked, before they leave the warehouse, the reservation is released and the system reserves another batch by FEFO. If not enough stock remains, the order is marked short and the manager sees which orders are short. `[PRD]` How "short" is shown: `DEC-19`.
- **BR-SO-025** If confirming would take the shop above its credit limit, the system warns. The owner or manager can still confirm but must write a reason, which is saved on the order. `[PRD]` What counts towards the limit: `DEC-23`.
- **BR-SO-026** Reserved pieces are consumed when the goods leave the warehouse (Out for delivery), not before. `[PRD]`
- **BR-SO-027** Reducing a confirmed line (for example, when a piece is missing from the shelf, `BR-FUL-006`) releases the surplus reservation at once. Only the owner or a manager can reduce it. `[PRD]` (manager can reduce) `[Derived]` (release)

### Cancelling

- **BR-SO-030** An order can be cancelled from Pending, Confirmed, Picking or Packed by the owner or a manager, with a reason and a confirmation step. All its reservations are released. `[PRD]` (statuses, confirmation) `[Derived]` (reason). Goods already picked: `DEC-20`.
- **BR-SO-031** An order cannot be cancelled after the goods have left the warehouse. From then on, failed deliveries and returns apply. `[PRD]`
- **BR-SO-032** Cancelling an order that has an advance payment keeps that money as the shop's balance (`BR-PAY-014`). `[PRD]`

### Payment status

- **BR-SO-040** Payment status (Unpaid, Partly paid, Paid, Overdue) is separate from order status; see `BR-PAY-*`. `[PRD]`

## Status workflow

| From | To | Trigger | By | Guards and effects |
| --- | --- | --- | --- | --- |
| — | Pending | Enter order | Owner; manager (W); SR (own warehouse) | No reservation |
| Pending | Confirmed | Confirm | Owner; manager (W) | All lines reserved by FEFO, or nothing; credit warning needs a reason |
| Pending | Cancelled | Cancel | Owner; manager (W) (`DEC-15` for SR) | — |
| Confirmed | Picking | First pick scanned or pick started | Staff, manager, owner (W) | — |
| Confirmed | Cancelled | Cancel with reason | Owner; manager (W) | Reservations released |
| Picking | Packed | Mark packed | Staff, manager, owner (W) | All reserved lines picked; invoice created (`BR-FUL-020`) |
| Picking | Cancelled | Cancel with reason | Owner; manager (W) | Reservations released; `DEC-20` |
| Packed | Out for delivery | Goods leave | Assigned delivery staff, manager, owner | Delivery assigned; `DISPATCH` movement; reservation consumed; tracking email (`BR-FUL-011`) |
| Packed | Cancelled | Cancel with reason | Owner; manager (W) | Reservations released; `DEC-20` |
| Out for delivery | Delivered | Correct code; shop accepts all | Assigned staff; manager after 5 wrong codes | Payment entry (`BR-PAY-*`) |
| Out for delivery | Partly delivered | Correct code; shop returns some | Same | Returned pieces → quarantine (`BR-RET-*`); revised invoice |
| Out for delivery | Delivery failed | Shop receives nothing | Assigned staff | Reason required |
| Delivery failed | Out for delivery | Try again | Assigned staff, manager | — |
| Delivery failed | Returned | Goods brought back | Assigned staff, manager | All pieces → quarantine |

Delivered, Partly delivered, Returned and Cancelled are final for the order status. A later shop return is recorded against Delivered or Partly delivered orders (`BR-RET-001`) without changing the status. `[PRD]`

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-SO-01 | 30 March packets and 50 May packets; a shop orders 40. | Reserves 30 March + 10 May. |
| EC-SO-02 | 50 one-piece orders confirmed at once with 10 available. | Exactly 10 confirm; 40 stay Pending with "not enough stock". |
| EC-SO-03 | Line 1 has stock, line 2 is short by 3. | Nothing is reserved; both available figures are shown. |
| EC-SO-04 | A reserved batch is blocked, and another batch covers only part of it. | The rest is re-reserved; the order is marked short; the manager is alerted. |
| EC-SO-05 | An SR tries to give a 5% discount. | Rejected. |
| EC-SO-06 | A discount makes a line cheaper than its buying price. | Warning shown; saving is allowed. |
| EC-SO-07 | A manager cancels an order Out for delivery. | Rejected; failed delivery or return applies. |
| EC-SO-08 | An SR enters an order for a warehouse not assigned to them. | Rejected. |
| EC-SO-09 | Confirmation would put a shop BDT 2,000 over its limit and no reason is written. | Rejected until a reason is given. |

## Acceptance criteria

- **AC-SO-01** Given an SR's new order, when it is saved, then it is Pending and available stock does not change.
- **AC-SO-02** Given 30 pieces expiring in March and 50 in May, when an order for 40 is confirmed, then 30 March and 10 May pieces are reserved.
- **AC-SO-03** Given 10 available pieces, when 50 one-piece orders are confirmed at the same moment, then exactly 10 succeed.
- **AC-SO-04** Given a BDT 1,000 order, when a manager gives a 10% discount, then the order and the invoice show BDT 900.
- **AC-SO-05** Given an order entered at BDT 70, when the product price changes, then the order keeps BDT 70.
- **AC-SO-06** Given a confirmed order of 20, when it is cancelled, then reserved goes down by 20 and available up by 20.
- **AC-SO-07** Given a shop at its credit limit, when a manager confirms a new order with a reason, then the order is Confirmed and the reason is saved.
