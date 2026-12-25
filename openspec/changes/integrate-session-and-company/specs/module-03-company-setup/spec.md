## ADDED Requirements

### Requirement: Screen 3.1 Create company
The page SHALL need only the company name, start the 30-day trial with it, and lead to the first warehouse.

#### Scenario: Create the company
- **WHEN** the owner sends a name
- **THEN** the new company is active and 3.2 opens as step 2 of 4

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 3.1 in `screens/03-company-setup.md` shows, and the page header stays

### Requirement: Screen 3.2 Set up the first warehouse
The step SHALL create the warehouse with the racks and shelves of the chosen size, and SHALL continue after a partial failure without making anything twice.

#### Scenario: Small warehouse
- **WHEN** the owner chooses Small and sends the form
- **THEN** one zone, two racks and eight shelves exist

#### Scenario: One call fails
- **WHEN** the second rack cannot be made
- **THEN** the page names it, and Finish the rest makes only that rack

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 3.2 in `screens/03-company-setup.md` shows, and the page header stays

### Requirement: Screen 3.3 Trial started and setup checklist
The checklist SHALL tick each step from real counts, make only the next step primary, and give way to the start page of the owner when all five are done.

#### Scenario: First supplier
- **WHEN** the owner adds a supplier and comes back
- **THEN** step 3 is ticked and step 4 is the primary one

#### Scenario: All done
- **WHEN** every count is above its limit
- **THEN** the start page of the owner opens instead: 10.1 until the dashboard 17.1 is built

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 3.3 in `screens/03-company-setup.md` shows, and the page header stays

### Requirement: Screen 3.4 Opening stock and dues
The page SHALL collect opening stock, shop dues and supplier dues, show their totals while typing, and save them in one step.

#### Scenario: Save the first day
- **WHEN** the owner enters rows in two lists and saves
- **THEN** both are saved as opening entries and the totals are kept

#### Scenario: Work has started
- **WHEN** the first order was received
- **THEN** the page can only be read

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 3.4 in `screens/03-company-setup.md` shows, and the page header stays

### Requirement: Loading and company change on screens 3.1 to 3.4
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
