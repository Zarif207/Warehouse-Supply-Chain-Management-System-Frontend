# UI references: what to copy and what to avoid

Read this before planning or building any screen. Source: the owner's feedback on 2026-12-25 and a
study of two pages of the Metro InHouse dev app (staff profile and staff skills). Metro InHouse is a
reference for behaviour and structure only: StockFlow keeps its own colours and corner radius, except buttons, which are pills.
Working examples here (development only): `/demo-ui`.

## Copy

| Area     | What is right                                                                                                                                                                |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Loading  | The page header, back link, card frames, section titles, "View all", "Edit" and "Add" are there from the first moment. Only the area waiting for data shows a skeleton.      |
| Loading  | Each section owns its query and its skeleton. There is no page-wide skeleton, and one slow section does not hold back another.                                               |
| Loading  | A skeleton has the shape of the content, one block per row or card. Do not wrap every label and number separately.                                                           |
| Loading  | Links and text that need no data (such as a static info list) never show a skeleton.                                                                                         |
| Modal    | Bold title, muted description, bold section headings, roomy fields, ringed close button inside the top right corner, Cancel and the main action side by side at equal width. |
| Modal    | Several steps, and success or error results, use `MultipageModal`. A short form may use a right-side `Drawer` so the user stays on the page.                                 |
| Motion   | An area that changes height grows and shrinks smoothly (`SmoothResizeWrapper`).                                                                                              |
| Controls | Every clickable thing shows the pointer cursor. A focused field shows one border.                                                                                            |

## Do not copy

| Seen on                  | Problem                                                                                                    | Do this instead                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Staff profile            | Nine reads go through Next.js Server Actions, which run one after another, so sections fill in one by one. | Read from the browser with a query per section, so requests run in parallel. Keep Server Actions for writes. |
| Staff profile and skills | A count shows "0" while loading ("Ongoing Tasks 0", "Skills & Expertise (0)").                             | Show no count until it is known.                                                                             |
| Staff profile            | The task skeleton is shorter than the real cards, so the sections below jump down.                         | Give the skeleton the same height as the content.                                                            |
| StockFlow drafts         | Cramped modal with a light title, two borders on a focused field, arrow cursor on buttons.                 | See the Modal and Controls rows above.                                                                       |
| Any                      | A page-wide skeleton, or a hand-built multi-step dialog.                                                   | Section skeletons, and `MultipageModal`.                                                                     |

## Check before calling a screen done

1. Slow the data down and reload: titles and buttons stay, only data areas shimmer.
2. Watch the network: reads start together, not each after the last one.
3. Compare the skeleton and loaded heights: nothing jumps.
4. Open and close every modal and drawer with the mouse and the keyboard.
