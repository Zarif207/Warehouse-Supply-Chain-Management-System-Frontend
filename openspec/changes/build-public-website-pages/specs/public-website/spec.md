## ADDED Requirements

### Requirement: Website pages match the design
The frontend SHALL serve `/`, `/features`, `/pricing` and `/contact` with the sections, order and copy of the matching canvas artboard, and SHALL NOT drop a part without the user's approval.

#### Scenario: Visitor opens a website page
- **WHEN** a signed-out visitor opens any of the four URLs
- **THEN** every artboard section is shown under the shared header and footer, on desktop and on a phone without horizontal scroll

#### Scenario: Reduced motion or no WebGL
- **WHEN** the visitor asks for reduced motion or the browser has no WebGL
- **THEN** animations stop and each 3D area shows a still fallback

### Requirement: Mega menu
The header SHALL open the Features, Solutions and Resources menus by click and keyboard and close them with Escape or an outside click.

#### Scenario: Keyboard use
- **WHEN** a visitor opens a menu with Enter and presses Escape
- **THEN** the menu closes and focus returns to its button

### Requirement: Public plans states
The pricing blocks SHALL keep their loading and error states for the public plans read.

#### Scenario: Plans request fails
- **WHEN** the plans request fails
- **THEN** the block shows an error with retry and the rest of the page stays visible

### Requirement: Demo request form
The contact form SHALL validate name, work email and company with a schema and keep the input on error.

#### Scenario: Valid request
- **WHEN** the visitor submits a valid form
- **THEN** a success state shows the chosen time and does not claim that an email was sent
