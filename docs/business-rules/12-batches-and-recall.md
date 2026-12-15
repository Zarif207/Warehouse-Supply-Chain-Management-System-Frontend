# Batches, expiry and recall (BAT)

Sources: PRD feature 3, "Stock rules" rule 6, "One complete example" step 8; brief "Main strength".

## Business rules

- **BR-BAT-001** The batch page shows the supplier, receiving date, every place the batch is stored (warehouse, shelf, quarantine, in transit) and every shop that received it with quantities. `[PRD]` (`DEC-36` for managers seeing other warehouses)
- **BR-BAT-002** Pieces are "expiring soon" from 30 days before the expiry date. The owner can change the number of days for the company. `[PRD]` Expiry boundary and time zone: `DEC-17`.
- **BR-BAT-003** The owner or a manager blocks a faulty batch with a reason. Blocking is a status change, takes effect at once in every warehouse, and cannot be sold from then on. A confirmation step is shown. `[PRD]` Manager scope: `DEC-36`.
- **BR-BAT-004** When a batch is blocked, its reservations are released and replaced by FEFO from other batches. Orders that cannot be fully covered are shown to the manager as short (`BR-SO-024`). `[PRD]`
- **BR-BAT-005** A blocked batch cannot be reserved, picked, transferred or put back on a shelf from quarantine. Pieces already Out for delivery are not stopped by the system. `[PRD]` `[Derived]` (out for delivery)
- **BR-BAT-006** A manager can unblock a batch with a reason. Unblocking makes its shelf pieces available again (if not expired); it does not restore released reservations. `[PRD]` (unblock, reason) `[Derived]` (effects)
- **BR-BAT-007** After blocking, the system lists every shop that received the batch. The manager reviews the recall email and sends it. Shops without an email are listed with their phone number. Each recall email is logged with its status and can be resent. `[PRD]`
- **BR-BAT-008** A shop "received" a batch if pieces of it left in an order delivered or partly delivered to that shop, minus pieces it returned. `[Derived]`
- **BR-BAT-009** Returned recalled pieces go to quarantine; a manager decides to dispose or send them back to the supplier (`BR-RET-010`). `[PRD]`
- **BR-BAT-010** Every block, unblock and recall send is shown on the activity page. `[Derived]`

## Status

`ACTIVE` → `BLOCKED` (block, reason) → `ACTIVE` (unblock, reason). Expired is shown from the date and is not a stored status.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-BAT-01 | A batch is blocked while an order picking from it is in progress. | Reservation released and replaced; picks of the blocked batch are rejected from then on. |
| EC-BAT-02 | A batch is blocked twice. | The second block is rejected; it is already blocked. |
| EC-BAT-03 | The recall list includes a shop that returned all its pieces. | That shop is not listed. |
| EC-BAT-04 | The owner sets "expiring soon" to 45 days. | Alerts and the map use 45 days for that company. |

## Acceptance criteria

- **AC-BAT-01** Given a batch delivered to Karim Store (18 pieces) and two other shops, when the manager opens the recall list, then exactly those three shops and their quantities appear.
- **AC-BAT-02** Given a blocked batch with 71 pieces on shelves, when anyone tries to reserve or transfer it, then it is rejected and available for that batch is 0.
- **AC-BAT-03** Given a blocked batch with 20 reserved pieces and 30 available pieces of another batch, when blocking completes, then the order is reserved from the other batch.
- **AC-BAT-04** Given a recall email that failed, when the manager presses resend, then a new attempt is logged.
