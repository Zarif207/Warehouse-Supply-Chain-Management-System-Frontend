# CO-18 — Help and report a problem
**Group:** 01-company · **Role:** Every role · **Flow:** 2.20, help and problem reports (P2)
**Existing route:** src/app/(company)/workspace/[companySlug]/help

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Get unstuck, or tell the platform team what is broken and read their answer.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- Subject, message, page and time ⚠ no endpoint to send them
- Your reports, their status and answers ⚠ no endpoint for a company member; the platform admin reads them in PA-06 and PA-07
- Help topics and answers are fixed text
- Status names: open, answered, closed

## States
- **Empty:** No reports yet: only the topics and the form.
- **Loading:** Topics show at once, reports are grey.
- **Error:** The typed message is kept, with Try again.
- **Permission denied:** Every role may use it. Suppliers reach it from the portal.
- **Role difference:** Topics follow the role: staff see receiving, picking and counts first.

## The four variations
1. **Search and six topics** — A dark search band, six topics named like the menu, and your own reports below.
2. **Reports as conversations** — Reports on the left, the talk with the StockFlow team on the right. Nothing gets lost in email.
3. **Panel on the page you are on** — Opens over any page from the question mark. The page, company and time are added by themselves.
4. **Answers beside the form** — Common questions answered from the worked example, with the form always open next to them.

## Open questions
- ⚠ no endpoint creates or lists problem reports (P2 in the flow). **Taken:** drawn from the fields in the backend’s sample data: subject, page, status and replies.
- Where do help articles come from? **Taken:** fixed text in the app, no content system.
