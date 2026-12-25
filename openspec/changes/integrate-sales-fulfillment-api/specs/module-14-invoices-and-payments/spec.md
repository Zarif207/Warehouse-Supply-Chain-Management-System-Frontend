## ADDED Requirements

### Requirement: Screen 14.1 Invoices
The page SHALL show the invoices of the last 12 days as a chart above the paper wall, and a chosen day SHALL filter the papers.

#### Scenario: Choose a day
- **WHEN** a person presses 16 December
- **THEN** only the invoices of that day show and the day can be cleared again

#### Scenario: New version (later, API-15-4)
- **WHEN** an order has a revised invoice
- **THEN** only the paper with `isCurrent` shows, with "Version 2"

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 14.1 in `screens/14-invoices-and-payments.md` shows, and the page header stays

### Requirement: Screen 14.2 Invoice
The page SHALL keep the invoice list beside the opened invoice, show first what is open today, and print only the paper.

#### Scenario: Open the next invoice
- **WHEN** a person presses another row
- **THEN** the right side and the address change, the list keeps its place

#### Scenario: Earlier due
- **WHEN** the shop had a due before this invoice
- **THEN** the paper shows "Before this invoice" above the total due

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 14.2 in `screens/14-invoices-and-payments.md` shows, and the page header stays

### Requirement: Screen 14.3 Record a payment and split it
The dialog SHALL show before saving how the amount fills the open orders, oldest first or from the chosen one, and SHALL save it once.

#### Scenario: Three orders
- **WHEN** 20,000 is typed for open amounts of 13,402, 10,612 and 4,449
- **THEN** the first glass is full, the second holds 6,598, the third is empty

#### Scenario: Too much
- **WHEN** the amount is above what the shop owes
- **THEN** the message under the amount says what the shop owes, and Save is off

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 14.3 in `screens/14-invoices-and-payments.md` shows, and the page header stays

### Requirement: Screen 14.4 Shop ledger: bills and payments
The page SHALL show each order as a bar filled by its payments, open orders first, and the sum SHALL equal what the shop owes.

#### Scenario: Cash with staff
- **WHEN** a payment is `WITH_COLLECTOR`
- **THEN** it says "With Jamal"; the button that confirms the money comes with API-14-3

#### Scenario: Correct a payment (later, API-14-2)
- **WHEN** a manager gives a reason
- **THEN** a new opposite entry shows and the old one stays

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 14.4 in `screens/14-invoices-and-payments.md` shows, and the page header stays

### Requirement: Loading and company change on screens 14.1 to 14.4
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
