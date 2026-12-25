## ADDED Requirements

### Requirement: Screen 6.1 Warehouses
The page SHALL show each warehouse with its shelves in use, stock value and manager, and SHALL offer a new one only to the owner.

#### Scenario: Manager opens the page
- **WHEN** the manager works in Dhaka
- **THEN** only Dhaka shows, without New warehouse

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 6.1 in `screens/06-warehouses-and-shelves.md` shows, and the page header stays

### Requirement: Screen 6.2 New warehouse
The drawer SHALL create the warehouse from four fields and then offer the two next steps.

#### Scenario: Code is taken
- **WHEN** the server answers 409
- **THEN** the message stands under Code and the drawer stays open

#### Scenario: Next step
- **WHEN** the owner presses Add shelves
- **THEN** 6.4 opens for the new warehouse

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 6.2 in `screens/06-warehouses-and-shelves.md` shows, and the page header stays

### Requirement: Screen 6.3 Warehouse detail
The page SHALL lead with what waits in this warehouse and then show every shelf as a cell with its pieces and state.

#### Scenario: Goods wait at receiving
- **WHEN** RCV holds 923 pieces
- **THEN** the first card says so and leads to 11.5 for this warehouse

#### Scenario: State without colour
- **WHEN** a shelf is `EXPIRING`
- **THEN** its cell has a mark and a text for screen readers, not only a colour

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 6.3 in `screens/06-warehouses-and-shelves.md` shows, and the page header stays

### Requirement: Screen 6.4 Zones, racks and shelves
The page SHALL place a new rack on a free place of the floor and show the shelf codes before saving.

#### Scenario: Place a rack
- **WHEN** the manager taps a free place, writes D-01 and chooses 4 shelves
- **THEN** after saving, the codes D-01-01 to D-01-04 exist at that place

#### Scenario: Leave with unsaved racks
- **WHEN** the manager goes to another page
- **THEN** the app asks before the new racks are lost

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 6.4 in `screens/06-warehouses-and-shelves.md` shows, and the page header stays

### Requirement: Loading and company change on screens 6.1 to 6.4
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
