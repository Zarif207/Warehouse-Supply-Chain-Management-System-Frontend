# WS-13 — Assign a delivery
**Group:** 03-warehouse-staff · **Role:** Owner, Manager · **Flow:** F16, step 1
**Existing route:** src/app/(company)/workspace/[companySlug]/sales-orders/[salesOrderId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Give a packed order to somebody who brings it to the shop.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/sales-orders/{id}/deliveries` | `assignedToMemberId`. The answer is the new delivery with `attemptNo` 1 and status ASSIGNED. |
| GET | `/api/v1/members` | Active staff of this warehouse for the list. |
| GET | `/api/v1/sales-orders` | Orders that are packed and have no delivery yet. |

## On this screen
- Load of each person comes from `GET /deliveries`
- After saving the person sees it under My tasks
- Only one open delivery for an order

## States
- **Empty:** “Nobody in this warehouse can deliver.” with Invite.
- **Loading:** Names first, load after.
- **Error:** “This order already has a delivery.”
- **Permission denied:** Staff do not see this page.
- **Role difference:** Owner and manager only.

## The four variations
1. **Small window** — Opens above the order. Four people with their load, Jamal is chosen.
2. **Team cards** — A card for each person with the areas they already go to.
3. **Plan of the day** — A line for each person with all stops. The order is pulled into a line.
4. **Map** — Karim Store on the map with the stops of Jamal and Nasima, so the detour is visible.

## Open questions
- May a manager deliver too? **Taken:** the list shows staff only.
- Places on a map (variation 4). **Taken:** ⚠ no coordinates in the contract. Areas are placed by name.
- Sending a whole plan (variation 3). **Taken:** one call for each order. ⚠ no endpoint changes the person after assigning.
