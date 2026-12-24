## Why

The `03. Platform Administration` card has one screen left: Problem Reports. The Platform Admin must see every report from every company, answer it and mark it solved (PRD, Help and support). The dashboard already counts open reports, but there is no page behind that number, and the nav has no entry. The contract exists: `GET /platform/problem-reports`, `GET /platform/problem-reports/{id}`, and the shared commands `POST /problem-reports/{id}/replies`, `/start` and `/solve`.

## What Changes

- `/platform/problem-reports`: list with a status filter (all, open, in progress, answered, solved), showing subject, company, who reported it, the page where Help was pressed and the date.
- `/platform/problem-reports/[reportId]`: the conversation, a reply box, "Start working" for an open report and "Mark as solved". The page shows only what is in the report; it links to nothing inside the company (PRD: the report gives no access to stock or orders).
- Platform nav gets "Problem reports".

## Impact

- Backend status `ANSWERED` has no name in the PRD table (open, in progress, solved); the status names wait for Q21, so the screen calls it "Answered" and `CLOSED` "Solved".
- Assumed: the Platform Admin uses the same `/problem-reports/{id}/replies|start|solve` endpoints as company users; `GET /platform/problem-reports?status=` filters on the server.
- The company side of Help (`/help`) stays on demo data; it is a separate change.
