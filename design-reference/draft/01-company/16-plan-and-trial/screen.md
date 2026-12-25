# CO-16 — Plan and trial
**Group:** 01-company · **Role:** Owner · **Flow:** F3, alternative: the trial ends (P1); 2.20 choosing a plan (P2)
**Existing route:** src/app/(company)/workspace/[companySlug]/settings/subscription

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Know how long the trial lasts, what the limits are, and choose a plan in time.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/me` | The company name and `company.status`. Nothing about the plan. |

⚠ Only the company name is backed. Plan, usage and trial end have no endpoint for the owner after creation.

## On this screen
- Trial end, days left, status ⚠ no endpoint for an owner (`trialEndsAt` comes back only from `POST /companies`)
- Warehouses and people used and allowed ⚠ no endpoint for an owner; the platform admin has them in `GET /platform/companies`
- The two plans with price and limits ⚠ no endpoint
- Choosing a plan and paying ⚠ no endpoint, planned as P2

## States
- **Empty:** Not possible: every company has a trial or a plan.
- **Loading:** The page frame shows, numbers are grey.
- **Error:** “We could not read your plan. Nothing has changed.” and Try again.
- **Permission denied:** Managers see only the message that the trial has ended, with the owner’s name.
- **Role difference:** Owner only.

## The four variations
1. **Days left and two plans** — The countdown and today’s use on the left, two plan cards beside it. The plan that is too small says so.
2. **One clear answer** — A dark band names the plan that fits, with one button. The comparison below has a column for what the company uses today.
3. **After the trial ends** — The hardest day of this page: what is paused, what still works, what is waiting, and the way forward.
4. **The 30 days as a calendar** — Thirty squares make the remaining time visible, followed by what has happened and what comes next.

## Open questions
- ⚠ no endpoint gives the owner their subscription, limits or the plans, and none changes a plan. **Taken:** drawn from the seeded plans in the backend’s sample data: Starter BDT 500, Business BDT 1,500.
- How is a plan paid for? The contract names STRIPE and SSLCOMMERZ as providers, the flow says P2. **Taken:** stopped at “Choose”, no payment form is drawn.
- Which plan applies during the trial? **Taken:** the limits of Business, as the platform data shows for trial companies.
