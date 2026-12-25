# WM-02 — New warehouse
**Group:** 02-warehouse-manager · **Role:** Owner · **Flow:** F4, steps 1–2
**Existing route:** src/app/(company)/workspace/[companySlug]/warehouses

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Create a warehouse that can receive, store and separate goods.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/warehouses` | Sends `name`, `code`, `city`, `address`. The system adds one RECEIVING and one QUARANTINE shelf. |

## On this screen
- Name, code, city, address, all required
- RCV and Q-01, made by the system
- Variation 4 copies a layout by calling WM-04’s endpoints for zones, racks and shelves after the warehouse exists
- After saving: WM-04 to add shelves

## States
- **Empty:** The form with the cursor in Name.
- **Loading:** The button shows progress.
- **Error:** 409: “CTG is already used”, under Code. 403 or 422 when the plan allows no more warehouses, with a link to CO-16.
- **Permission denied:** Managers and staff have no New warehouse button.
- **Role difference:** Owner only.

## The four variations
1. **Short dialog** — Four fields over the list, with RCV and Q-01 shown as part of what gets made.
2. **With a live label** — The code is the field that matters later, so the shelf label is drawn large while typing it.
3. **Side panel with what comes next** — A narrow form followed by the next two steps, so a new warehouse is not left without shelves or a manager.
4. **Start with shelves** — The same fields plus a choice to copy the layout of Dhaka, which saves an hour of typing.

## Open questions
- Variation 2 says that a code is free while typing. ⚠ no endpoint checks a code before saving. **Taken:** drawn from the list of warehouses already loaded.
- Copying a layout is not in the flow. **Taken:** offered as an option made from existing calls.
