## ADDED Requirements

### Requirement: Warehouse map shows shelf states without relying on colour
The warehouse map SHALL show every shelf with one of four states (empty, in use, expiring soon, blocked or expired) and SHALL print the state as text next to the colour.

#### Scenario: Product search
- **WHEN** a user picks a product in the map search
- **THEN** every shelf that holds the product is marked and the others are dimmed

#### Scenario: Shelf details
- **WHEN** a user clicks a shelf
- **THEN** the panel shows its products, batches and quantities

### Requirement: Scans are never counted twice
The scanner SHALL give every scan its own `clientScanId` and SHALL keep scans for receiving and counting on the phone until the server confirms them.

#### Scenario: Offline scans
- **WHEN** ten scans are made with no internet
- **THEN** the screen shows "10 scans waiting", and after the phone is online they are sent once

#### Scenario: Unknown barcode
- **WHEN** a code matches no product
- **THEN** the screen says the code is unknown and offers search by name
