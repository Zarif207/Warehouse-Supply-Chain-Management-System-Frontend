## ADDED Requirements

### Requirement: Screen 12.1 Inventory
The page SHALL split the stock of the chosen product into free, held and quarantine and list its shelves and batches.

#### Scenario: Low goods
- **WHEN** a person presses Low
- **THEN** only products with `isLow` show

#### Scenario: Several warehouses
- **WHEN** the owner looks at all warehouses
- **THEN** each row names its warehouse

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 12.1 in `screens/12-stock-batches-and-reorder.md` shows, and the page header stays

### Requirement: Screen 12.2 Stock of one product by shelf and batch
The page SHALL mark every shelf that holds the product on the plan of the warehouse and show the pieces and batch of the chosen shelf.

#### Scenario: Two shelves
- **WHEN** the product lies on A-01-03 and B-02-01
- **THEN** both are marked and pressing one shows its batch

#### Scenario: Without colour
- **WHEN** a person uses a screen reader
- **THEN** a list names the same shelves and pieces

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 12.2 in `screens/12-stock-batches-and-reorder.md` shows, and the page header stays

### Requirement: Screen 12.3 Stock movements
The page SHALL join the two halves of a move into one row with from, to, pieces and person, and SHALL never offer to edit it.

#### Scenario: Putaway
- **WHEN** 90 pieces moved from RCV to A-01-03
- **THEN** one row shows RCV, 90 and A-01-03

#### Scenario: Half of a pair on the next page
- **WHEN** only the minus is loaded
- **THEN** the row shows with one end and is completed when the older rows load

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 12.3 in `screens/12-stock-batches-and-reorder.md` shows, and the page header stays

### Requirement: Loading and company change on screens 12.1 to 12.3
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
