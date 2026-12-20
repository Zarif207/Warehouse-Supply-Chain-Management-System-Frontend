## ADDED Requirements

### Requirement: Sales order pages use the order contract
Sales order, picking, packing, dispatch, invoice, payment and return pages SHALL read and write through module services in the backend contract shape, with uppercase statuses and decimal-string money.

#### Scenario: Partly delivered order
- **WHEN** an order has status `PARTLY_DELIVERED`
- **THEN** the list and detail show the label for that status and the remaining due from `totalAmount` minus `amountPaid`

#### Scenario: Credit limit exceeded on confirm
- **WHEN** confirm returns 409 `CREDIT_LIMIT_REASON_REQUIRED`
- **THEN** the dialog asks for a reason and resends confirm with `creditOverrideReason`

### Requirement: Delivery code is shown only once on reissue
The dispatch page SHALL NOT read or display a stored delivery code from any list or detail response. A new code SHALL be shown only once, right after `POST /deliveries/{id}/reissue-code` returns it, and SHALL NOT be cached. Completing a delivery SHALL send the code typed by the user and show the remaining tries on a wrong code.

#### Scenario: Show code again
- **WHEN** the manager presses "Show code again" on a delivery that is out
- **THEN** the frontend calls `reissue-code`, shows the new code once in a dialog, and the code is gone after the dialog closes or the page reloads

#### Scenario: Wrong code
- **WHEN** complete returns 409 `WRONG_CODE` with tries left
- **THEN** the form shows how many tries remain and keeps the entered lines

#### Scenario: Code locked
- **WHEN** complete returns `CODE_LOCKED`
- **THEN** the complete button is disabled and the override action is offered to roles that may override

### Requirement: Payments are recorded once
Shop payment and delivery completion writes SHALL send an `Idempotency-Key`, and the shop ledger SHALL use cursor paging.

#### Scenario: Network retry on payment
- **WHEN** a payment request times out and the user retries
- **THEN** the retry sends the same `Idempotency-Key` and the shop due drops once

### Requirement: Fixes from the backend data mapping
Sales and fulfilment screens SHALL follow the PRD where `docs/database/08-frontend-data-mapping.md` lists a difference, including four payment states, itemised returns, a payment method at delivery, PRD status labels and a locked warehouse for sales reps.

#### Scenario: Sales rep creates an order
- **WHEN** a sales rep opens the new order form
- **THEN** "Ships from" shows their assigned warehouse and cannot be changed

#### Scenario: Overdue order
- **WHEN** an order is unpaid and past its due date
- **THEN** its payment status shows Overdue

#### Scenario: Failed delivery attempt
- **WHEN** a delivery returns `status: FAILED`
- **THEN** the dispatch page shows the failure reason and outcome from the delivery, and the order shows its own backend status without a frontend-only `delivery_failed` value

#### Scenario: Partial return at delivery
- **WHEN** the shop accepts some pieces and returns others
- **THEN** the form records accepted quantity and a return reason per product
