## ADDED Requirements

### Requirement: Screen 16.3 Returns and quarantine
The page SHALL show one product at a time with what each decision means in money, and SHALL refuse the shelf for expired or blocked batches.

#### Scenario: Expired batch
- **WHEN** the batch has expired
- **THEN** "Put on the shelf" is off and says why

#### Scenario: Send back pieces that were counted as good
- **WHEN** the manager confirms
- **THEN** the supplier gets a debit note with the amount

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 16.3 in `screens/16-transfers-counts-and-returns.md` shows, and the page header stays

### Requirement: Loading and company change on screens 16.3
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
