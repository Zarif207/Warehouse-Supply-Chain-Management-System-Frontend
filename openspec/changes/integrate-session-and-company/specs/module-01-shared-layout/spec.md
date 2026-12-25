## ADDED Requirements

### Requirement: Screen 1.1 App shell
The app frame SHALL show a dark rail with the areas of the signed-in role, a section panel with the pages of the chosen area, and a top bar, and it SHALL hide every area and page that the role may not open.

#### Scenario: Change the area
- **WHEN** an owner presses Selling in the rail
- **THEN** the panel lists the selling pages and the first one opens, while the frame stays in place

#### Scenario: Staff menu
- **WHEN** a staff member signs in
- **THEN** Company, Reports and the trial card are not shown

#### Scenario: Change the company
- **WHEN** a person switches to another company
- **THEN** menu, warehouse select, counts and all cached data belong to the new company before anything is shown

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 1.1 in `screens/01-shared-layout.md` shows, and the page header stays

### Requirement: Screen 1.2 Data table
List pages SHALL share one table that keeps filter, sort and page in the URL and shows skeleton, empty, error and no-permission states inside the list panel.

#### Scenario: Open a filtered link
- **WHEN** a person opens a link with a status and page 2 in it
- **THEN** the list shows that filter and page

#### Scenario: Nothing matches
- **WHEN** a search finds no rows
- **THEN** the panel says that nothing matches and offers to clear the filters

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 1.2 in `screens/01-shared-layout.md` shows, and the page header stays

### Requirement: Screen 1.3 Form
Every create or edit form SHALL open as a dialog or a drawer over the page it came from, and it SHALL keep the typed values when saving fails.

#### Scenario: Saving fails
- **WHEN** the server answers 409 for a repeated SKU
- **THEN** the message stands under SKU, the other values stay and the form is still open

#### Scenario: Close with changes
- **WHEN** a person closes a form with typed values
- **THEN** the app asks once before the values are lost

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 1.3 in `screens/01-shared-layout.md` shows, and the page header stays

### Requirement: Screen 1.4 Empty, loading, error and not allowed
Every page SHALL use the same centred empty, loading, error, not-allowed and not-found states, in the order error, loading, empty, content.

#### Scenario: The server cannot be reached
- **WHEN** a list request fails
- **THEN** the title and toolbar stay, and the panel says that the data is safe with Try again

#### Scenario: No permission
- **WHEN** the server answers 403
- **THEN** the page says who can help and leads to a page the person may open

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 1.4 in `screens/01-shared-layout.md` shows, and the page header stays

### Requirement: Loading and company change on screens 1.1 to 1.4
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
