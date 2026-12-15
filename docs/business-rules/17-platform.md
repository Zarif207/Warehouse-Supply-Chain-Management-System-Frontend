# Plans, trial, demo, emails and support (PLT)

Sources: PRD "Basic parts", "Registration and free trial", "Subscription plans", "Demo data", "Demo login", "Emails", "Help and support"; project context "Platform Admin".

## Plans and trial

- **BR-PLT-001** Two plans: Starter, BDT 500 a month, 1 warehouse and 5 users; Business, BDT 1,500 a month, 5 warehouses and 30 users. The Platform Admin can change prices and limits. Suppliers do not count as users. `[PRD]`
- **BR-PLT-002** A new company gets a 30-day free trial at once. Trial limits: `DEC-08`. `[PRD]`
- **BR-PLT-003** Plans are paid in test mode; no real money is charged. `[PRD]`
- **BR-PLT-004** The owner changes the plan. A change of price or limits by the Platform Admin applies to all companies on that plan. `[PRD]` (owner) `[Derived]` (admin change). Going above a new, lower limit: `DEC-08`.
- **BR-PLT-005** When the trial or plan ends, the company cannot create purchase orders or receive goods. It can still view all records, finish its open sales orders, record shop payments and report problems. Other actions: `DEC-09`. `[PRD]`
- **BR-PLT-006** The Platform Admin sees companies, plans in use, problem reports and system health. Activating and suspending companies: `DEC-05`. `[PRD]`

## Demo data and demo login

- **BR-PLT-010** After registration the owner can import demo data: products, suppliers, shops, employees, stock and past sales. The owner can edit it. `[PRD]`
- **BR-PLT-011** Demo records are marked as demo. Emails are never sent to demo addresses. `[PRD]` (no email) `[Derived]` (marking)
- **BR-PLT-012** **Remove demo data** deletes demo records and everything that uses them, after a warning. It is the only case in which stock records may be deleted. `[PRD]`
- **BR-PLT-013** The login page gets four demo buttons (owner, manager, staff, supplier) one or two days before submission. All visitors share one demo company, and the team can reset it. `[PRD]`

## Emails

- **BR-PLT-020** The system sends these emails: invitation (new employee or supplier), purchase order approved (supplier), tracking link and delivery code (shop), recall (shops that received the batch), password reset (user). `[PRD]`
- **BR-PLT-021** Every email is saved in the application with its status. A failed email can be sent again by the user who started it. `[PRD]`

## Help and support

- **BR-PLT-030** Every page has a Help button for logged-in users. It shows short answers first, then **Report a problem** with a description and an optional screenshot. `[PRD]`
- **BR-PLT-031** A report saves the company, user, page and time automatically. `[PRD]`
- **BR-PLT-032** Users see their own reports; the owner sees all reports of the company; the Platform Admin sees all reports but only their content. `[PRD]`
- **BR-PLT-033** The Platform Admin answers; the user gets the answer in the app and by email and can reply. `[PRD]`
- **BR-PLT-034** There is no limit on reports, and reporting works after the trial or plan ends. `[PRD]`

| From | To | Trigger | By |
| --- | --- | --- | --- |
| — | Open | Report sent | Any logged-in user |
| Open | In progress | Admin starts | Platform Admin |
| Open, In progress | Solved | Admin marks solved | Platform Admin |
| Solved | Open | User replies | Reporter |

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-PLT-01 | The trial has ended and a manager creates a purchase order. | Blocked with a message to choose a plan. |
| EC-PLT-02 | The trial has ended and staff deliver an open order. | Allowed. |
| EC-PLT-03 | Remove demo data runs while a real order uses a demo product. | Warning lists the real records affected; the owner must confirm. `[Derived]` |
| EC-PLT-04 | A recall email to a demo shop. | Not sent; logged as skipped. |

## Acceptance criteria

- **AC-PLT-01** Given an ended trial, when the owner views stock and records a shop payment, then both work; when they receive goods, then it is blocked.
- **AC-PLT-02** Given a company with demo data, when the owner removes it after the warning, then no demo product, stock record or demo order remains.
- **AC-PLT-03** Given a staff report with a screenshot, when the Platform Admin answers, then the staff member sees the answer in the app and gets an email.
- **AC-PLT-04** Given a failed invitation email, when the owner presses resend, then a new attempt is logged.
