# SHELL-2 — Form
**Group:** _shell · **Role:** every role · **Flow:** none, this is the frame every flow is drawn in
**Existing route:** every create and edit page

![The variations](sheet.png)

## Purpose
Choose how forms are laid out: field size, grouping, where Save sits and whether the form is a page, a dialog or a panel.

## On this sheet
- Label above, 44 px field, hint or error below
- Units inside the field: BDT, pieces, Scan
- A switch with its own explanation
- Focused field in ink, not in pink

## The 6 variations
1. **Sections in one column** — A 760 px column with three titled cards. Save stays at the top right. The calmest reading order.
2. **Label left, fields right** — Each section explains itself on the left and holds its fields on the right. A bar at the bottom always shows Save and the unsaved state.
3. **Dialog** — The form opens over the list and closes back to it. Best when people add one thing and carry on.
4. **Side panel** — A 520 px panel from the right. The list stays visible for checking names and prices while typing.
5. **Three short steps** — One question group at a time with larger fields, quick picks and a running summary beside it.
6. **Form with a live preview** — Fields on the left; on the right the product exactly as the team will see it, with its barcode label.

## What Phase 2 uses
Field, label and button sizes are the same in all six and are fixed from here on. The container is chosen per screen: long forms use a page, quick actions use a dialog or a panel.

## Open questions
- Real-time SKU check has no endpoint; a duplicate is only known after saving (409). **Taken:** the error shows under the field after Save.
