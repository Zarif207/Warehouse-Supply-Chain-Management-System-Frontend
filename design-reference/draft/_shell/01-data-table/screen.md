# SHELL-1 — Data table
**Group:** _shell · **Role:** every role · **Flow:** none, this is the frame every flow is drawn in
**Existing route:** every list page

![The variations](sheet.png)

## Purpose
Choose how lists look across the product. Orders, invoices, stock, shops and people all use the same pattern.

## On this sheet
- Search, status filter, sort and page controls
- A status pill, a two-line date with a late warning, a progress bar and a right-aligned amount
- Row actions, open on click, and selection

## The 6 variations
1. **Card table with chips** — Status chips above, search and filters inside the card, 56 px rows with a small progress bar for goods received.
2. **Full-width dense table** — Tabs instead of chips and no card: the table touches both edges with 46 px rows, so eleven orders fit without scrolling.
3. **Grouped by what happens next** — Orders sit under Needs a decision, On the way and Finished, each with its own total. No status filter is needed.
4. **List with a preview** — A narrow list on the left and the chosen order open on the right. Moving down the list never leaves the page.
5. **Select and act together** — Tick boxes and a dark action bar that appears on selection, for people who approve or print several orders at once.
6. **Order cards** — Each order is a card with supplier, progress and date. Fewer on screen, easier to read from a distance or on a tablet.

## What Phase 2 uses
Phase 2 mixes these on purpose, because different lists have different jobs. The table styles come from variation 1; the grouped, preview and card patterns appear where they fit the task.

## Open questions
- Lists in the contract are paged with `page` and `limit`. Endless scrolling would need the same endpoint used differently. **Taken:** page controls.
