# PA-03 — Company detail: suspend or reactivate
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** F19, step 3 (P1)
**Existing route:** new, no page exists yet

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Stop a company from working, or let it work again, without losing its data.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/platform/companies` | All facts of the row: `name`, `owner`, `status`, `subscriptionStatus`, `plan`, warehouses and people used, `createdAt`. |

⚠ The row is backed. Suspend and reactivate have no endpoint.

## On this screen
- Suspend and Open again ⚠ no endpoint
- Reason ⚠ no endpoint stores it
- A suspended company shows “Open again” in the same place, with the same three facts turned around
- The subscription does not change, only `company.status` (F19)

## States
- **Empty:** Not used.
- **Loading:** Grey facts, the button is grey.
- **Error:** Message and Try again. The company stays as it was.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only.

## The four variations
1. **Company page** — The facts at the left, the step with its effects at the right.
2. **Careful window** — The admin writes a reason and types the name, so nobody closes a company by mistake.
3. **What they will see** — The screen of the owner today and after suspending.
4. **Switches** — All companies with a switch. Turning one off asks for the reason in the row.

## Open questions
- Suspend and reactivate. **Taken:** ⚠ no endpoint, P1 in the flow. The screen is ready, the buttons cannot work yet.
- A reason. **Taken:** the flow does not ask for one. Drawn, because the owner will ask why. It can be left out.
- Since when the payment is late. **Taken:** ⚠ not in the answer. The contract has only PAST_DUE. The day in the text is typed by the admin.
- What members see after login. **Taken:** the flow does not say it. Drawn as one message with a contact button (variation 3).
- No endpoint for one company. **Taken:** ⚠ the page takes the row from the list.
