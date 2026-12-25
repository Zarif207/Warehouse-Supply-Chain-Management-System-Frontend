## ADDED Requirements

### Requirement: Screen 2.1 Sign up
The sign-up page SHALL ask only for name, email and password, tick the password rules while typing, and place the log-in link below the button.

#### Scenario: Create an account
- **WHEN** a person sends valid details
- **THEN** the app shows 2.2 with the typed address

#### Scenario: Weak password
- **WHEN** the password has 9 characters
- **THEN** the first rule is not ticked and the button explains what is missing

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 2.1 in `screens/02-sign-up-and-log-in.md` shows, and the page header stays

### Requirement: Screen 2.2 Verify email
The page SHALL show the address the link was sent to, let the person change it, and allow a new link only after a countdown.

#### Scenario: Wrong address
- **WHEN** the person presses Change
- **THEN** 2.1 opens with the values still filled in, except the password

#### Scenario: Old link
- **WHEN** the person opens a used link
- **THEN** the card says that it no longer works and offers a new one

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 2.2 in `screens/02-sign-up-and-log-in.md` shows, and the page header stays

### Requirement: Screen 2.3 Log in
The log-in page SHALL send each person to the start page of their role and SHALL not say whether the email or the password was wrong.

#### Scenario: Manager signs in
- **WHEN** the details are right
- **THEN** the last used company opens on the start page of the role

#### Scenario: Return to a page
- **WHEN** a signed-out person opened an order link
- **THEN** after signing in that order opens

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 2.3 in `screens/02-sign-up-and-log-in.md` shows, and the page header stays

### Requirement: Screen 2.4 Forgot password
The page SHALL give the same answer for every address, so that nobody can find out who has an account.

#### Scenario: Unknown address
- **WHEN** a person sends an address without an account
- **THEN** the page still says to check the email

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 2.4 in `screens/02-sign-up-and-log-in.md` shows, and the page header stays

### Requirement: Screen 2.5 Reset password
The page SHALL compare both fields on the page, save only when they are equal, and lead to the log-in page after saving.

#### Scenario: Passwords differ
- **WHEN** the second value is different
- **THEN** the message shows under the second field and the button is off

#### Scenario: Used link
- **WHEN** the token was used before
- **THEN** the page explains it and leads to 2.4

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 2.5 in `screens/02-sign-up-and-log-in.md` shows, and the page header stays

### Requirement: Screen 2.6 Choose a workspace
Switching the company SHALL happen in a menu, and all data of the previous company SHALL be gone before the new one shows.

#### Scenario: Switch the company
- **WHEN** a person chooses another company
- **THEN** the app opens the start page of the role with an empty cache

#### Scenario: Paused company
- **WHEN** a company is suspended
- **THEN** its row is visible but cannot be opened

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 2.6 in `screens/02-sign-up-and-log-in.md` shows, and the page header stays

### Requirement: Screen 2.7 Accept an invitation
The page SHALL show who invites and until when before it asks for anything, and SHALL lead `SUPPLIER` invitations to 18.1.

#### Scenario: Join with an existing login
- **WHEN** the person signs in with the invited address
- **THEN** the company opens on the start page of the role

#### Scenario: Link ended
- **WHEN** the server answers 410
- **THEN** the page says that the link has ended and who can send a new one

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 2.7 in `screens/02-sign-up-and-log-in.md` shows, and the page header stays

### Requirement: Loading and company change on screens 2.1 to 2.7
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
