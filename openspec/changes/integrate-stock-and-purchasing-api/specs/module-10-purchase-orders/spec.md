## ADDED Requirements

### Requirement: Screen 10.1 Purchase orders
The page SHALL open as a board, offer the same orders as a list, and keep view, filter and page in the URL.

#### Scenario: Change the view
- **WHEN** the manager presses List
- **THEN** the same filters stay and the table shows

#### Scenario: Late order
- **WHEN** the promised day has passed
- **THEN** the card says how many days late

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 10.1 in `screens/10-purchase-orders.md` shows, and the page header stays

### Requirement: Screen 10.2 New purchase order
The page SHALL let the manager fill an order from the supplier’s own products, show the total while adding, and say before saving when the owner must approve.

#### Scenario: Below the limit
- **WHEN** the total is within the manager’s limit
- **THEN** the yellow note does not show

#### Scenario: Copy a declined order
- **WHEN** the manager presses "Copy into a new order" on a `DECLINED` order
- **THEN** supplier, lines and prices are filled in and nothing is saved yet

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 10.2 in `screens/10-purchase-orders.md` shows, and the page header stays

### Requirement: Screen 10.3 Purchase order draft: send for approval
Sending SHALL ask once, repeat the total, and say who decides: the owner, or the manager within the limit.

#### Scenario: Above the limit
- **WHEN** a manager with a limit of 3,000 sends 5,000
- **THEN** the status is `WAITING_FOR_APPROVAL` and Edit is gone

#### Scenario: Within the limit
- **WHEN** a manager sends 2,000 with a limit of 3,000
- **THEN** the button says Approve, and the order is `APPROVED`

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 10.3 in `screens/10-purchase-orders.md` shows, and the page header stays

### Requirement: Screen 10.4 Approve or send back
The page SHALL offer exactly two answers, need a reason for sending back, and show the reason in the draft.

#### Scenario: Send back
- **WHEN** the owner writes "Please order 72 this time" and presses Send back
- **THEN** the order is `DRAFT` and Sadia reads the reason

#### Scenario: No reason
- **WHEN** the reason is empty
- **THEN** the button is off and says that a reason is needed

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 10.4 in `screens/10-purchase-orders.md` shows, and the page header stays

### Requirement: Screen 10.5 Record the supplier’s answer
The drawer SHALL record the phone answer with a delivery day for yes and a reason for no, for all pieces of the order.

#### Scenario: Yes
- **WHEN** the manager chooses Yes and 19 December
- **THEN** the order is `ACCEPTED`, recorded by phone, with that day

#### Scenario: No
- **WHEN** the manager chooses No without a reason
- **THEN** Save is off until a reason is written

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 10.5 in `screens/10-purchase-orders.md` shows, and the page header stays

### Requirement: Screen 10.6 Follow a purchase order and close it
The page SHALL say in one sentence how much has come and offer only the actions its status allows; closing SHALL repeat what is kept and what is paid.

#### Scenario: Close a partly received order
- **WHEN** the manager confirms the dialog
- **THEN** the order is `CLOSED` and nothing more can be received on it

#### Scenario: Nothing arrived
- **WHEN** the status is `ACCEPTED`
- **THEN** Cancel shows instead of Close

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 10.6 in `screens/10-purchase-orders.md` shows, and the page header stays

### Requirement: Loading and company change on screens 10.1 to 10.6
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
