# UI corrections

The owner's feedback on the drafted screens. A correction beats the design image. When the review is finished, these move into `AGENTS.md` and `openspec/config.yaml`. Review page: `/demo-ui` (development only).

## Rules

| ID  | Rule                                                                                                                                                                                                    | Said on    | Applies to                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------------------- |
| R1  | No title, icon, label, filter, field or button sits directly on the grey page. Put it on a white panel; grey is only the gap between panels.                                                            | 2026-12-25 | All screens                   |
| R2  | Fields are roomy and easy to hit: at least 48px high with 16px inside, the whole box clickable, at most two in a form row, text never touching an icon or unit.                                         | 2026-12-25 | All fields                    |
| R3  | A form or flow with more than one step uses `MultipageModal`. Use the other shared components listed in `AGENTS.md`.                                                                                    | 2026-12-25 | All screens                   |
| R4  | Modals and drawers: bold left title with an optional muted line, bold field labels, ringed close button, Cancel and the main action side by side at equal width.                                        | 2026-12-25 | All modals and drawers        |
| R5  | Every clickable control shows the pointer cursor. A focused field shows one border, not two.                                                                                                            | 2026-12-25 | All screens                   |
| R6  | A form with little data opens in a modal or a right-side `Drawer`, not a new page, so the user stays where they are. Several steps use `MultipageModal`.                                                | 2026-12-25 | Create and edit forms         |
| R7  | While data loads, the header, card, title and action buttons stay. Only the area waiting for data shows a skeleton, one block per row or group. Reference: `/demo-ui`, "Show the design rules", Skills. | 2026-12-25 | All screens                   |
| R8  | An area that changes height grows and shrinks smoothly (`SmoothResizeWrapper`).                                                                                                                         | 2026-12-25 | All screens                   |
| R9  | Show the real screen: no variation labels, design numbers or decorative boxes and borders around a section.                                                                                             | 2026-12-25 | All screens                   |
| R10 | A button that leads somewhere opens its real modal or `Drawer`, with a skeleton while loading and realistic data inside. The drawer has no border.                                                      | 2026-12-25 | All screens                   |
| R11 | Every button is fully rounded (pill). Cards and fields are not buttons.                                                                                                                                 | 2026-12-25 | All buttons                   |
| R12 | Modals and drawers open, close and change steps with the shared `framer-motion` animations from `reusable-components/motion/`. Nothing appears or vanishes instantly.               | 2026-12-25 | All overlays                  |
| R13 | Page content is at most 1400px wide.                                                                                                                                                                    | 2026-12-25 | All pages, dashboard included |

## Waiting for the owner's answer

- List pages use one panel for title, filters and list; detail and form pages have a separate header panel. (Assumed in `/demo-ui`.)
- StockFlow keeps its pink and its corner radius for cards and fields. Buttons are decided: pills (R11).

## Feedback log

Add one row for each comment, then fold repeated ones into a rule above.

| Date       | Screen         | What is wrong                                     | What to do instead                                         | Rule |
| ---------- | -------------- | ------------------------------------------------- | ---------------------------------------------------------- | ---- |
| 2026-12-25 | All `/demo-ui` | Buttons have only slightly rounded corners        | Fully rounded                                              | R11  |
| 2026-12-25 | Modals         | They open without smoothness                      | Use the shared overlay animation                       | R12  |
| 2026-12-25 | All `/demo-ui` | Variation labels and dashed boxes around sections | Show only the real UI, stacked vertically                  | R9   |
| 2026-12-25 | All `/demo-ui` | Buttons did not open anything                     | Each opens its own modal or the reusable drawer, with data | R10  |
