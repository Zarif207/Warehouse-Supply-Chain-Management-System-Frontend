# WM-27 — AI assistant
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** 2.20, AI assistant (P2)
**Existing route:** src/app/(company)/workspace/[companySlug]/ai-assistant

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Get an answer in plain words without finding the right screen first.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- Every answer names where the numbers come from
- A button prepares a draft, the person checks and sends it
- The assistant sees only what the person may see

## States
- **Empty:** Variation 2 is the empty state.
- **Loading:** “Looking at your stock…”
- **Error:** “I could not find that. Try the Inventory page.”
- **Permission denied:** Asks about money by staff: “Only the owner can see this.”
- **Role difference:** Same rights as the person who asks.

## The four variations
1. **Conversation** — A chat with earlier questions at the side. An answer can hold a table and a button that makes the orders.
2. **Start page** — Before the first question: one large field and six questions that work.
3. **Beside the work** — No page of its own. A panel over any screen that knows what Sadia is looking at.
4. **Answer as a page** — The question on top, one sentence as the answer, then the chart, the people and the source.

## Open questions
- ⚠ no endpoint for the assistant (P2). **Taken:** drawn from section 2.20 and the demo records.
- May the assistant write anything by itself? **Taken:** no. It fills in drafts.
- Variation 3 is a panel, the others are a page. **Taken:** both can exist together. If only one is built, choose here.
