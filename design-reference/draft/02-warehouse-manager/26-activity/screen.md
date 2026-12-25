# WM-26 — Activity history
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** 1.5, rule 9: who, when and why
**Existing route:** src/app/(company)/workspace/[companySlug]/activity

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Settle any question about who changed something, when and why.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- An object name opens its page
- “Needed a reason” shows cancelled orders, credit above the limit, corrections and reversals
- Download gives the filtered list

## States
- **Empty:** “Nothing happened in these dates.”
- **Loading:** Rows with grey bars.
- **Error:** Message and Try again.
- **Permission denied:** Staff and suppliers do not have this page.
- **Role difference:** A manager sees their warehouse. The owner sees everything, access changes too.

## The four variations
1. **Sentences** — One line for each thing that happened, written as a sentence. People and kinds can be filtered at the side.
2. **Audit table** — When, who, what, where, why. Dense, made to search and to download.
3. **A lane for each person** — The day from left to right, one lane for each person. Shows who was busy and when.
4. **List and proof** — Choose a line and see the values before and after, with the reason the person wrote.

## Open questions
- ⚠ no endpoint for the activity history. **Taken:** rule 9 says every change keeps who, when and why. Drawn from the demo records; stock changes alone can come from `GET /stock-movements`.
- Values before and after in variation 4. **Taken:** only possible if the backend stores both. The credit figures there are an example.
- How long is it kept? **Taken:** not in the documents. To decide.
