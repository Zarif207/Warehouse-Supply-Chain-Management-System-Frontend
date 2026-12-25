## ADDED Requirements

### Requirement: Screen 5.1 Company settings
The page SHALL let the owner change the details printed on invoices and the number of warning days before expiry, and SHALL show the web address as fixed.

#### Scenario: Change the phone
- **WHEN** the owner saves a new number
- **THEN** a toast confirms it, and new invoices use it; old invoices stay as they are

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 5.1 in `screens/05-settings-plan-and-help.md` shows, and the page header stays

### Requirement: Screen 5.2 Plan and trial
The page SHALL show the days left, the use of the limits and both plans, and SHALL say what stops when the trial ends.

#### Scenario: Choose a plan that is too small
- **WHEN** the company has 2 warehouses and chooses Starter
- **THEN** the page says which limit is passed and changes nothing

#### Scenario: Trial ended
- **WHEN** the status is `ENDED`
- **THEN** the banner says that ordering and receiving are paused and that all records can still be read

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 5.2 in `screens/05-settings-plan-and-help.md` shows, and the page header stays

### Requirement: Screen 5.3 Help and report a problem
The help drawer SHALL open over any page, offer short answers before the form, and send the page, company, user and time with the report.

#### Scenario: Report from an order
- **WHEN** a manager presses help on an order and sends a report
- **THEN** the report holds the path of that order, and the order is still open behind the drawer

#### Scenario: Reply to a solved report
- **WHEN** the person answers a `SOLVED` report
- **THEN** its pill changes to Open

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 5.3 in `screens/05-settings-plan-and-help.md` shows, and the page header stays

### Requirement: Loading and company change on screens 5.1 to 5.3
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
