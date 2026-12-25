## ADDED Requirements

### Requirement: Screen 19.1 Platform dashboard
The page SHALL show totals and growth above one house card per company, and every state SHALL also be written as text.

#### Scenario: Open a company
- **WHEN** a house is pressed
- **THEN** 19.3 opens for that company

#### Scenario: Many companies
- **WHEN** there are more than 24
- **THEN** the first 24 show with "All companies" to 19.2

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.1 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Screen 19.2 Companies
The page SHALL show the used and free room of each plan as marks and as numbers.

#### Scenario: Full plan
- **WHEN** a company uses 1 of 1 warehouses
- **THEN** the card says "Full" beside the marks

#### Scenario: Open a card
- **WHEN** a card is pressed
- **THEN** 19.3 opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.2 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Screen 19.3 Company detail: suspend or reactivate
Suspending SHALL need a reason and the typed first word of the name; opening again SHALL need one confirmation.

#### Scenario: Wrong name
- **WHEN** the typed word is not the name
- **THEN** Suspend stays off

#### Scenario: Suspended
- **WHEN** the admin confirms
- **THEN** the company is `SUSPENDED`, its people read why at the next request, and nothing is deleted

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.3 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Screen 19.4 Plans
The page SHALL show both plans side by side and change one at a time in place, naming how many companies it touches.

#### Scenario: Change the price
- **WHEN** the admin saves 1,600 for Business
- **THEN** the column shows 1,600 and the other plan did not change

#### Scenario: Lower limit
- **WHEN** the new limit is below what a company uses
- **THEN** the bar names the company before saving

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.4 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Screen 19.5 Subscriptions and trials
The time line SHALL show for every company when the trial ran and which plan followed, with the state in words.

#### Scenario: Trial over without a plan
- **WHEN** the status is `ENDED`
- **THEN** a dashed bar runs from the end of the trial to today

#### Scenario: Open a company
- **WHEN** a row is pressed
- **THEN** 19.3 opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.5 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Screen 19.8 System health and trial length
The page SHALL say in one sentence whether the program and the database answer, with the time of the check.

#### Scenario: The database is down
- **WHEN** the second check answers 503
- **THEN** the panel turns red and names the database

#### Scenario: Check again
- **WHEN** the admin presses it
- **THEN** both checks run together and the time changes

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.8 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Loading and company change on screens 19.1 to 19.8
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
