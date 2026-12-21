## ADDED Requirements

### Requirement: Platform Admin answers problem reports
The Platform Admin SHALL see every company's reports in a list, open one, write a reply, mark it in progress and mark it solved, and SHALL NOT be shown any stock or order data of the company.

#### Scenario: Reply
- **WHEN** the admin sends a reply on a report
- **THEN** the reply appears in the conversation and the report reloads

#### Scenario: Filter
- **WHEN** the admin picks "Open"
- **THEN** only reports with status open are listed
