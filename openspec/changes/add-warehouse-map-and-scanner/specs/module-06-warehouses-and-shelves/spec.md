## ADDED Requirements

### Requirement: Screen 6.5 Warehouse map
The map SHALL show how full each shelf is with a shade and a number, and SHALL mark every shelf that holds a searched product.

#### Scenario: Find a product
- **WHEN** a person searches mango juice
- **THEN** the shelves that hold it get a ring and the others fade

#### Scenario: Open a shelf
- **WHEN** a square is pressed
- **THEN** the side card shows its pieces, products and batches

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 6.5 in `screens/06-warehouses-and-shelves.md` shows, and the page header stays

### Requirement: Loading and company change on screens 6.5
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
