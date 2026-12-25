# PA-06 — Problem reports
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** 2.20, help and problem reports (P2)
**Existing route:** src/app/(platform)/platform/problem-reports

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See what does not work for the companies, and answer.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- Everything here ⚠ no endpoint: subject, message, page, person, company, state and answers
- Report → PA-07
- The people who send reports do it in CO-18

## States
- **Empty:** “No problems reported. Good.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only.

## The four variations
1. **Table** — Problem, company, page and the last message.
2. **Inbox** — All reports at the left, the open one with an answer field at the right.
3. **Three columns** — Needs an answer, answered, closed. Each card shows the page of the problem.
4. **The open one first** — The waiting report is large and can be answered at once.

## Open questions
- The whole screen. **Taken:** ⚠ no endpoint lists, reads or answers problem reports. P2 in the PRD. The records exist only in the test data of the frontend.
- The picture of the page. **Taken:** drawn from the page name, it is not a real screenshot. The test data has only `pagePath`.
- Does the person get the answer by email? **Taken:** the flow does not say. Drawn: by email and in StockFlow.
- Who may close a report. **Taken:** the flow does not say. Drawn: the admin here, and the person who sent it in CO-18.
