# UI patterns for the chosen screens

How each part is built, so that screens look like one product made by people and not like generated pages.
A task names the pattern IDs it uses. The chosen drawing decides **what** is on the page and where; a pattern decides **how** that part is made.

- Colours, radius, type and shadow are the tokens in `src/app/globals.css`. Sizes below are targets in px; use the token or Tailwind step that is closest.
- `docs/design/ui-corrections.md` (R1 to R13) beats this file. `docs/design/ui-references.md` holds the rules for loading and skeletons.
- Shared components come from the table in `AGENTS.md`. A pattern never replaces one.
- What gives away a generated page, and is not allowed here: an icon in a tinted square in front of every title, three equal cards that say nothing, gradients, coloured left borders, every text centred, the same radius and shadow on everything, filler sentences under every title, emoji.

## Patterns

### UI-01 Page header panel
- **What:** The top of every page: title, one line of facts, actions.
- **Structure:** One white panel. Left: breadcrumb (caption, muted) only on detail pages, then the title, then one line with real numbers. Right: the main action, at most one secondary beside it.
- **Sizes:** padding 24 top and bottom, 32 at the sides (16 on a phone); gap 24 between the sides; radius lg; hairline border. Title display-lg 700, line body-sm muted, 4 between them.
- **States:** the panel is visible at once; only the number line has a skeleton. On a phone the action goes under the title at full width, or into the bottom bar (UI-26).

### UI-02 Toolbar strip
- **What:** Search, filter chips and sort above a list, inside the same panel as the list.
- **Structure:** chips left, search and one sort control right; 1px hairline below. Chips scroll sideways on a phone, search stays above them.
- **Sizes:** padding 16 by 24; chip 40 high, pill, 16 at the sides, 8 apart; the count is part of the label ("Late 7"); search 48 high, 280 wide, pill, 16px icon with 12 to the text.
- **States:** selected chip ink with white text, others white with hairline; hover surface-soft; focus ring. The filter lives in the URL. While new rows load, chips stay and the rows are skeletons.

### UI-03 Table in a card
- **What:** A list with columns.
- **Structure:** header row, then rows with a hairline between them. First column has two lines (name bold, detail muted). Amounts right-aligned with tabular numbers. The whole row opens the record; an arrow is not needed.
- **Sizes:** header 44 high, caption 600 muted on surface-soft; row at least 64 high, padding 12 by 24; 36 avatar or 40 product drawing, 12 to the text.
- **States:** hover surface-soft; row under the open drawer keeps surface-strong; late dates in error-strong text below the date, not a red row. Below 768 each row becomes a card: name and status on top, two facts under it, amount right.
- **Paging:** "Showing 1 to 20 of 71" left, 40px round previous and next right.

### UI-04 Number card
- **What:** One figure a person acts on.
- **Structure:** label on top, number, one line that says what it is made of. No icon unless the drawing has one. The card is a link when the number leads to a list.
- **Sizes:** padding 20 by 24, 12 between lines, radius lg, hairline, no shadow at rest. Number 28/36 bold tabular, label body-sm muted, detail caption.
- **States:** hover changes the hairline to border-strong and the shadow to shadow-float at 4%; skeleton only for the number and detail.

### UI-05 Status pill
- **What:** The state of a record in one or two words.
- **Structure:** 6px dot and text; the colour is never the only sign.
- **Sizes:** 26 high, 10 at the sides, 6 between dot and text, pill, badge or caption-sm 600.
- **States:** grey = not started or ended, warning-soft = waits for somebody, info-soft = under way, success-soft = done, error on a soft red = failed or late. One map from status to label and tone, shared by all screens.

### UI-06 Buttons
- **What:** Every action. `BaseButton`, always a pill.
- **Sizes:** 40 (inside rows and cards), 48 (default), 56 (the one action of a phone page). 20 to 28 at the sides, icon 18 with 8 to the text. Icon-only: 40 round, with an `aria-label`.
- **States:** primary fill for the main action, white with hairline for the second, text only for the way back. One primary per area. Press scales to 0.98 in 0.1s; loading keeps the width and shows the spinner in place of the icon; disabled says why in a line beside it.

### UI-07 Form field
- **What:** Label, field, hint or error.
- **Structure:** label above, unit inside the field (BDT left, "pieces" right), hint below, the error replaces the hint. "Optional" stands in muted text after the label; required fields have no star.
- **Sizes:** field 56 high (`spacing-field`), 16 at the sides, radius sm to md, body-md text; 8 label to field, 6 field to hint, 20 between fields, 16 between two in one row.
- **States:** focus one ink border, error one error-strong border with the message in the same colour. The field never jumps: the message area grows with `SmoothResizeWrapper`.

### UI-08 Drawer
- **What:** A short form or a record over the page. `Drawer` with `Drawer.Page`, `Drawer.Body`, `Drawer.Footer`.
- **Structure:** header with title (bold, left) and one muted line, ringed round close button right; body scrolls; footer stays. Groups inside are cards with a hairline and 16 padding, not boxes in boxes.
- **Sizes:** max width 576 (`max-w-xl`), 720 only when a list and a form stand together; header 88 high, footer 88 to 96 with a hairline on top; body padding 24 by 32 (20 on a phone); two footer buttons equal in width, 12 apart.
- **States:** no border on the drawer edge, page dimmed behind it. On a phone it covers the whole width; the footer stays above the keyboard.

### UI-09 Pick from a list with a quantity
- **What:** Choosing products, shops or pieces inside a drawer or panel.
- **Structure:** heading with "3 chosen" and a round search button; rows with checkbox, 40 drawing, name with detail, and on the right a quantity box that appears only when the row is chosen.
- **Sizes:** row 56, 72 when chosen; checkbox 20 with radius xs; quantity box 160 by 48 with round minus and plus of 36.
- **States:** chosen row surface-soft with an ink border; the row grows smoothly; typing a number selects the row.

### UI-10 Short question
- **What:** One decision over the page: approve, block, suspend, close.
- **Structure:** title as a question, one summary box with the facts that matter, a reason field when the PRD asks for one, two buttons that name the result ("Block the batch", never "OK").
- **Sizes:** max width 560 (720 with a comparison), radius xl, padding 32 (20 on a phone), 24 between parts; summary box surface-soft, radius md, 16 padding.
- **States:** a dangerous result uses error-strong for the button and says what cannot be undone. The button is off until the reason is filled in. Esc and the backdrop close it, except while saving.

### UI-11 Steps and result page
- **What:** A flow with more than one step. `MultipageModal` with `successErrorModalPages()`.
- **Structure:** Back pill left of the title, "Step 2 of 3" as text, content, footer. The last page is the result: mark, one sentence, one button that goes on.
- **Sizes:** as UI-10; the height follows the page through `SmoothResizeWrapper`.
- **States:** going back keeps what was typed. A failed save shows the error page with "Try again" and keeps the values.

### UI-12 Toast
- **What:** A short confirmation after an action that closed its window (sonner).
- **Sizes:** 420 wide at most, padding 12 by 16, radius md, icon 20.
- **States:** success-soft or a white panel with an error icon; says what happened with the number ("PO-1071 sent for approval"); 4 seconds; an error stays until closed. Never for errors of a field.

### UI-13 Menu
- **What:** Company menu, warehouse select, sort.
- **Structure:** optional search on top when there are more than seven rows, rows, hairline, then actions such as "Log out".
- **Sizes:** 240 to 320 wide, radius md, 8 padding; row 44 high, radius sm, 12 at the sides; two-line rows 56 with a 36 avatar.
- **States:** the current row has a check mark and surface-strong; arrow keys work; opens from its button with fade and 4px movement in 0.15s.

### UI-14 List beside detail
- **What:** Choose on the left, read on the right.
- **Structure:** two panels with a 24 gap; the list is 360 to 440 wide and scrolls by itself; the detail takes the rest. The choice is in the URL, so Back and links work.
- **Sizes:** list row 64 to 72, 16 at the sides.
- **States:** chosen row surface-strong; the detail shows its own skeleton, the list stays. Below 1024 only the list shows; a row opens the detail as its own view with a back button.

### UI-15 Facts
- **What:** Label and value pairs, and a note.
- **Structure:** label left muted, value right bold, hairline between rows; at most eight rows, otherwise two groups with a heading.
- **Sizes:** row 48, body-sm; note box surface-soft, radius sm, 16 padding.
- **States:** a missing value shows "Not given", never a dash alone. Phone numbers and emails are links.

### UI-16 Switch between views
- **What:** Two to four views of the same thing.
- **Structure:** a grey pill with one white pill inside, which slides.
- **Sizes:** 44 high, 4 padding; option 36 high, 16 at the sides, 600 text when chosen.
- **States:** the white part moves in 0.2s; the choice is in the URL. Real tabs use an ink underline of 2px.

### UI-17 Choice cards and toggles
- **What:** One of a few options that need a line of explanation, or on and off.
- **Structure:** card with title, one line and a radio on the right; toggles sit right of their text in one row.
- **Sizes:** card padding 16 to 20, radius md, 12 apart; radio 20; toggle 44 by 24.
- **States:** chosen: 2px ink border and a filled radio, no size change. The whole card is clickable; arrow keys move the choice.

### UI-18 Person or company
- **What:** Who this is about.
- **Structure:** round avatar with one or two letters for a person or shop, rounded square for a company; name bold, role or place muted.
- **Sizes:** 36 in lists, 48 in panels, 64 on a profile; 12 to the text.
- **States:** the soft colour comes from the name, so it is the same everywhere. No photos.

### UI-19 Time line
- **What:** What happened, or where something stands.
- **Structure:** vertical: 40 round mark with an icon, 2px line, text, amount and date right. Horizontal: dots joined by a line; done = ink, current = a mark with an icon, open = hollow.
- **Sizes:** 20 between events; dots 10, current mark 28.
- **States:** the current step has a text label too. On a phone a horizontal line becomes "Step 3 of 7, Picking" with a bar.

### UI-20 Chart
- **What:** Bars, lines and shares.
- **Structure:** title that says the finding or the measure, the total beside it, chart, one line of legend under the title. At most two series. Grid lines hairline-soft, horizontal only; no axis line; the exact number on hover and focus.
- **Sizes:** 240 to 280 high, 180 on a phone; bars radius 4 on top, at most 32 wide; labels caption-sm muted.
- **States:** primary for the series the page is about, ink or surface-strong for the other. `ResponsiveContainer` gets `initialDimension`. Empty periods show the axis with "Nothing sold in these days". A table with the same numbers is there for screen readers.

### UI-21 Empty, loading, error, not allowed
- **What:** The four moments of screen 1.4, option 1.
- **Structure:** centred inside the panel that would hold the data: a drawing or a 48 icon, one sentence, one line, one button. Header and toolbar stay.
- **Sizes:** at least 320 high, text at most 420 wide.
- **States:** empty (`NoResultFoundWrapper`) says what belongs here and gives the first action; with a filter on, it offers "Clear filters". Loading (`CustomSuspense`) uses blocks in the shape of the real rows. Error (`ErrorState`) says that the data is safe, has "Try again" and the `requestId` in small text. Not allowed (`AccessDenied`) says who can help and leads to a page the person can use.

### UI-22 Action bar
- **What:** Totals and the main action of a long page, always in reach.
- **Structure:** white bar at the bottom of the content with a hairline on top: summary left, buttons right.
- **Sizes:** 80 high, 32 at the sides; inside the 1400 width.
- **States:** the summary changes while typing; the button is off with a reason until the form is complete.

### UI-23 Drawings of goods and places
- **What:** Packs, cartons, shelves, racks, shop fronts, houses, van and the drawn city map.
- **Source:** this repo: `design-reference/draft/_shell/kit.mjs` (packs), `staff.mjs` (rack, van, map, scanner), `sell.mjs` and `partners.mjs` (shop front, suppliers), `platform.mjs` (houses). Rebuild each as one React component with inline SVG and theme tokens. Data decides colour and number; names in the drawing come from the API.
- **Sizes:** pack 40 in rows, 72 in cards, 120 as the picture of a card; same stroke width on every drawing.
- **States:** decorative drawings are `aria-hidden`; one that carries data (rack, map) has a text list beside or behind it.

### UI-24 Paper
- **What:** Invoices and goods receipts.
- **Structure:** white sheet with a thin ink line under the head and above the total; number bold, both parties, lines, total large.
- **Sizes:** max width 640, padding 32 (20 on a phone), radius xs, a soft long shadow; body-sm with tabular numbers. A stamp is an outlined word, turned by 6 degrees.
- **States:** a print stylesheet hides everything but the sheet and prints on A4 in black.

### UI-25 Board
- **What:** Cards in columns by state.
- **Structure:** column = one panel with title and count; cards inside with 12 between them; the column scrolls, the page does not scroll sideways above 1280.
- **Sizes:** column 280 to 340, card padding 16, radius md, hairline.
- **States:** dragging lifts the card (scale 1.02, shadow-float) and the others make room in 0.2s; dropping settles in 0.25s. Up and Down keys move a card too. On a phone the columns become a switch (UI-16).

### UI-26 Phone page for staff
- **What:** Work pages held in one hand.
- **Structure:** top bar with back, title and one line; content; one action at the bottom. Main pages have the bottom navigation: Home, Tasks, Scan (round, in the middle), Stock, More.
- **Sizes:** top bar 56 to 64, sides 16, action 56 high at full width with 16 around it, navigation 64 plus the safe area; touch targets 48.
- **States:** the action says what it will do with the number ("Put 90 on A-01-03"). Without internet a line under the top bar says what still works.

### UI-27 Motion
- **What:** All movement, from `src/components/reusable-components/motion/overlayVariants.ts`.
- **Values:** backdrop fade 0.2s; dialog page 80px sideways with scale 0.97 in 0.25s; drawer from 120px right in 0.3s; drawer page 60px; list rows appear together, not one by one.
- **States:** with "reduce motion" on, only fades remain.

### UI-28 App frame
- **What:** Screen 1.1, option 2.
- **Structure:** dark rail with six areas, a white panel with the pages of the area, top bar, content.
- **Sizes:** rail 64, icons 20 in 44 round-cornered tiles with a 10px label; panel 200 to 220; top bar 64; content max 1400 with 24 at the sides and 24 between panels.
- **States:** chosen area = white tile on the rail; chosen page = ink pill with white text; counts right-aligned, only for tasks and lists that wait for a person. Between 768 and 1279 the panel opens from the rail as an overlay. Below 768 the rail becomes the bottom navigation (UI-26) and "More" lists the rest.

### UI-29 Sign-in pages
- **What:** Screens before the app: a picture half and a form half.
- **Structure:** half dark with the dotted ground or the warehouse picture and one sentence; half white with the form, vertically centred.
- **Sizes:** form 400 to 440 wide, 24 between groups; the other link ("Already have an account?") under the button.
- **States:** below 1024 the picture half disappears and the logo moves above the form.

### UI-30 Code and scan box
- **What:** Typing or scanning a barcode, and the 6-digit delivery code.
- **Structure:** camera frame with four corners, under it a field for the same code; the delivery code is one field drawn as six boxes.
- **Sizes:** camera 4:3, radius lg; code box 48 by 56 with 8 between.
- **States:** right = success line and a short vibration; wrong = the frame turns error-strong and says which product it is; the tries that are left are text. The camera asks for permission only after a press.

## Icons

All icons come from `lucide-react` (18 in buttons, 20 in menus, 24 on phones, stroke 1.75). Every chosen screen was checked and lucide has a fitting icon for each one, so **no SVG was copied and `public/icons/` does not exist**. If a later task needs one that lucide lacks, save it in `public/icons/` with `currentColor` and add a row here.

| File | Meaning | Screens |
|---|---|---|
| none | | |

## Which screens use which pattern

<!-- usage -->

| Pattern | Screens |
|---|---|
| UI-01 Page header panel | 1.2, 3.3, 3.4, 5.1, 5.2, 17.5, 17.6, 6.1, 6.3, 7.1, 7.3, 8.1, 8.3, 9.1, 9.3, 10.2, 19.2 |
| UI-02 Toolbar strip | 1.2, 17.7, 7.1, 8.1, 9.1, 10.1, 12.1, 12.3, 13.1, 14.1, 15.6, 18.3, 19.2 |
| UI-03 Table in a card | 1.2, 17.1, 17.2, 17.6, 7.3, 10.1, 10.3, 10.4, 12.1, 12.3, 12.5, 13.1, 16.1, 16.2, 18.6, 19.4 |
| UI-04 Number card | 4.1, 5.2, 17.1, 17.2, 17.3, 17.5, 6.1, 6.3, 8.3, 15.1, 10.6, 12.4, 15.2, 16.1, 18.2, 18.6, 19.1, 19.8, 19.6 |
| UI-05 Status pill | 1.2, 4.1, 5.3, 17.4, 17.5, 6.3, 7.1, 8.1, 8.3, 10.1, 10.3, 11.1, 12.1, 12.3, 12.4, 13.1, 13.5, 15.2, 15.6, 18.2, 18.3, 19.1, 19.2, 19.5, 19.8, 19.6, 19.7 |
| UI-06 Buttons | Every screen |
| UI-07 Form field | 1.3, 2.1, 2.2, 2.3, 2.4, 2.5, 2.7, 3.1, 3.2, 4.2, 5.1, 5.3, 6.2, 6.4, 7.2, 8.2, 8.4, 9.2, 9.4, 11.2, 11.3, 13.4, 14.3, 18.1, 19.4, 19.8, 19.6 |
| UI-08 Drawer | 1.3, 3.4, 4.4, 5.3, 17.7, 17.8, 6.2, 6.4, 7.2, 8.2, 8.3, 9.2, 10.5, 11.6, 14.4, 15.9, 16.3, 16.1, 18.3, 19.3 |
| UI-09 Pick from a list with a quantity | 3.4, 17.8, 10.2, 12.6, 13.2, 15.3, 16.3, 16.1, 16.2 |
| UI-10 Short question | 1.3, 4.4, 5.2, 8.4, 9.4, 10.3, 10.6, 12.5, 13.3, 14.3, 14.4, 15.5, 15.9, 18.4, 19.3 |
| UI-11 Steps and result page | 1.3, 3.1, 4.2, 4.3, 8.4, 11.2, 11.3, 11.4, 12.5, 12.6, 15.4, 15.7, 16.1, 16.2 |
| UI-12 Toast | 4.3 |
| UI-13 Menu | 1.1, 2.6, 18.2 |
| UI-14 List beside detail | 4.1, 11.1, 12.1, 12.2, 12.4, 14.2, 15.6, 19.7 |
| UI-15 Facts | 2.7, 4.1, 5.3, 17.8, 7.3, 8.3, 9.3, 6.5, 15.1, 10.3, 10.4, 10.6, 12.2, 13.3, 13.5, 14.2, 14.4, 18.5, 18.6, 19.3, 19.7 |
| UI-16 Switch between views | 3.4, 5.3, 17.4, 6.5, 10.1, 10.5, 11.2, 13.2, 13.4, 18.4, 18.5 |
| UI-17 Choice cards and toggles | 2.3, 3.2, 4.2, 4.4, 5.2, 7.2, 10.4, 12.5, 14.3, 15.5, 15.7, 15.8, 15.9, 16.3, 18.4 |
| UI-18 Person or company | 2.6, 2.7, 4.1, 4.4, 17.1, 17.2, 17.7, 6.1, 8.1, 9.1, 10.5, 15.5, 18.1, 19.2, 19.4, 19.5, 19.6, 19.7 |
| UI-19 Time line | 3.3, 5.2, 17.7, 6.2, 9.3, 10.4, 10.6, 11.6, 12.5, 13.1, 13.3, 13.5, 14.2, 14.4, 18.3 |
| UI-20 Chart | 17.1, 17.2, 17.6, 7.3, 8.3, 9.4, 6.5, 12.1, 12.6, 14.1, 14.3, 15.2, 19.1, 19.5 |
| UI-21 Empty, loading, error, not allowed | Every screen |
| UI-22 Action bar | 3.2, 5.1, 6.4, 10.2, 12.6, 13.2, 13.4, 15.4, 15.8, 16.2, 19.4 |
| UI-23 Drawings of goods and places | 3.2, 3.3, 17.1, 17.2, 17.3, 6.3, 6.4, 7.1, 7.2, 7.3, 8.1, 9.2, 9.3, 6.5, 10.2, 11.1, 11.3, 11.5, 11.6, 12.2, 13.2, 13.3, 13.4, 13.5, 15.3, 15.4, 15.5, 15.6, 15.7, 16.3, 16.1, 16.2, 18.2, 18.4, 19.1, 19.3 |
| UI-24 Paper | 11.4, 14.1, 14.2, 15.8, 18.5 |
| UI-25 Board | 17.4, 10.1 |
| UI-26 Phone page for staff | 1.1, 17.3, 17.4, 15.1, 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 13.2, 15.2, 15.3, 15.4, 15.6, 15.7, 15.8, 15.9, 16.2 |
| UI-27 Motion | Every screen |
| UI-28 App frame | 1.1, 2.6 |
| UI-29 Sign-in pages | 2.1, 2.2, 2.3, 2.4, 2.5, 2.7, 3.1, 18.1 |
| UI-30 Code and scan box | 15.1, 11.6, 15.3, 15.4, 15.8 |
