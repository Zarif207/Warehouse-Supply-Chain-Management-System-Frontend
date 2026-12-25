# UI design standards

How StockFlow screens look and behave, in short rules. Try them at `/demo-ui` (development only).
Why each rule exists, and what the owner said, is in `ui-design-feedback.md` under the same ID.

**Only rules marked Approved are binding.** A Proposed rule waits for the owner: do not copy it into
other modules yet. When a status changes in `ui-design-feedback.md`, change it here in the same edit.

## Foundations

| ID  | Topic         | Rule                                                                                                                                                    | Status   |
| --- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| F1  | Type scale    | Page 30 bold, section and overlay title 24 bold, group 20 bold, small group 18, reading text 16, table text 15, headings and help 14. Nothing under 13. | Proposed |
| F2  | Text colours  | Two text colours: ink for what people read, muted for what supports it. `muted-soft` only for controls that are switched off.                           | Proposed |
| F3  | Accent colour | A slightly deeper pink, `#E31C4C`, wherever white text sits on it. The logo keeps `#FF385C`.                                                            | Proposed |
| F4  | Surfaces      | Grey page, white panel, one grey inset at most. Sections inside a panel are split by a line or by space.                                                | Proposed |
| F5  | Corners       | Full for buttons, fields and chips. 16 for modals, 12 for panels and menus, 8 for rows inside them.                                                     | Proposed |
| F6  | Spacing       | Five steps: 4, 8, 12, 24, 32, each with one job.                                                                                                        | Proposed |
| F7  | Shadow        | A shadow only on menus, popovers, toasts and modals.                                                                                                    | Proposed |
| F8  | Icons         | 16 in text, 20 in controls, 24 in empty states, line 1.75.                                                                                              | Proposed |
| F9  | Dark theme    | The same tokens with dark values, shown in the lab only.                                                                                                | Proposed |

## Hierarchy

| ID  | Topic                   | Rule                                                                                                                      | Status   |
| --- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------- |
| H1  | Button roles            | One pink main action in a view, grey for other choices, text only for quiet ones, red only for what cannot be undone.     | Proposed |
| H2  | Selected state          | Grey fill, dark border, heavier text and a tick.                                                                          | Proposed |
| H3  | Saving and switched off | Grey with readable text, and the page says what is missing. While saving, the button keeps its width and shows a spinner. | Proposed |
| H4  | Status                  | A soft coloured pill with an icon and a word for every status: grey, blue, green, amber or red.                           | Proposed |
| H5  | Important numbers       | 30px number, small muted name, a note only when needed, colour only for a problem.                                        | Proposed |
| H6  | Details on request      | The main facts first, the rest behind a link that names it.                                                               | Proposed |

## Navigation

| ID  | Topic             | Rule                                                                                             | Status   |
| --- | ----------------- | ------------------------------------------------------------------------------------------------ | -------- |
| N1  | Sidebar           | A soft pink bar and bold pink text for the page you are on. Counts only for waiting work.        | Proposed |
| N2  | Page header       | A white card with an icon tile, bold title, status and main facts, and the actions on the right. | Proposed |
| N3  | Tabs and switches | Underlined tabs for parts of a record. A grey switch for another view of the same data.          | Proposed |

## Data

| ID  | Topic                | Rule                                                                                                                 | Status   |
| --- | -------------------- | -------------------------------------------------------------------------------------------------------------------- | -------- |
| D1  | Table                | Order number bold, supplier with its warehouse below, numbers right-aligned in even digits, currency in the heading. | Proposed |
| D2  | Search, filter, sort | Search, one Status button with a count, and sorting in the column headings. A Clear button when a filter is on.      | Proposed |
| D3  | Row and bulk actions | A quiet menu in each row. Ticked rows swap the search row for their actions, in the same height.                     | Proposed |
| D4  | List                 | Full-width rows split by lines. The whole row is the target.                                                         | Proposed |
| D5  | Number strip         | Number cards with a coloured icon tile, four at most, inside one panel.                                              | Proposed |
| D6  | Pages                | Numbered pages for tables people work through. Endless scrolling stays for activity and alerts.                      | Proposed |
| D7  | Long text            | Wrap in titles, cut with dots in a table row and show the full name on hover. Never cut numbers or statuses.         | Proposed |
| D8  | Record details       | Name on the left, value in a soft grey tag on the right.                                                             | Proposed |

## Forms

| ID  | Topic                      | Rule                                                                                                                                              | Status   |
| --- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| E1  | Field size and shape       | 48px and fully round, the same as a button. A text area keeps soft corners.                                                                       | Proposed |
| E2  | Labels, help and errors    | Dark label, help under it, field, then the error with an icon. The few optional fields say “(optional)”.                                          | Proposed |
| E3  | Field border               | `#8C8C90`, above the 3 to 1 that AA asks for.                                                                                                     | Proposed |
| E4  | Choosing from a list       | `Select` under ten options, a searchable one from ten, and chips under the field when several can be chosen.                                      | Proposed |
| E5  | Ticks, options, switches   | Plain rows. A box only when an option needs a description. A switch only when it works at once.                                                   | Proposed |
| E6  | Dates                      | Two linked date fields with common periods as chips.                                                                                              | Proposed |
| E7  | Read-only and switched off | Read-only is plain text. A field that is switched off says what switches it on.                                                                   | Proposed |
| E8  | Checking a form            | Checked on the first save. A summary counts the errors, and the focus goes to the first one. After that each error leaves as soon as it is fixed. | Proposed |

## Overlays

| ID  | Topic                  | Rule                                                                                                                                                            | Status   |
| --- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| O1  | Modal                  | Back button with a word, 24px bold title, 32px ringed close button, lines above and below the part that scrolls, Cancel and the main action side by side.       | Proposed |
| O2  | Drawer                 | One drawer with the header, footer and steps of the modal. What a person can do is grouped and has filled ticks.                                                | Proposed |
| O3  | Overlay movement       | The housekeeping-front movement: fade and grow in, steps slide, drawers slide from the right, and closing is shown too.                                         | Proposed |
| O4  | Asking first           | The title names the thing, the text says what is lost, each button says what it does, and the safe one comes first.                                             | Proposed |
| O5  | Menu, popover, tooltip | Menu for actions, popover for a little content, tooltip to name an icon.                                                                                        | Proposed |
| O6  | Result page            | The housekeeping-front picture, played once, 30px title, and a sentence that says what happened and what is next. The error page leads back to the step to fix. | Proposed |

## Feedback

| ID  | Topic            | Rule                                                                                      | Status   |
| --- | ---------------- | ----------------------------------------------------------------------------------------- | -------- |
| B1  | Loading          | Titles and buttons stay. Rows are replaced by shapes of the same height.                  | Proposed |
| B2  | Nothing to show  | “Nothing yet” offers the first step, “nothing matches” offers to clear the search.        | Proposed |
| B3  | Something failed | Only the failed part shows it, with the cause and Try again.                              | Proposed |
| B4  | Toast            | No cross. Tick in a pink circle. It waits while the pointer is on it, and can carry Undo. | Proposed |
| B5  | Notice           | Icon, title, one line, and the action that solves it, next to what it is about.           | Proposed |

## Interaction

| ID  | Topic              | Rule                                                                                                                   | Status   |
| --- | ------------------ | ---------------------------------------------------------------------------------------------------------------------- | -------- |
| I1  | States             | Every control has pointed-at, pressed, focused, chosen and switched-off looks.                                         | Proposed |
| I2  | Keyboard and focus | The new title takes the focus and is read out. Escape goes one step back. Closing returns to the button you came from. | Proposed |
| I3  | Movement           | 150 ms for colour, 250 for steps, 300 for drawers. Only fades with “reduce motion”.                                    | Proposed |
| I4  | Screen widths      | Tables become lists, actions go under the title, modal buttons stack with the main one on top.                         | Proposed |
| I5  | Target size        | 48 for main controls, 40 in rows, 32 at least for small extras. AA asks for 24.                                        | Proposed |

## Do not repeat

The owner rejected these.

- X1 Square buttons and fields. Replaced by F5, E1.
- X2 Content on the grey page. Replaced by F4.
- X3 Variation labels and dashed boxes in example screens. Example pages show real screens and nothing else.
- X4 Buttons that open nothing. Replaced by O1, O2.
- X5 Overlays that appear at once. Replaced by O3.
- X6 Bare green ticks. Replaced by O2.
- X7 Small success modal. Replaced by O6.
- X8 Toast with a cross and a black tick. Replaced by B4.
- X9 Fields taller than buttons. Replaced by E1.
- X10 Plain screens with only a title and grey text.
- X11 The demo split over many pages.

## Before a screen is done

Check these in the browser, not only in the code:

- 320, 375, 768 and 1440 pixels wide: nothing is cut and the page does not scroll sideways.
- Every modal and drawer with mouse and keyboard: opens, takes the focus, closes with Escape and
  returns the focus to its button.
- Text contrast of at least 4.5 to 1, field borders 3 to 1, and no meaning by colour alone.
- Loading, empty, error, long text and switched-off states.
- With "reduce motion" on, nothing slides.
- No errors in the browser console.
