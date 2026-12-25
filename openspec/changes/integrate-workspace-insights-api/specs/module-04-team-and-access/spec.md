## ADDED Requirements

### Requirement: Screen 4.1 Team members
The team page SHALL show the people on the left and the access, open tasks and cash of the chosen person on the right.

#### Scenario: Choose a person
- **WHEN** the owner presses Jamal
- **THEN** the right side shows Jamal and the link in the address bar opens the same person

#### Scenario: Invitation ended
- **WHEN** an invitation is `EXPIRED`
- **THEN** the row says Expired and the profile offers Resend

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 4.1 in `screens/04-team-and-access.md` shows, and the page header stays

### Requirement: Screen 4.2 Invite a team member
The dialog SHALL need at least one warehouse, ask for an approval limit only when a manager may approve, and go on to 4.3 as its result page.

#### Scenario: Invite staff
- **WHEN** the owner chooses Warehouse staff
- **THEN** the approval part closes smoothly and is not sent

#### Scenario: Manager without a limit
- **WHEN** approval is on and the amount is empty
- **THEN** the message stands under the amount and nothing is sent

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 4.2 in `screens/04-team-and-access.md` shows, and the page header stays

### Requirement: Screen 4.3 Invitation link and resend
The result page SHALL show the invitation link once, with one press to copy it, and SHALL never say that the email was delivered.

#### Scenario: Copy the link
- **WHEN** the owner presses Copy link
- **THEN** the label changes to Copied for two seconds

#### Scenario: Resend
- **WHEN** the owner presses Resend for an ended invitation
- **THEN** a new link shows and the old one no longer works

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 4.3 in `screens/04-team-and-access.md` shows, and the page header stays

### Requirement: Screen 4.4 Member access and roles
The drawer SHALL change role, warehouses and permissions of one person, and SHALL ask before it stops access, naming open tasks and money not handed in.

#### Scenario: Stop access
- **WHEN** the owner confirms for a person with 6 open tasks
- **THEN** the person is `INACTIVE`, and the question had named the tasks and the cash

#### Scenario: Change to staff
- **WHEN** a manager becomes staff
- **THEN** the approval limit is removed and the two staff switches show

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 4.4 in `screens/04-team-and-access.md` shows, and the page header stays

### Requirement: Loading and company change on screens 4.1 to 4.4
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
