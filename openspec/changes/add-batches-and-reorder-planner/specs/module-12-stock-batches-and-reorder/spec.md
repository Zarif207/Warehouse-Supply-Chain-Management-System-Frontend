## ADDED Requirements

### Requirement: Screen 12.4 Batches and expiry
The page SHALL start with the money that is lost and at risk and list batches by value, with a way to act on each.

#### Scenario: Offer it to shops
- **WHEN** the manager presses it
- **THEN** 13.2 opens with this product chosen

#### Scenario: Search a batch
- **WHEN** the manager types MJ-2412
- **THEN** the batch shows and leads to 12.5

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 12.4 in `screens/12-stock-batches-and-reorder.md` shows, and the page header stays

### Requirement: Screen 12.5 Batch detail and recall
Blocking SHALL need a reason, say before how many pieces and shops it touches, and then offer the recall email for the shops that have an address.

#### Scenario: Block a batch
- **WHEN** the manager confirms
- **THEN** no order can take it any more and the orders that are now short are listed

#### Scenario: Shop without an email
- **WHEN** one shop has no address
- **THEN** the recall page shows its phone number

#### Scenario: Allow it again
- **WHEN** the manager writes a reason
- **THEN** the batch can be sold again and the history shows both

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 12.5 in `screens/12-stock-batches-and-reorder.md` shows, and the page header stays

### Requirement: Screen 12.6 Reorder planner
The planner SHALL draw days left against delivery days, let the manager change the amounts, and only make drafts.

#### Scenario: Make the orders
- **WHEN** two suppliers are chosen
- **THEN** two `DRAFT` orders exist and nothing is sent

#### Scenario: New product
- **WHEN** sales are known for less than 7 days
- **THEN** the row says "Not enough sales yet" and suggests nothing

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 12.6 in `screens/12-stock-batches-and-reorder.md` shows, and the page header stays

### Requirement: Loading and company change on screens 12.4 to 12.6
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
