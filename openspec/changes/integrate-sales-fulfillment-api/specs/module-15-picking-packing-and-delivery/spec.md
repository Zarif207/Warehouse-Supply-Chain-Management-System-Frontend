## ADDED Requirements

### Requirement: Screen 15.2 Orders to pick
The page SHALL name one order to do next, started ones first, and list the others below it.

#### Scenario: Start
- **WHEN** the person starts an order
- **THEN** it is `PICKING` and 15.3 opens

#### Scenario: All picked
- **WHEN** every line of an order is picked
- **THEN** its button says "Pack the order"

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.2 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Screen 15.3 Pick an order
The page SHALL lead along the shelves, and accept only the right product. Reporting missing pieces comes with API-15-1.

#### Scenario: Wrong product
- **WHEN** the scanned code belongs to another product
- **THEN** nothing is picked and the message names the right one

#### Scenario: Pieces are missing (later, API-15-1 and API-15-2)
- **WHEN** staff report 2 missing
- **THEN** the manager can choose another shelf or lower the order

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.3 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Screen 15.4 Pack an order
The page SHALL turn one square green per scanned piece and pack only when the numbers match what was picked.

#### Scenario: Pack
- **WHEN** all 20 pieces are scanned
- **THEN** the order is `PACKED` and the result page shows the invoice number

#### Scenario: Large order
- **WHEN** the order has 400 pieces
- **THEN** the person types the number per product

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.4 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Screen 15.5 Assign a delivery
The dialog SHALL show who can take the delivery with their load and stops, and SHALL give it to one person.

#### Scenario: Give it to Jamal
- **WHEN** the manager confirms
- **THEN** the delivery is `ASSIGNED` and stands in Jamal’s tasks

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.5 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Screen 15.6 Dispatch
The page SHALL show each delivery in the list and on the drawn map with the same number, and SHALL offer only the step its status allows.

#### Scenario: Ready to go
- **WHEN** the assigned person opens a ready delivery
- **THEN** the card offers 15.7

#### Scenario: Shop without an email (later, API-15-3)
- **WHEN** the delivery is `OUT` and the shop has no email
- **THEN** a manager can copy the link and the code

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.6 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Screen 15.7 Send the goods out
The step SHALL send out every chosen order, say that the stock goes down now, and report each order on its own.

#### Scenario: Leave with both
- **WHEN** the person confirms two orders
- **THEN** both are `OUT_FOR_DELIVERY` and the first stop opens on 15.6

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.7 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Screen 15.8 Complete a delivery and take payment
The page SHALL complete a delivery with the payment on the invoice, and SHALL show before saving what the shop still owes.

#### Scenario: Part payment
- **WHEN** the shop pays 1,000 of 1,400
- **THEN** the order is `DELIVERED` and `PARTLY_PAID`, and the money is with the collector

#### Scenario: Two came back (later, API-15-4)
- **WHEN** the shop takes 8 of 10
- **THEN** the bill is 800, two pieces wait in quarantine and the invoice gets version 2

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.8 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Screen 15.9 Failed delivery and new attempt
The drawer SHALL need a reason, keep the note, and offer another attempt. The way back to quarantine comes with API-15-5.

#### Scenario: Closed shop
- **WHEN** Jamal saves "The shop is closed"
- **THEN** the order is `DELIVERY_FAILED` and the manager sees the reason

#### Scenario: Next attempt
- **WHEN** a manager chooses Nasima
- **THEN** a delivery with attempt 2 stands in Nasima’s tasks

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.9 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Loading and company change on screens 15.2 to 15.9
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
