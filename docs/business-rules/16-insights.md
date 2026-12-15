# Reorder planner, AI assistant, dashboard and alerts (INS)

Sources: PRD features 10, 11, 12; brief "How AI will be used".

## Reorder planner

- **BR-INS-001** Average daily sales = pieces sent out for delivery in the last 30 days ÷ 30, per product and warehouse. `[PRD]` (30-day average) `[Derived]` (counted at dispatch, minus pieces returned by shops)
- **BR-INS-002** Days left = available stock ÷ average daily sales. `[PRD]`
- **BR-INS-003** Order now when days left ≤ supplier's delivery days + 7 safety days. `[PRD]`
- **BR-INS-004** Suggested quantity = 30 days of sales + sales during the delivery days − available stock − goods already ordered, rounded up to full cartons. "Already ordered" = pieces still expected on Approved, Accepted and Partly received orders for that warehouse. `[PRD]` (formula) `[Derived]` (already ordered)
- **BR-INS-005** With fewer than 7 days of sales records, the planner says there is not enough data. `[PRD]`
- **BR-INS-006** The planner never sends an order. The manager adjusts the quantity and creates a Draft purchase order. `[PRD]`
- **BR-INS-007** Which supplier's delivery days are used when a product has several suppliers: `DEC-04`.

## AI assistant

- **BR-INS-010** Owners and managers use the assistant. Ready-made questions are answered by normal code without AI. Typed questions: normal code fetches the data, the AI writes the answer in plain words. `[PRD]`
- **BR-INS-011** The assistant uses only data the user may see: the user's company and, for managers, their warehouses. `[PRD]`
- **BR-INS-012** It cannot change stock, create orders or send emails. `[PRD]`
- **BR-INS-013** If it cannot find an answer, it says so and does not guess. Stock answers show the time of the data and a link to the page where the user can check it. `[PRD]`
- **BR-INS-014** Each company gets 10 typed questions a day at first; the Platform Admin can change this. The screen shows how many are left. Repeated answers are saved for a short time. Ready-made questions have no limit. `[PRD]`
- **BR-INS-015** When typed questions run out or the AI service is down, ready-made questions and every other feature keep working. `[PRD]`
- **BR-INS-016** The owner or a manager can upload PDF or text documents. Answers from a document show its name and the part used. This can come later (PRD "Parts that can come later" #3). `[PRD]`
- **BR-INS-017** Saved answers are kept per company and per warehouse scope, so one user never receives an answer built from data they may not see. `[Derived]`

## Dashboard, alerts and activity

- **BR-INS-020** Each role sees only its own dashboard content, as listed in PRD feature 12. Managers see their warehouses only. `[PRD]`
- **BR-INS-021** Stock value = pieces in the warehouse, without quarantine, × buying price. `[PRD]` Which buying price: `DEC-22`.
- **BR-INS-022** In-app alerts: low stock, expiring soon, late deliveries, overdue shop payments, transfer differences and waiting approvals. Clicking an alert opens the page where it can be solved. `[PRD]`
- **BR-INS-023** "Low stock" means the reorder planner says "order now" (`BR-INS-003`). "Late delivery" means an Accepted or Partly received purchase order past its delivery date. `[Derived]`
- **BR-INS-024** The activity page shows who changed what and when: the owner sees the whole company, managers their warehouses. `[PRD]`
- **BR-INS-025** The dashboard loads new data every few seconds while open. `[PRD]` Technique: `DEC-34`.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-INS-01 | A product with 5 days of sales history. | "Not enough data"; no suggestion. |
| EC-INS-02 | A manager asks the AI about a warehouse they do not manage. | The answer contains no data from that warehouse. |
| EC-INS-03 | The 11th typed question of the day. | Refused with "0 left today"; ready-made questions still work. |
| EC-INS-04 | The AI service is down. | Typed questions show an error; everything else works. |

## Acceptance criteria

- **AC-INS-01** Given 10 sales a day, 80 available, 5 supplier days and 24 per carton, when the planner runs, then it shows 8 days left and suggests 288 pieces.
- **AC-INS-02** Given an AI stock answer, when compared with the dashboard, then the figures match and the data time is shown.
- **AC-INS-03** Given a manager's dashboard open, when a new sales order is entered in their warehouse, then it appears without reloading.
- **AC-INS-04** Given a manager of Dhaka, when they open the activity page, then no Chattogram activity appears.
