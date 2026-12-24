## ADDED Requirements

### Requirement: Transfers use the transfer contract
The transfers page SHALL read and write transfers through a module service with uppercase statuses, `fromWarehouse` and `toWarehouse` references, `source` (`MANUAL` or `SUGGESTION`) and `items` lines.

#### Scenario: Received with difference
- **WHEN** a transfer is received with one damaged and one missing piece
- **THEN** the status shows the label for `RECEIVED_WITH_DIFFERENCE` and the difference value comes from the backend

#### Scenario: Not enough stock to send
- **WHEN** send returns 409 `INSUFFICIENT_STOCK`
- **THEN** the page shows which items are short and the transfer stays a draft

### Requirement: Blind counts for staff
The stock count screen SHALL NOT show expected quantities when the response for the user does not include them.

#### Scenario: Staff counts a shelf
- **WHEN** a staff user opens a count
- **THEN** only the counted quantity input is shown, without expected stock

#### Scenario: Manager reviews a count
- **WHEN** a manager opens a submitted count
- **THEN** expected, counted and difference are shown per line

### Requirement: Count scope and recount
The stock count screen SHALL limit a count to one shelf, rack, zone or warehouse and SHALL call a rejected line a recount.

#### Scenario: Manager asks for a recount
- **WHEN** a manager rejects a counted line
- **THEN** the line status becomes `RECOUNT` and the label reads "Ask for recount"
