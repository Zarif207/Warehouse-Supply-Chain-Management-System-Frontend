# WM-22 — Transfers between warehouses
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** 2.20, transfers (P1, INV-7)
**Existing route:** src/app/(company)/workspace/[companySlug]/transfers

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Move goods between Dhaka and Chattogram without losing a piece.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- Send → stock leaves Dhaka, movement TRANSFER_OUT
- Receive → good, damaged and missing pieces, movement TRANSFER_IN
- Damaged goes to quarantine. Missing is a loss with a value
- Suggestion → a transfer filled in, not sent

## States
- **Empty:** “You have one warehouse. Transfers need two.”
- **Loading:** Rows with grey bars.
- **Error:** Message and Try again.
- **Permission denied:** Staff receive a transfer through My tasks. They do not make one.
- **Role difference:** A manager can send from their own warehouse only.

## The four variations
1. **Table with tabs** — All ten transfers with route, pictures of the products and status. Differences have a tab of their own.
2. **List and route** — Choose a transfer at the left. The route shows how far it is, with what was sent below.
3. **Board** — Four columns: not sent, on the way, arrived, with a difference. A broken or missing piece is spelled out on the card.
4. **A good idea first** — Starts with a suggestion: milk powder expires soon in Chattogram and sells faster in Dhaka.

## Open questions
- ⚠ no endpoint for transfers (P1, INV-7). **Taken:** drawn from the PRD and the demo records. Only the movements TRANSFER_OUT and TRANSFER_IN are in the contract.
- The route is a drawing, not a live position. **Taken:** nothing in the plan tracks a truck. It shows sent and arrived only.
- Who may send a transfer from the other warehouse? **Taken:** only its own manager or the owner.
