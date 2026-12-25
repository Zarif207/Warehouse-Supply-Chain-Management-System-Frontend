## ADDED Requirements

### Requirement: Stock pages read the inventory contract
The inventory, stock movements and product detail screens SHALL read on-hand, reserved, available and quarantined quantities from the inventory endpoints, and the stock movements list SHALL use cursor paging.

#### Scenario: Load more movements
- **WHEN** the user reaches the end of the movements list and `meta.hasMore` is true
- **THEN** the next request sends `cursor=<meta.nextCursor>` and appends the rows

#### Scenario: Movement types from the backend
- **WHEN** the movements list shows a row with `movementType: PUTAWAY`
- **THEN** the row uses the UI label for `PUTAWAY`, and no row is shown for a reservation

#### Scenario: Last page
- **WHEN** `meta.hasMore` is false
- **THEN** no further request is made and the list shows its end

### Requirement: Purchase order statuses from the backend
Purchase order pages SHALL use the uppercase status values from the backend and map them to labels in one place; actions SHALL be shown only for statuses that allow them.

#### Scenario: Waiting for approval
- **WHEN** a PO has status `WAITING_FOR_APPROVAL` and the user may approve up to its total
- **THEN** the detail page shows Approve and Send back

#### Scenario: Over approval limit
- **WHEN** approve returns 403 because the total is above the person's limit
- **THEN** the page shows the backend message and the PO stays unchanged

### Requirement: Safe receipt submission
Receipt and putaway writes SHALL send the contract line shape, and a receipt SHALL carry one `Idempotency-Key` per submit attempt so that a retry does not double the stock.

#### Scenario: Double click on submit
- **WHEN** the user presses Submit twice on the same receipt
- **THEN** both requests carry the same `Idempotency-Key` and stock is added once

#### Scenario: Another user received first
- **WHEN** the receipt returns 409 because the PO changed
- **THEN** the message is shown and the PO is fetched again

### Requirement: Purchasing follows the PRD
Purchasing and stock screens SHALL make every order status reachable from the board or its list, label the manager's date as requested, offer the phone answer action, use the member's own approval limit and keep reservations out of the movement ledger.

#### Scenario: Declined purchase order
- **WHEN** a supplier declines a PO
- **THEN** it can be found with the status Declined and shows the decline reason

#### Scenario: Phone answer
- **WHEN** a manager records that the supplier accepted by phone with a promised date
- **THEN** the frontend calls `phone-response` with `accepted: true` and `promisedDeliveryDate`
