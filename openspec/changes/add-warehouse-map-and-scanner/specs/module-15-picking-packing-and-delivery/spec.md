## ADDED Requirements

### Requirement: Screen 15.1 Scan
The page SHALL open a product from a scanned or typed code and keep today’s scans on the device.

#### Scenario: Unknown barcode
- **WHEN** no product has the code
- **THEN** a manager can connect it to a product, staff are told to ask a manager

#### Scenario: No internet
- **WHEN** receiving scans were made offline
- **THEN** they are sent once when the connection is back

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 15.1 in `screens/15-picking-packing-and-delivery.md` shows, and the page header stays

### Requirement: Loading and company change on screens 15.1
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
