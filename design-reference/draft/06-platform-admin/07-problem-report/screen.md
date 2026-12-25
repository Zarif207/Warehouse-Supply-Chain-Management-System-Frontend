# PA-07 — Problem report detail
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** 2.20, help and problem reports (P2)
**Existing route:** src/app/(platform)/platform/problem-reports/[reportId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Understand one problem and answer the person who reported it.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- Everything here ⚠ no endpoint: message, page, person, time, state
- Send answer and Close ⚠ no endpoint
- See company → PA-03
- The person reads the answer in CO-18

## States
- **Empty:** Not used.
- **Loading:** Grey message and facts.
- **Error:** Message and Try again. The typed answer stays.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only. An answered report shows the answer and “Close”. A closed report has no answer field.

## The four variations
1. **Report page** — The message, the answer field, and what happened so far.
2. **Large picture** — The page with the problem fills the left side, the answer is at the right.
3. **Ready answers** — Three answers to start from. The text can still be changed.
4. **Conversation** — All messages with Sadia in one place, also from an earlier report.

## Open questions
- The whole screen. **Taken:** ⚠ no endpoint reads, answers or closes a problem report. P2 in the PRD.
- More than one answer for one report. **Taken:** the test data has one answer. Variation 4 is a conversation and needs a list of messages.
- Ready answers (variation 3). **Taken:** not in the PRD. They could be fixed texts in the frontend.
- The picture of the page. **Taken:** a drawing made from the page name, not a real screenshot. The admin must never see data of a company.
