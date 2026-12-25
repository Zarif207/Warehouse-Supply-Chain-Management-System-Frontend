## Why

The `03. Platform Administration` card has one screen left: Problem Reports. The Platform Admin must see every report from every company, answer it and mark it solved (PRD, Help and support). The dashboard already counts open reports, but there is no page behind that number, and the nav has no entry. openapi.json has no endpoint for it yet: API-19-4 in `docs/planning/missing-apis.md`.

## What Changes

- `/platform/problem-reports`: list with a status filter (all, open, in progress, solved), showing subject, company, who reported it, the page where Help was pressed and the date.
- `/platform/problem-reports/[reportId]`: the conversation, a reply box and "Mark as solved"; the first answer sets the report to in progress. The page shows only what is in the report; it links to nothing inside the company (PRD: the report gives no access to stock or orders).
- Platform nav gets "Problem reports".

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 2 of the 99:

- **Module 19, StockFlow admin:** 19.6 Problem reports; 19.7 Problem report detail

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- The statuses are `OPEN`, `IN_PROGRESS` and `SOLVED`, as in the PRD.
- The Platform Admin has own calls (API-19-4); people in a company use API-5-4.
- The company side of Help is screen 5.3 in `integrate-workspace-insights-api`.
