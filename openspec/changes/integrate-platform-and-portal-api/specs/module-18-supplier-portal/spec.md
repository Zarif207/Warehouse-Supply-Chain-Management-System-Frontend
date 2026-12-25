## ADDED Requirements

### Requirement: Screen 18.1 Supplier accepts the invitation
A supplier SHALL accept with an existing or a new login, and a second company SHALL be added to the same login.

#### Scenario: Second company
- **WHEN** a supplier of another company accepts
- **THEN** both companies are in the menu and the new one is open

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 18.1 in `screens/18-supplier-portal.md` shows, and the page header stays

### Requirement: Screen 18.2 Portal home and company picker
The portal home SHALL put the order that waits longest in the middle with both answers, and SHALL never mix two companies.

#### Scenario: Say yes
- **WHEN** the supplier presses Say yes
- **THEN** 18.4 opens on the yes side

#### Scenario: Other company
- **WHEN** the supplier chooses Meghna Distributors
- **THEN** all numbers and orders belong to that company

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 18.2 in `screens/18-supplier-portal.md` shows, and the page header stays

### Requirement: Screen 18.3 Portal: purchase orders
The list SHALL show for each order which of the four steps it has reached, in words and as a line.

#### Scenario: Answer
- **WHEN** an `APPROVED` order is opened
- **THEN** 18.4 opens

#### Scenario: Arrived
- **WHEN** an order is `PARTLY_RECEIVED` or `RECEIVED`
- **THEN** 18.5 opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 18.3 in `screens/18-supplier-portal.md` shows, and the page header stays

### Requirement: Screen 18.4 Portal: accept or decline an order
The page SHALL ask for a day with yes and a reason with no, and SHALL show the given answer instead of the buttons afterwards.

#### Scenario: Yes
- **WHEN** the supplier chooses 19 December
- **THEN** the order is `ACCEPTED` and stands under Arrivals in Dhaka

#### Scenario: No
- **WHEN** the supplier chooses Out of stock
- **THEN** the order is `DECLINED` with that reason

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 18.4 in `screens/18-supplier-portal.md` shows, and the page header stays

### Requirement: Screen 18.5 Portal: what arrived
The receipt SHALL explain in numbers why the supplier is paid for the good pieces only.

#### Scenario: Ten broken
- **WHEN** 100 were ordered and 90 were good
- **THEN** the sum shows 5,000, minus 500, 4,500

#### Scenario: Closed
- **WHEN** the order is `CLOSED`
- **THEN** the box says that no more pieces are expected

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 18.5 in `screens/18-supplier-portal.md` shows, and the page header stays

### Requirement: Screen 18.6 Portal: money owed and payments
The page SHALL show the amount owed by the chosen company in one large number and explain it with receipts and payments.

#### Scenario: An order on the way
- **WHEN** an accepted order is worth 16,308
- **THEN** it stands under "What can come on top" and is not in the large number

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 18.6 in `screens/18-supplier-portal.md` shows, and the page header stays

### Requirement: Loading and company change on screens 18.1 to 18.6
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
