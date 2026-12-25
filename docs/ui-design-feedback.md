# UI design feedback

Notes on every UI choice and what the owner said about it. The owner tries the real buttons, inputs,
modals and drawers at `/demo-ui` (development only) and says what is right and what is wrong. These
notes then feed the OpenSpec planning. The rules in short form are in `ui-design-standards.md`.

- **Status** stays in this file and never shows in the demo. It is Proposed (waiting for the owner), Approved or Rejected. Only the owner's clear yes makes a decision Approved.
- A comment that asked for a change is not a yes to the result. The decision stays Proposed until the
  owner has seen it.
- Never delete a rejected approach. Move it to “Rejected”, so nobody proposes it again.
- After an approval: move its token values from `src/modules/demo-ui/lab/lab-theme.css` to
  `src/app/globals.css`, and its component from `src/modules/demo-ui/kit/` to `src/components/`.

## Open questions for the owner

1. F3: may the button pink be slightly deeper than the brand pink, so its text can be read?
2. D6: numbered pages for tables, or endless scrolling everywhere as the current rule says?
3. F9: should StockFlow get a dark theme in the first version, or is it enough that it is possible?
4. O1: move the 32 existing `Dialog` forms to the new modal now, or module by module?
5. Is “New company” a modal, as shown, or a drawer?

## Foundations

### F1 · Type scale

- Problem: Section titles were 22px medium, thinner than the 21px bold modal title, so the hierarchy ran backwards. Three title sizes sat within 2px of each other. Badges were 11px.
- Previous: `display-lg` 22/500, `display-md` 21/700, `display-sm` 20/600, table text 14, badge 11.
- Improved: Page 30 bold, section and overlay title 24 bold, group 20 bold, small group 18, reading text 16, table text 15, headings and help 14. Nothing under 13.
- Reason: Size and weight fall together, so the eye knows what comes first.
- Feedback: 2026-12-25: “This title is not that bold enough. The description itself also looks very small.” “Who is it? should be a little bigger.”
- Status: Proposed

### F2 · Text colours

- Problem: `muted-soft` (3.1 to 1) was used for real text, such as the sidebar group names.
- Previous: Three greys chosen by eye.
- Improved: Two text colours: ink for what people read, muted for what supports it. `muted-soft` only for controls that are switched off.
- Reason: Muted text stays quiet and still passes AA (5.4 to 1).
- Feedback: 2026-12-25: “Giving a little opacity of something, but making sure other things are being highlighted.”
- Status: Proposed

### F3 · Accent colour

- Problem: White text on the brand pink is 3.5 to 1. AA asks for 4.5.
- Previous: `#FF385C` for buttons with white text.
- Improved: A slightly deeper pink, `#E31C4C`, wherever white text sits on it. The logo keeps `#FF385C`.
- Reason: It still reads as the same pink, and the main button can be read in bright light.
- Feedback: None yet.
- Status: Proposed

### F4 · Surfaces

- Problem: Content sat on the grey page, or in cards inside cards.
- Previous: Grey tiles in white panels, bordered boxes for every number.
- Improved: Grey page, white panel, one grey inset at most. Sections inside a panel are split by a line or by space.
- Reason: Fewer edges, so the content is what you see.
- Feedback: 2026-12-25: “No content directly on the grey background. It needs a white panel.”
- Status: Proposed

### F5 · Corners

- Problem: Every shape had its own radius, and big rounded cards competed with round buttons.
- Previous: Buttons 8, cards 14, modals 32.
- Improved: Full for buttons, fields and chips. 16 for modals, 12 for panels and menus, 8 for rows inside them.
- Reason: Round means “press or type here”.
- Feedback: 2026-12-25: “Every single button should be rounded.” “Every single input will be rounded.”
- Status: Proposed

### F6 · Spacing

- Problem: Equal gaps everywhere, so groups could not be told apart.
- Previous: Gaps chosen for each screen.
- Improved: Five steps: 4, 8, 12, 24, 32, each with one job.
- Reason: The gap says what belongs together.
- Feedback: 2026-12-25: forms looked “very compacted”.
- Status: Proposed

### F7 · Shadow

- Problem: Shadows on things that do not float, such as the close button.
- Previous: `shadow-float` on cards and buttons.
- Improved: A shadow only on menus, popovers, toasts and modals.
- Reason: Depth then means “this is on top”.
- Feedback: None yet.
- Status: Proposed

### F8 · Icons

- Problem: Sizes from 14 to 24 and a heavy line next to a light typeface.
- Previous: The icon library's default line, any size.
- Improved: 16 in text, 20 in controls, 24 in empty states, line 1.75.
- Reason: Icons support the words and stop shouting.
- Feedback: None yet.
- Status: Proposed

### F9 · Dark theme

- Problem: There was none.
- Previous: Light only.
- Improved: The same tokens with dark values, shown in the lab only.
- Reason: If it is wanted later, no component has to change.
- Feedback: None yet.
- Status: Proposed

## Hierarchy

### H1 · Button roles

- Problem: Several pink buttons in one view, and “Remove” in the same pink as “Save”.
- Previous: Pink, black outline, underlined text.
- Improved: One pink main action in a view, grey for other choices, text only for quiet ones, red only for what cannot be undone.
- Reason: People find the next step without reading every button.
- Feedback: None yet.
- Status: Proposed

### H2 · Selected state

- Problem: The chosen filter was as pink as the main button beside it.
- Previous: Pink filled chip.
- Improved: Grey fill, dark border, heavier text and a tick.
- Reason: A filter no longer looks like an action, and it works without colour.
- Feedback: None yet.
- Status: Proposed

### H3 · Saving and switched off

- Problem: A disabled main button was white text on pale pink (1.4 to 1).
- Previous: Pale pink, white text.
- Improved: Grey with readable text, and the page says what is missing. While saving, the button keeps its width and shows a spinner.
- Reason: You can still read what you cannot press yet.
- Feedback: None yet.
- Status: Proposed

### H4 · Status

- Problem: Every status was a badge, so none stood out.
- Previous: Grey pill for each status, red for expired.
- Improved: A soft coloured pill with an icon and a word for every status: grey, blue, green, amber or red.
- Reason: Changed after X10: the owner wants more colour.
- Feedback: None yet.
- Status: Proposed

### H5 · Important numbers

- Problem: Labels and numbers had nearly the same weight.
- Previous: 21px number in a bordered card.
- Improved: 30px number, small muted name, a note only when needed, colour only for a problem.
- Reason: The number is why people look.
- Feedback: None yet.
- Status: Proposed

### H6 · Details on request

- Problem: Everything about a record was on screen at once.
- Previous: One long page.
- Improved: The main facts first, the rest behind a link that names it.
- Reason: Most visits need three facts.
- Feedback: None yet.
- Status: Proposed

## Navigation

### N1 · Sidebar

- Problem: A black filled row was the strongest thing on every page.
- Previous: Ink pill with white text, group names too pale.
- Improved: A soft pink bar and bold pink text for the page you are on. Counts only for waiting work.
- Reason: It says where you are and leaves attention to the page.
- Feedback: None yet.
- Status: Proposed

### N2 · Page header

- Problem: The title was 22px medium, with a description on every page.
- Previous: `PageHeader` with a title, a line and buttons.
- Improved: A white card with an icon tile, bold title, status and main facts, and the actions on the right.
- Reason: The top of the page answers “what is this, and how is it going?”
- Feedback: None yet.
- Status: Proposed

### N3 · Tabs and switches

- Problem: No shared tabs, so each page would make its own.
- Previous: None.
- Improved: Underlined tabs for parts of a record. A grey switch for another view of the same data.
- Reason: Two shapes for two different jobs.
- Feedback: None yet.
- Status: Proposed

## Data

### D1 · Table

- Problem: Numbers were left-aligned and rows looked alike.
- Previous: Left-aligned text, 14px, a badge in every row.
- Improved: Order number bold, supplier with its warehouse below, numbers right-aligned in even digits, currency in the heading.
- Reason: You read across by line and compare down by column.
- Feedback: None yet.
- Status: Proposed

### D2 · Search, filter, sort

- Problem: Filters were a row of buttons that grew with every status.
- Previous: One button per filter.
- Improved: Search, one Status button with a count, and sorting in the column headings. A Clear button when a filter is on.
- Reason: It takes the same space for three filters or thirteen.
- Feedback: None yet.
- Status: Proposed

### D3 · Row and bulk actions

- Problem: Three grey circles in every row pulled the eye to the edge.
- Previous: Filled icon buttons.
- Improved: A quiet menu in each row. Ticked rows swap the search row for their actions, in the same height.
- Reason: Actions appear when they can be used, and the table does not move.
- Feedback: None yet.
- Status: Proposed

### D4 · List

- Problem: Cards were used for things that are simply a list.
- Previous: A grid of bordered cards.
- Improved: Full-width rows split by lines. The whole row is the target.
- Reason: More fits, and it is easy to scan and to tap.
- Feedback: None yet.
- Status: Proposed

### D5 · Number strip

- Problem: Four boxes with icons in coloured squares.
- Previous: `StatCard` in a grid.
- Improved: Number cards with a coloured icon tile, four at most, inside one panel.
- Reason: It reads as one sentence about today.
- Feedback: None yet.
- Status: Proposed

### D6 · Pages

- Problem: The project rule asks for endless scrolling in every list.
- Previous: Load more while scrolling.
- Improved: Numbered pages for tables people work through. Endless scrolling stays for activity and alerts.
- Reason: People can say “it was on page 3” and come back to it. This changes `.ai/rules/jsx.md`, so it needs a clear yes or no.
- Feedback: None yet.
- Status: Proposed

### D7 · Long text

- Problem: Long company names pushed columns out of the screen.
- Previous: No rule.
- Improved: Wrap in titles, cut with dots in a table row and show the full name on hover. Never cut numbers or statuses.
- Reason: Real names are long.
- Feedback: None yet.
- Status: Proposed

### D8 · Record details

- Problem: The same name twice, then a grey box of facts.
- Previous: Grey box, 14px text.
- Improved: Name on the left, value in a soft grey tag on the right.
- Reason: The value stands out, and it works at any width.
- Feedback: None yet.
- Status: Proposed

## Forms

### E1 · Field size and shape

- Problem: Fields were 56px and square next to 48px round buttons.
- Previous: Height 56, radius 8.
- Improved: 48px and fully round, the same as a button. A text area keeps soft corners.
- Reason: They line up in one row.
- Feedback: 2026-12-25: “Exactly the same vertical heights, and they should be rounded.”
- Status: Proposed

### E2 · Labels, help and errors

- Problem: Labels were small and grey, and nothing said which fields may stay empty.
- Previous: Grey 14px label, red star.
- Improved: Dark label, help under it, field, then the error with an icon. The few optional fields say “(optional)”.
- Reason: Help is read before typing and is not hidden by an error.
- Feedback: None yet.
- Status: Proposed

### E3 · Field border

- Problem: The border was 1.4 to 1, close to invisible.
- Previous: `#DDDDDD`.
- Improved: `#8C8C90`, above the 3 to 1 that AA asks for.
- Reason: You can see where to click.
- Feedback: 2026-12-25: earlier feedback asked that the whole field is easy to find and to click.
- Status: Proposed

### E4 · Choosing from a list

- Problem: A long list had no search, and several choices could not be made at all.
- Previous: `Select` for everything.
- Improved: `Select` under ten options, a searchable one from ten, and chips under the field when several can be chosen.
- Reason: The field fits the length of the list.
- Feedback: None yet.
- Status: Proposed

### E5 · Ticks, options, switches

- Problem: Every option sat in its own box.
- Previous: Bordered card for each tick box.
- Improved: Plain rows. A box only when an option needs a description. A switch only when it works at once.
- Reason: The shape tells you if there is still something to save.
- Feedback: None yet.
- Status: Proposed

### E6 · Dates

- Problem: A period had no shared field.
- Previous: One date field.
- Improved: Two linked date fields with common periods as chips.
- Reason: It works with a keyboard and on a phone, where a double calendar does not fit.
- Feedback: None yet.
- Status: Proposed

### E7 · Read-only and switched off

- Problem: Both were the same grey field.
- Previous: Disabled input.
- Improved: Read-only is plain text. A field that is switched off says what switches it on.
- Reason: Nobody clicks a value that can never change.
- Feedback: None yet.
- Status: Proposed

### E8 · Checking a form

- Problem: Errors could be missed below the fold.
- Previous: A message under each field.
- Improved: Checked on the first save. A summary counts the errors, and the focus goes to the first one. After that each error leaves as soon as it is fixed.
- Reason: No red while people are still typing.
- Feedback: None yet.
- Status: Proposed

## Overlays

### O1 · Modal

- Problem: A small title, a close button that stood out, tight content.
- Previous: 21px title, 36px close button, corner 32.
- Improved: Back button with a word, 24px bold title, 32px ringed close button, lines above and below the part that scrolls, Cancel and the main action side by side.
- Reason: It follows the “Create Request” frame of housekeeping-front.
- Feedback: 2026-12-25: “Follow the title exactly like this with the proper boldness.” “The close button is a little bit smaller.”
- Status: Proposed

### O2 · Drawer

- Problem: Its header differed from the modal, and there were two drawer components.
- Previous: 20px title, grey close button, name repeated.
- Improved: One drawer with the header, footer and steps of the modal. What a person can do is grouped and has filled ticks.
- Reason: One thing to learn, for people and for us.
- Feedback: 2026-12-25: “The tick mark with the thick background, circled.” “This UI looks really basic.”
- Status: Proposed

### O3 · Overlay movement

- Problem: Overlays appeared at once.
- Previous: CSS only, no closing movement.
- Improved: The housekeeping-front movement: fade and grow in, steps slide, drawers slide from the right, and closing is shown too.
- Reason: You see where it came from.
- Feedback: 2026-12-25: “Make sure it's exactly the animations there.”
- Status: Proposed

### O4 · Asking first

- Problem: “Are you sure?” with two pink buttons.
- Previous: Generic question.
- Improved: The title names the thing, the text says what is lost, each button says what it does, and the safe one comes first.
- Reason: It can be answered without remembering what you pressed.
- Feedback: None yet.
- Status: Proposed

### O5 · Menu, popover, tooltip

- Problem: Icons without words had no name on screen.
- Previous: Menu only.
- Improved: Menu for actions, popover for a little content, tooltip to name an icon.
- Reason: Three shapes for three jobs.
- Feedback: None yet.
- Status: Proposed

### O6 · Result page

- Problem: The success page was cramped and said “Your changes are saved” for everything.
- Previous: Small icon, 20px title.
- Improved: The housekeeping-front picture, played once, 30px title, and a sentence that says what happened and what is next. The error page leads back to the step to fix.
- Reason: It closes a longer task properly.
- Feedback: 2026-12-25: “The success modal looks really ugly, very compacted. It should have a proper messaging.”
- Status: Proposed

## Feedback

### B1 · Loading

- Problem: Skeletons were not the height of the rows, so the page jumped.
- Previous: Separate grey blocks for each line.
- Improved: Titles and buttons stay. Rows are replaced by shapes of the same height.
- Reason: It feels faster, and nothing moves under the finger.
- Feedback: None yet.
- Status: Proposed

### B2 · Nothing to show

- Problem: “No results” for an empty shop and for a wrong search.
- Previous: One text.
- Improved: “Nothing yet” offers the first step, “nothing matches” offers to clear the search.
- Reason: The way out is different.
- Feedback: None yet.
- Status: Proposed

### B3 · Something failed

- Problem: One failure could replace the whole page.
- Previous: A general message.
- Improved: Only the failed part shows it, with the cause and Try again.
- Reason: The rest stays usable.
- Feedback: None yet.
- Status: Proposed

### B4 · Toast

- Problem: A cross on the left and a black tick.
- Previous: Close button, black icon.
- Improved: No cross. Tick in a pink circle. It waits while the pointer is on it, and can carry Undo.
- Reason: It is a short confirmation, not something to manage.
- Feedback: 2026-12-25: “Remove this cross button. Keep its background primary instead of black.”
- Status: Proposed

### B5 · Notice

- Problem: No shared way to show a lasting warning.
- Previous: Coloured text.
- Improved: Icon, title, one line, and the action that solves it, next to what it is about.
- Reason: A toast leaves, a trial end does not.
- Feedback: None yet.
- Status: Proposed

## Interaction

### I1 · States

- Problem: Buttons did not change when pointed at.
- Previous: Only a pressed colour.
- Improved: Every control has pointed-at, pressed, focused, chosen and switched-off looks.
- Reason: The screen answers before the server does.
- Feedback: None yet.
- Status: Proposed

### I2 · Keyboard and focus

- Problem: After a step change the focus was lost.
- Previous: Focus on the empty modal.
- Improved: The new title takes the focus and is read out. Escape goes one step back. Closing returns to the button you came from.
- Reason: The whole app works without a mouse.
- Feedback: None yet.
- Status: Proposed

### I3 · Movement

- Problem: No shared timing.
- Previous: Different for each component.
- Improved: 150 ms for colour, 250 for steps, 300 for drawers. Only fades with “reduce motion”.
- Reason: Movement explains and never delays.
- Feedback: None yet.
- Status: Proposed

### I4 · Screen widths

- Problem: Wide tables scrolled sideways on a phone.
- Previous: The desktop table, squeezed.
- Improved: Tables become lists, actions go under the title, modal buttons stack with the main one on top.
- Reason: Warehouse staff work on phones.
- Feedback: None yet.
- Status: Proposed

### I5 · Target size

- Problem: Some icon buttons were tiny.
- Previous: From 20px.
- Improved: 48 for main controls, 40 in rows, 32 at least for small extras. AA asks for 24.
- Reason: Gloves and small screens.
- Feedback: None yet.
- Status: Proposed

## Rejected

What the owner has turned down. Do not bring these back.

### X1 · Square buttons and fields

- Previous: Corners of 8px on buttons and fields.
- Improved: Replaced by F5, E1.
- Feedback: “Every single button should be rounded.” (2026-12-25)
- Status: Rejected

### X2 · Content on the grey page

- Previous: Titles, filters and fields placed straight on the page background.
- Improved: Replaced by F4.
- Feedback: “It looks naked.” (2026-12-25)
- Status: Rejected

### X3 · Variation labels and dashed boxes in example screens

- Previous: Design numbers, “Variation B”, decorative frames.
- Improved: Example pages show real screens and nothing else.
- Feedback: “Keep the direct real UI.” (2026-12-25)
- Status: Rejected

### X4 · Buttons that open nothing

- Previous: A picture of a button in a demo.
- Improved: Replaced by O1, O2.
- Feedback: “Each button should actually open.” (2026-12-25)
- Status: Rejected

### X5 · Overlays that appear at once

- Previous: CSS only, no closing movement.
- Improved: Replaced by O3.
- Feedback: “It's not that smoothness.” (2026-12-25)
- Status: Rejected

### X6 · Bare green ticks

- Previous: A thin tick without a background in “What Sadia can do”.
- Improved: Replaced by O2.
- Feedback: “They should be with the thick background, circled.” (2026-12-25)
- Status: Rejected

### X7 · Small success modal

- Previous: 56px icon, 20px title, “Your changes are saved”.
- Improved: Replaced by O6.
- Feedback: “Really ugly, very compacted.” (2026-12-25)
- Status: Rejected

### X8 · Toast with a cross and a black tick

- Previous: The toast library's own look.
- Improved: Replaced by B4.
- Feedback: “I don't like this. Remove this cross button.” (2026-12-25)
- Status: Rejected

### X9 · Fields taller than buttons

- Previous: 56px field next to a 48px button.
- Improved: Replaced by E1.
- Feedback: “Input will not be bigger than the action button.” (2026-12-25)
- Status: Rejected

### X10 · Plain screens with only a title and grey text

- Previous: A bold title, a grey line and thin lines between rows, almost no colour or icons.
- Improved: White header card with an icon, coloured icon tiles, number cards, coloured avatars, status pills and title bars with a line, as in the housekeeping-front designs.
- Feedback: “It looks very simple. Their title and descriptions like very, very simple. I don't want that.” (2026-12-25)
- Status: Rejected

### X11 · The demo split over many pages

- Previous: One route for each category and each screen.
- Improved: One page, every screen below the other.
- Feedback: “There should not be different pages. Keep it into the same page, just vertically, one by one.” (2026-12-25)
- Status: Rejected
