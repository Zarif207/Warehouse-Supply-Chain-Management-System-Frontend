# WS-17 — Failed delivery and new attempt
**Group:** 03-warehouse-staff · **Role:** Assigned staff, Manager · **Flow:** F16, alternative: the delivery fails
**Existing route:** src/app/(company)/workspace/[companySlug]/dispatch

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Say why the goods were not delivered and plan the next try.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/deliveries/{id}/fail` | `reason` SHOP_CLOSED, SHOP_REFUSED, WRONG_ADDRESS, NO_PAYMENT or OTHER, and `note`. The order becomes DELIVERY_FAILED. |
| POST | `/api/v1/deliveries/{id}/retry` | `assignedToMemberId`. A new delivery with `attemptNo` 2. |

## On this screen
- The two calls go one after the other when “try again” is chosen
- After saving → WS-14
- Call the shop uses the phone

## States
- **Empty:** No reason is chosen at the start.
- **Loading:** Does not apply.
- **Error:** “Choose a reason.”
- **Permission denied:** Only the assigned person can save a failed try.
- **Role difference:** The manager can also start the second try later from the order.

## The four variations
1. **Form** — Five reasons, a note, and who tries again.
2. **Reason, then what now** — Five large tiles. The answer opens the next question, with a way to bring the goods back.
3. **On the timeline** — The failed try is written into the story of the order, and the second try follows directly.
4. **Side panel** — Opens over the list of deliveries, so Jamal does not lose the next stop.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Form** — Reasons and note.
2. **Reason, then what now** — Tiles, then two choices.
3. **On the timeline** — First try, second try.
4. **Side panel** — Comes from the bottom.

## Open questions
- The shop never takes the goods (D1). **Taken:** “Bring it back” is drawn in variations 2 and 3. The answer has `failureOutcome` RETURNED_TO_QUARANTINE, but ⚠ no endpoint sets it.
- Day of the second try. **Taken:** ⚠ no field. “Tomorrow” is only a text.
- May staff start the second try, or only a manager? **Taken:** both in these drawings.
