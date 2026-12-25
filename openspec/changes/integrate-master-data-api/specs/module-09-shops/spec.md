## ADDED Requirements

### Requirement: Screen 9.1 Shops and dues
The page SHALL show for each shop how much of its credit limit is used and how much it can still buy, and SHALL mark late shops with more than a colour.

#### Scenario: Late shops
- **WHEN** a manager presses Late
- **THEN** only shops with an overdue bill show

#### Scenario: No credit
- **WHEN** the limit is 0
- **THEN** the ring is empty and the card says "No credit"

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 9.1 in `screens/09-shops.md` shows, and the page header stays

### Requirement: Screen 9.2 New shop
The drawer SHALL write the typed name on the shop front while typing and SHALL send credit fields only for an owner or manager.

#### Scenario: Staff adds a shop
- **WHEN** a staff member saves
- **THEN** the shop exists with that person as the seller and without a credit limit

#### Scenario: Known phone
- **WHEN** the server answers 409
- **THEN** the message stands under the phone and the values stay

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 9.2 in `screens/09-shops.md` shows, and the page header stays

### Requirement: Screen 9.3 Shop detail
The page SHALL answer first what the shop owes and by when, and then tell its story from newest to oldest.

#### Scenario: Nothing owed
- **WHEN** `due` is 0
- **THEN** the banner says "Karim Store owes nothing" and shows a balance when there is one

#### Scenario: New order
- **WHEN** a person presses New order
- **THEN** 13.2 opens with this shop chosen

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 9.3 in `screens/09-shops.md` shows, and the page header stays

### Requirement: Screen 9.4 Credit limit and payment days
The dialog SHALL show the payment days on real dates and the limit as a bar while the values are changed.

#### Scenario: 30 days
- **WHEN** the manager presses 30
- **THEN** the calendar and the last day to pay change at once

#### Scenario: From an order
- **WHEN** the dialog was opened from the credit warning on 13.4
- **THEN** after saving, the order shows again with the new limit

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 9.4 in `screens/09-shops.md` shows, and the page header stays

### Requirement: Loading and company change on screens 9.1 to 9.4
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
