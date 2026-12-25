## ADDED Requirements

### Requirement: Screen 11.1 Arrivals
The page SHALL list accepted deliveries by promised day and show the contents of the chosen one with the shelf each product goes to.

#### Scenario: Count
- **WHEN** a staff member presses Count this delivery
- **THEN** 11.2 opens for that order

#### Scenario: Late truck
- **WHEN** the promised day has passed
- **THEN** the row says how many days late and stands on top

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 11.1 in `screens/11-receiving-and-putaway.md` shows, and the page header stays

### Requirement: Screen 11.2 Count a delivery
The count SHALL start at zero, and take pieces or cartons. Counting without internet comes with 15.1.

#### Scenario: Cartons
- **WHEN** the person chooses Cartons of 24 and types 4
- **THEN** the number shows 96 pieces

#### Scenario: No internet (later, with 15.1)
- **WHEN** the connection is gone
- **THEN** counting goes on and the bar says how many counts wait to be sent

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 11.2 in `screens/11-receiving-and-putaway.md` shows, and the page header stays

### Requirement: Screen 11.3 Quality check: batch, expiry, damage
The check SHALL split the counted pieces into good and damaged, ask what is wrong when there is damage, and save everything as one receipt.

#### Scenario: Ten broken
- **WHEN** the person marks 10 of 100
- **THEN** the receipt holds 90 good and 10 damaged with the note

#### Scenario: Everything broken
- **WHEN** all 100 are marked
- **THEN** the receipt is saved with 0 good

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 11.3 in `screens/11-receiving-and-putaway.md` shows, and the page header stays

### Requirement: Screen 11.4 Goods receipt
The receipt SHALL show what was counted as a printable document and lead to the shelf as the next step.

#### Scenario: Print
- **WHEN** the person presses Print
- **THEN** only the paper is printed

#### Scenario: Go on
- **WHEN** the person presses Put 90 on shelf A-01-03
- **THEN** 11.6 opens for this batch

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 11.4 in `screens/11-receiving-and-putaway.md` shows, and the page header stays

### Requirement: Screen 11.5 Waiting for a shelf
The page SHALL show every batch in the receiving area as a card that starts with its shelf code.

#### Scenario: No suggestion
- **WHEN** `suggestedShelf` is empty
- **THEN** the sign says "Choose a shelf" and the drawer starts with the shelf list

#### Scenario: Scan
- **WHEN** a person scans a product that waits
- **THEN** its card opens 11.6

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 11.5 in `screens/11-receiving-and-putaway.md` shows, and the page header stays

### Requirement: Screen 11.6 Put goods on a shelf
The drawer SHALL accept the goods only after product and shelf match, and SHALL allow a part of the pieces.

#### Scenario: Wrong shelf
- **WHEN** the person scans A-02-03 for A-01-03
- **THEN** step two turns red, names both shelves and the button stays off

#### Scenario: A part
- **WHEN** the person puts 60 of 90 away
- **THEN** the card on 11.5 stays with 30 pieces

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 11.6 in `screens/11-receiving-and-putaway.md` shows, and the page header stays

### Requirement: Loading and company change on screens 11.1 to 11.6
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
