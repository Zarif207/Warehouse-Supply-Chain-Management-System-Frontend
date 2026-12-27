# StockFlow blueprint: read before drawing or building any signed-in screen

Every correction the owner has given is here, so they never have to say it twice. When they correct
something, change the line below (do not add a second, different rule) and keep this file short.

## NEVER

1. **Nothing loose on gray.** No title, description, note, icon, tab, list heading or empty slot sits
   directly on the gray page. It goes inside a white card.
2. **A group is one white card.** Its title and its items live inside it (example: "Deliveries" with GRN-4
   and GRN-3). Items inside are set apart softly, never by strong borders.
3. **No black, dark or bold border, ever:** cards, chips, the selected item, tables, lines under packs,
   drawings, printed paper. No black chips or highlights.

Run `node design-reference/check-rules.mjs <files>` before showing anything, and check rules 1 and 2 by eye.

## Edges

- **Cards:** a barely visible shadow, `0 1px 6px rgba(0,0,0,.06)` (app: `shadow-card`). No dark edge.
- **Inputs, search, second buttons (Print, Cancel, Back):** their light border, as it is. No shadow.
- **Dividers inside a card:** allowed, very light (`border-hairline-soft`).
- Do not put a shadow on every single thing. A selected item is a soft pink tint.
- Changed by Claude and not yet confirmed by the owner: the typing box has a pink focus ring (not black),
  and hovering a second button draws no dark outline.

## Look

- Roboto. Titles 22px/600, key facts 20px/600, body 14px. Never 800, no showy face.
- Pink `#ff385c` (soft `#fdecf0`, text `#c01240`), ink `#222`, muted `#6a6a6a`, page `#f7f7f7`, cards white,
  radius 14px. Pink means "needs you" or the main button.
- Real drawn pictures of the thing itself: product packs (`src/components/art/PackArt.tsx`), the truck
  (`TruckMark.tsx`), shop front (`ShopArt.tsx`), racks and shelves, road. No stock icons as art, no blobs.
- The logo is always the full truck logo.
- Clear order: the thing and its biggest number, then what needs a decision, then the detail.

## Order and balance (approved: "every border, hierarchy, balanced")

Picture: `assets/receive-delivery.png` (copy its order, not its old black line and ring).

- Title with one muted line naming the record and who it is from; pink banner with a short label, one big
  number with its "of N", the drawn thing on the right and the road under it; white cards; buttons.
- One card per thing, same size, padding and gap; two across when there is room.
- Inside a card: tinted picture, name and muted line on the left, controls right; drawn packs; one status
  line (green check or amber warning); fields two across.
- Buttons together on the right at their own width, second button left of the pink one, one pink per group.
- Generous space, shared left and right edges, nothing extra.

## Frame

- White sidebar: company on top, pages nested under Buying, Selling, Stock, Company; open page pink (the
  supplier portal and the platform owner's area too); pink number = work waiting; account at the bottom. 252px.
- Whole app at most 1920px, centred. Below 1024px a bottom bar replaces the sidebar.

## Words and behaviour

- Plain short words from the user's side. No em dash. A button says what happens ("Approve PO-4").
- Example text inside fields, no rule lists under them. Real project data only, never invented.
- Reusable parts are mandatory (AGENTS.md): `MultipageModal` for flows and result pages, `Dialog` for one
  short step, `Drawer` for a side panel, `BaseButton`, `SmoothResizeWrapper`, `NoResultFoundWrapper`.

## Approve, send back, accept, decline

- They always open a window (`MultipageModal`), never an inline panel: a confirm page for yes, a reason page
  for no, then a result page. The same window opens from the list and from the details page.
- In one window or drawer, the top and the choice buttons **stay in place** when the choice changes. A record
  page (an order) keeps **one layout** through every status.
- **No scroll box inside a window.** The page's own scrollbar at the right does the scrolling. Today
  `MultipageModal` has an inner box (`max-h-11/12`, `overflow-y-auto`): change the component when building.

## How the owner works

- **Variations only when asked (27 Dec):** otherwise do not draw versions or wait for a pick; an undrawn screen takes
  the default in `GOAL.md`. When the owner asks, draw two versions per screen, send each as soon as it is ready, carry
  on to the next without waiting, count picks in `flow/`, and show all locked screens at the end.
- **Fold every new correction** into this file and add the owner's words to `LOG.md`.
