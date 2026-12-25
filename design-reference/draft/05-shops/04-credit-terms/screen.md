# SH-04 — Credit limit and payment days
**Group:** 05-shops · **Role:** Owner, Manager · **Flow:** F12, step 3
**Existing route:** src/app/(company)/workspace/[companySlug]/customers/[shopId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Decide how much a shop may owe, and how long it has to pay.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| PATCH | `/api/v1/shops/{id}/credit-terms` | `creditLimit` and `paymentTermsDays`. Both are optional, only the changed one is sent. |
| GET | `/api/v1/shops/{id}` | The terms of today, `due` and `name`. |

## On this screen
- Opened from SH-03 and from the warning on SH-08
- After saving → back to the page it came from
- Last day to pay = delivery day + `paymentTermsDays`

## States
- **Empty:** A new shop starts with 0 and 15 days.
- **Loading:** Fields are grey until the shop is there.
- **Error:** 422: “Write 0 or more.” stands under the field.
- **Permission denied:** Staff do not see the button. The address opened by hand shows “Only an owner or manager can change this.”
- **Role difference:** Owner and manager see the same.

## The four variations
1. **Quick window** — Two fields on the shop page, and what they mean for the waiting order.
2. **Next to the others** — A slider under the limits of all other Dhaka shops. Karim Store starts small.
3. **Now and after** — Left what is true today, right what changes after saving.
4. **Days on a calendar** — The payment days on real dates, and the limit as a bar with the first order in it.

## Open questions
- A limit of 0. **Taken:** means no credit, each unpaid order shows a warning (default Q6). The slider says “No credit”.
- Limits of the other shops (variation 2). **Taken:** read from `GET /shops`, all pages. No own endpoint.
- Does a change count for old bills? **Taken:** The flow does not say. Drawn: due dates already set do not move.
