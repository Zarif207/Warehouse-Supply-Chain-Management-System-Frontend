# CO-17 — Opening stock and dues
**Group:** 01-company · **Role:** Owner, Manager · **Flow:** F3, onboarding last step (P1, INV-6)
**Existing route:** src/app/(company)/workspace/[companySlug]/opening-balances

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Enter what the business has and owes on its first day, so every later number is right.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/products` | The product picker: `name`, `sku`, `cartonSize`, `buyingPrice`, `tracksBatch`. |
| GET | `/api/v1/shops` | The shop picker: `name`, `area`. |
| GET | `/api/v1/warehouses/{id}/map` | The shelf picker and the rack drawing in variation 2. |

⚠ The pickers are backed. Saving opening stock and dues has no endpoint.

## On this screen
- Stock: product, shelf, pieces, cost of one, batch and expiry when the product has them
- Shop dues and supplier dues: name and amount
- Totals are added on the page
- Saving stock or dues ⚠ no endpoint
- Reading a file ⚠ no endpoint. The page can read the file itself, but cannot save it

## States
- **Empty:** No products yet: “Add your products first” with a link to WM-07.
- **Loading:** Pickers show grey rows.
- **Error:** Bad rows are marked one by one. Good rows are never lost.
- **Permission denied:** Staff do not see it.
- **Role difference:** A manager fills in stock for their warehouse. Only the owner sees the dues.

## The four variations
1. **A table you type into** — Every product is a row of small fields. Tabs separate stock, shop dues and supplier dues. Fast with a keyboard.
2. **Shelf by shelf** — The rack is drawn, and tapping a shelf opens a short form that counts cartons and loose pieces. Works while walking.
3. **From a spreadsheet** — Upload a file, see which rows are good, fix the two that are not. For owners who already keep a list.
4. **Three lists, three totals** — Stock, shop dues and supplier dues side by side, so the whole starting position is on one page.

## Open questions
- ⚠ no endpoint saves opening stock or dues (INV-6 is P1). **Taken:** drawn, because without it no first number is right.
- After the first sales, may opening stock still be changed? **Taken:** no. A stock count (WS-18) corrects it.
- Can opening stock go straight to a shelf without a receipt? **Taken:** yes, as a movement of type OPENING.
