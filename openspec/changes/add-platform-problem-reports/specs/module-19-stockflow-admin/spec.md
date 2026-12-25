## ADDED Requirements

### Requirement: Screen 19.6 Problem reports
The page SHALL open with the report that waits longest and let the admin answer it without another page.

#### Scenario: Answer
- **WHEN** the admin sends an answer
- **THEN** the report is `IN_PROGRESS`, the person can read it in 5.3, and the next one moves up

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.6 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Screen 19.7 Problem report detail
The page SHALL show the picture large beside the facts and the talk, and SHALL never open data of the company.

#### Scenario: The person replies
- **WHEN** a `SOLVED` report gets a reply
- **THEN** it is open again and stands first on 19.6

#### Scenario: No screenshot
- **WHEN** the report has no picture
- **THEN** the drawing shows with its note

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 19.7 in `screens/19-stockflow-admin.md` shows, and the page header stays

### Requirement: Loading and company change on screens 19.6 to 19.7
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
