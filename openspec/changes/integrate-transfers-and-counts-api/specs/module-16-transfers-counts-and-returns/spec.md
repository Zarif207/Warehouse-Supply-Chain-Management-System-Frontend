## ADDED Requirements

### Requirement: Screen 16.1 Transfers between warehouses
The page SHALL start with a transfer worth making, show what is on the way, and let the second warehouse count what arrives.

#### Scenario: Two are missing
- **WHEN** 50 were sent and 48 arrive
- **THEN** 48 go into the stock and the transfer shows a difference of 2

#### Scenario: Use the suggestion
- **WHEN** the manager presses Make this transfer
- **THEN** the form opens filled in and nothing is sent yet

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 16.1 in `screens/16-transfers-counts-and-returns.md` shows, and the page header stays

### Requirement: Screen 16.2 Stock counts and adjustments
The count SHALL never show the expected number to the person who counts, and stock SHALL change only after somebody else, or the owner, approves with a reason.

#### Scenario: Difference
- **WHEN** 47 are counted for 50 and the manager approves with Lost
- **THEN** the stock is 47 and the record holds −3, the reason and both names

#### Scenario: Own count
- **WHEN** a manager opens the review of their own count
- **THEN** Approve is off and says that somebody else must decide

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 16.2 in `screens/16-transfers-counts-and-returns.md` shows, and the page header stays

### Requirement: Loading and company change on screens 16.1 to 16.2
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
