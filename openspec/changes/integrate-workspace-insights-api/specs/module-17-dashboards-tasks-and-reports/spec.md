## ADDED Requirements

### Requirement: Screen 17.1 Owner dashboard
The dashboard SHALL lead with the stock value and then show what waits for the owner, and SHALL renew its data while it is open.

#### Scenario: An order comes in
- **WHEN** a manager sends an order for approval
- **THEN** it shows under "Waiting for you" without reloading

#### Scenario: Open it
- **WHEN** the owner presses Review
- **THEN** 10.4 opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.1 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Screen 17.2 Manager dashboard
The manager dashboard SHALL have the same structure as the owner’s, filled only with the manager’s own warehouses.

#### Scenario: Two warehouses
- **WHEN** the manager works in two
- **THEN** the banner adds both and the panel lists each

#### Scenario: Confirm
- **WHEN** the manager presses Check and confirm
- **THEN** 13.4 opens; nothing is confirmed from the dashboard itself

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.2 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Screen 17.3 Staff home
The staff home SHALL name one task with one button and show the counts of all others.

#### Scenario: Start
- **WHEN** Jamal presses Start counting
- **THEN** 11.2 opens for that delivery

#### Scenario: Sales person
- **WHEN** the person takes orders
- **THEN** "New order" and their own open orders show

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.3 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Screen 17.4 My tasks
A person SHALL be able to reorder cards inside a column by dragging, and a card SHALL return to its place when it is dropped on another column.

#### Scenario: Drag inside the column
- **WHEN** Jamal drags the third card to the top
- **THEN** the others make room smoothly and the order is there after a reload

#### Scenario: Drag to another column
- **WHEN** a Pick card is dropped on Deliver
- **THEN** it glides back and nothing changes

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.4 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Screen 17.5 Alerts
The page SHALL group alerts by how soon money is lost and lead each one to the page where it can be solved.

#### Scenario: Late shops
- **WHEN** the manager presses See all
- **THEN** 9.1 opens with Late chosen

#### Scenario: Solved
- **WHEN** the goods arrive
- **THEN** the alert is gone at the next reading, without a button

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.5 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Screen 17.6 Reports
The page SHALL show sales, best shops, best products, pieces and losses for one period on one page.

#### Scenario: Change the period
- **WHEN** the owner chooses November
- **THEN** all panels change together and the period is in the address

#### Scenario: Open a shop
- **WHEN** a bar is pressed
- **THEN** 9.3 opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.6 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Screen 17.7 Activity history
The page SHALL tell who changed what and when in sentences, newest first, without any way to change or delete a line.

#### Scenario: Only money
- **WHEN** the owner leaves only Money checked
- **THEN** payments and credit changes show

#### Scenario: Open the object
- **WHEN** the name of an order is pressed
- **THEN** that order opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.7 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Screen 17.8 AI assistant
The assistant SHALL answer beside the work with its source and time, and SHALL never change anything itself.

#### Scenario: Make the order
- **WHEN** the manager presses it with 260
- **THEN** 10.2 opens filled in; nothing is saved

#### Scenario: No typed questions left
- **WHEN** the limit of the day is reached
- **THEN** the field is off and the ready questions still work

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 17.8 in `screens/17-dashboards-tasks-and-reports.md` shows, and the page header stays

### Requirement: Loading and company change on screens 17.1 to 17.8
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
