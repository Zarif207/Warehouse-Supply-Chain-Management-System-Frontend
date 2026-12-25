## ADDED Requirements

### Requirement: Screen 13.1 Sales orders
The list SHALL show for every order how far it is on its way from entered to paid, also as text.

#### Scenario: Failed delivery
- **WHEN** the status is `DELIVERY_FAILED`
- **THEN** the line stops at On the road with the pill "Not delivered"

#### Scenario: Open an order
- **WHEN** a row is pressed
- **THEN** the page for its status opens: 13.3, 13.4 or 13.5

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 13.1 in `screens/13-sales-orders.md` shows, and the page header stays

### Requirement: Screen 13.2 New sales order
The page SHALL take an order one product at a time with a keypad, in pieces or cartons, and save it as `PENDING` exactly once.

#### Scenario: Cartons
- **WHEN** the person chooses Cartons and types 2 for a carton of 24
- **THEN** the line holds 48 pieces

#### Scenario: Press twice
- **WHEN** Save order is pressed twice
- **THEN** one order exists

#### Scenario: Discount
- **WHEN** a manager gives 10 percent on 1,000
- **THEN** the total shows 900

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 13.2 in `screens/13-sales-orders.md` shows, and the page header stays

### Requirement: Screen 13.3 Pending sales order
The page SHALL say who must act next and allow cancelling with a reason until the order is confirmed.

#### Scenario: Cancel
- **WHEN** the person who entered it cancels with a reason
- **THEN** the order is `CANCELLED` and the reason is in the history

#### Scenario: Short
- **WHEN** `quantityShort` is 6
- **THEN** the goods panel says "Only 14 free, 6 short"

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 13.3 in `screens/13-sales-orders.md` shows, and the page header stays

### Requirement: Screen 13.4 Confirm and reserve stock
The page SHALL show which pieces will be held, by earliest expiry, and SHALL confirm above the credit limit only with a reason.

#### Scenario: Two managers at once
- **WHEN** the last pieces are taken by another order
- **THEN** the page shows the message with the number that is left and holds nothing

#### Scenario: Above the limit
- **WHEN** the order passes the limit
- **THEN** Confirm is off until a reason is written

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 13.4 in `screens/13-sales-orders.md` shows, and the page header stays

### Requirement: Screen 13.5 Delivered order
The page SHALL show the result of the delivery, what was paid and what is still open, with the invoice and payment one press away.

#### Scenario: Part delivered (later, API-15-4)
- **WHEN** the status is `PARTLY_DELIVERED`
- **THEN** the page says "took 18 of 20" and names what came back

#### Scenario: Record payment
- **WHEN** the person presses it
- **THEN** 14.3 opens with this order chosen

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 13.5 in `screens/13-sales-orders.md` shows, and the page header stays

### Requirement: Loading and company change on screens 13.1 to 13.5
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
