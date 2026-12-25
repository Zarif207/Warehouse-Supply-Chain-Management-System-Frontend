# SU-02 — New supplier
**Group:** 04-suppliers · **Role:** Owner, Manager · **Flow:** F6, steps 1–2
**Existing route:** src/app/(company)/workspace/[companySlug]/suppliers

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Add a company that City Traders buys from.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/suppliers` | `name` and `phone` are required. `contactPerson`, `email`, `address`, `city`, `leadTimeDays` and `paymentTermsDays` are optional. |

## On this screen
- After saving → SU-03
- The email is needed later for SU-04
- The planner WM-23 uses the delivery days

## States
- **Empty:** All fields empty, cursor in the name.
- **Loading:** The button shows progress.
- **Error:** 409 under the name: “You already have Fresh Foods”.
- **Permission denied:** Staff cannot add suppliers.
- **Role difference:** Same for owner and manager.

## The four variations
1. **Three sections** — Who, where, how they work. The explanation stands beside the fields.
2. **Business card** — The card fills itself while Sadia types from the paper one.
3. **Quick panel** — Name and phone are enough. The rest is optional and can be closed.
4. **Days on a line** — Delivery and payment days sit on a line with real dates, so nobody mixes them up.

## Open questions
- Changing a supplier later. **Taken:** ⚠ no endpoint. There is no PATCH for suppliers, so a wrong phone number stays wrong.
- Switching a supplier off. **Taken:** ⚠ no endpoint, although `isActive` exists.
