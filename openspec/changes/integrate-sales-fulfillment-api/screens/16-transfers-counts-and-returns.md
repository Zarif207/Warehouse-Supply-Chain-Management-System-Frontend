# Module 16. Transfers, counts and returns

Screens in this change: 16.3. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 16.3 Returns and quarantine

| | |
|---|---|
| Chosen option | 2. One by one |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/19-returns-quarantine/sheet.png) `design-reference/draft/03-warehouse-staff/19-returns-quarantine/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/returns` (existing) |
| Opens as | page; "Record a return" and "Put on the shelf" as drawers |
| Who | Owner, Manager decide; Staff record |
| Missing APIs | API-16-4, API-16-5 |

**Layout, top to bottom**

1. Header panel: "What happens to these?", "1 of 6", previous and next, "Record a return"
2. Left: pack, "10 mango juice", why, where it came from, batch
3. Three large choice cards that say what it means: Send back (what you pay), Put on the shelf (what you can sell), Throw away (what is lost)
4. Quiet box with the result in one sentence and the button that names it
5. Right: "Then", the next ones with pieces and origin

**Phone:** One product, choices under each other, the button at the bottom; swipe or arrows for the next.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /sales-orders` | `search`, `id`, `soNumber`, `shop.name`, `deliveredAt` | choose the order of a return |
| `GET /sales-orders/{id}` | `items.id`, `items.product.name`, `items.quantityAccepted`, `items.quantityOrdered` | what can come back |
| `GET /warehouses/{id}/map` | `zones.racks.shelves.id`, `zones.racks.shelves.code` | shelf for goods that are fine |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-16-4 Decide about goods in quarantine: the queue and the three decisions
- API-16-5 Record goods that a shop returns: Record a return

**States**

- Loading: Pack and three choice skeletons
- Empty: "Quarantine is empty."
- Error: The chosen card stays; the message above the button
- No permission: Staff see only "Record a return" and the list without decisions

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-09 Pick from a list with a quantity, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Undo2`, `PackageCheck`, `Trash2`, `ChevronLeft`, `ChevronRight`, `Plus`

**Added by plan**

- "Record a return" (option 1): order, pieces and reason
- A number field when only a part gets this decision
