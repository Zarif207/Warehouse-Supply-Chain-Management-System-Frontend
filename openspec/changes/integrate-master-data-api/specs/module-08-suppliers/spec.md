## ADDED Requirements

### Requirement: Screen 8.1 Suppliers
The page SHALL show one card per supplier with the way they answer orders and the amount owed, and SHALL filter by both.

#### Scenario: Who gets money
- **WHEN** the owner presses We owe
- **THEN** only suppliers with an open amount show

#### Scenario: Open a supplier
- **WHEN** a card is pressed
- **THEN** 8.3 opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 8.1 in `screens/08-suppliers.md` shows, and the page header stays

### Requirement: Screen 8.2 New supplier
The drawer SHALL save a supplier with only a name and a phone number and keep the other fields closed until they are wanted.

#### Scenario: Quick add
- **WHEN** the manager types name and phone and saves
- **THEN** 8.3 opens for the new supplier

#### Scenario: Open the rest
- **WHEN** the manager opens "More"
- **THEN** the drawer body grows smoothly

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 8.2 in `screens/08-suppliers.md` shows, and the page header stays

### Requirement: Screen 8.3 Supplier detail
The page SHALL draw promised, wanted and real delivery days of the last orders and SHALL show what is owed.

#### Scenario: Late order
- **WHEN** an order came two days after the promise
- **THEN** its bar ends after the promised mark and the text says 2 days late

#### Scenario: Record a payment (later, API-8-2)
- **WHEN** the owner saves BDT 2,000
- **THEN** the amount owed goes down and the payment stands in the list

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 8.3 in `screens/08-suppliers.md` shows, and the page header stays

### Requirement: Screen 8.4 Invite a supplier to the portal
The modal SHALL say what the supplier will and will not see before sending, and SHALL show the link once on its second page.

#### Scenario: Send
- **WHEN** the owner sends the invitation
- **THEN** page 2 shows the link and the supplier’s pill changes to Invited

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 8.4 in `screens/08-suppliers.md` shows, and the page header stays

### Requirement: Loading and company change on screens 8.1 to 8.4
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
