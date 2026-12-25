## Context

The owner chose one drawing for each of the 99 screens. This change builds the screens below. Each file holds the full plan of its screens: option, drawing, instruction, layout, phone, components, API fields and states.

- [Module 13. Sales orders](screens/13-sales-orders.md): 13.1, 13.2, 13.3, 13.4, 13.5
- [Module 14. Invoices and payments](screens/14-invoices-and-payments.md): 14.1, 14.2, 14.3, 14.4
- [Module 15. Picking, packing and delivery](screens/15-picking-packing-and-delivery.md): 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9
- [Module 16. Transfers, counts and returns](screens/16-transfers-counts-and-returns.md): 16.3

When sources differ, the first one wins:

1. The owner's instruction in `docs/planning/spec-planning/index.md`
2. `docs/design/ui-corrections.md` (R1 to R13)
3. The chosen drawing
4. `docs/planning/ui-references.md` (how a part is built)

Behaviour comes from `docs/PRD.md`. Names of paths and fields come from the backend's `openapi/openapi.json`. That repo is private; a local copy may sit in `design-reference/_backend/`, which git ignores. Never commit it here.

## Goals / Non-Goals

**Goals:** the chosen drawings with real data, on desktop and phone, with all four states.

**Non-Goals:** features the PRD does not have; see "Not planned" in `docs/planning/missing-apis.md`.

## Decisions

### Look

- Match the chosen drawing, except where the instruction or R1 to R13 differ.
- Page content is at most 1400px wide. This also holds for dashboards, lists and maps.
- Nothing is naked: titles, descriptions, fields, buttons and actions sit on a panel, usually white, never directly on the grey page.
- Buttons are pills. Main actions use the primary token, also where a drawing shows black. Black stays for selected items such as a tab, chip, menu row or chosen card.
- Only theme tokens from `src/app/globals.css`; no colour, shadow or radius of our own.
- Modals, drawers and steps use the shared motion; reduced motion turns it off.
- Use the better-ui, impeccable and frontend-design skills on every UI task. They polish spacing, type and states; they do not change the chosen layout. If a skill is not installed, follow the patterns in `ui-references.md` by hand.

### Components

Always the shared ones from the table in `AGENTS.md`. Inside a data section the order is: error (`ErrorState`, `AccessDenied`), `CustomSuspense`, `NoResultFoundWrapper`, rows. A flow with more than one step or a result page is a `MultipageModal`; a short form or a detail is a `Drawer`.

### Data

- `apiClient` → service → hook → component. Reads run in the browser; independent reads start together. List filters, search and page live in the address.
- The company comes from the session. Query keys hold company and role, and the cache is cleared when either changes.
- Money stays a decimal string. The UI owns labels and the time zone (Asia/Dhaka).

### Errors

| Status | What the UI does |
|---|---|
| 401 | Login page with a way back |
| 403 | `AccessDenied` on a page; the message in a toast for an action |
| 404 | "This does not exist" with a link to the list |
| 409 | The server's message beside the button, and the record is read again |
| 422 | Each field shows its message, the input stays |
| 429 | Wait for `Retry-After` |
| 5xx, no connection | `ErrorState` with Try again, only in the area that failed |

A screen file only lists what differs from this.

### Decisions of this change

- A new sales order stays a full page.
- The chart "Invoices by day" stands above the invoice list, not on the opened invoice.
- A payment opens as a wide dialog over the page it came from (1.3).
- A failed delivery is saved first; a new attempt is a second step that only owner and manager can take.
- Stock goes down when goods leave, not when they are packed.

### Corrections to the older plan text

The API was compared with `openapi.json` on 2026-12-25.

| The older text said | What is true |
|---|---|
| "No business endpoint is built", "runs on `mock-data/`" | The backend offers 85 endpoints. Mock data stays a switch for development only |
| `GET /invoices` is only proposed | It exists; it has no payment state yet (API-14-1) |
| `GET /sales-orders/{id}/invoices`, `GET /invoices/{id}/pdf` | Not offered. `GET /sales-orders/{id}` lists the invoices; the browser prints and saves the PDF |
| `delivery_failed` is not an order status | `DELIVERY_FAILED` and `RETURNED` are order statuses in openapi.json |
| Delivery statuses with `OUT_FOR_DELIVERY` | A delivery is `ASSIGNED`, `OUT`, `DELIVERED`, `PARTLY_DELIVERED` or `FAILED`; `OUT_FOR_DELIVERY` is a status of the order |
| `POST /sales-orders/{id}/reduce` | API-13-2 |
| `POST /pick-lines/{id}/missing` | API-15-1 and API-15-2 |
| Delivery `return`, `override`, `reissue-code` | API-15-5, API-15-4 and API-15-3 |
| `GET /collections`, hand-in, reverse | API-17-1, API-14-3 and API-14-2 |
| `/returns`, `/quarantine` | API-16-5 and API-16-4 |
| The shop ledger uses cursor paging | `GET /shops/{id}/payments` is one answer |

## Missing APIs

Check openapi.json first. If the endpoint is still missing, build that entry of `docs/planning/missing-apis.md` in the backend repo, update openapi.json, then connect the UI. Until then the UI does what the entry says. No fake data in production.

| Gap | What | Screens |
|---|---|---|
| API-13-1 | Open and unpaid sales orders | 13.1 |
| API-7-1 | Products of one category | 13.2 |
| API-13-2 | Reduce a pending sales order | 13.3, 13.4 |
| API-14-1 | Payment state on the invoice list | 14.1, 14.2 |
| API-14-2 | Correct a wrong payment | 14.4 |
| API-14-3 | Confirm money handed in | 14.4 |
| API-16-5 | Record goods that a shop returns | 14.4, 16.3 |
| API-15-1 | Say that goods are missing on the shelf | 15.3 |
| API-15-2 | Solve a missing pick line | 15.3 |
| API-15-3 | Tracking link and delivery code | 15.6, 15.7 |
| API-15-4 | Part of the goods, the code and the manager's override | 15.8 |
| API-15-5 | Bring a failed delivery back | 15.9 |
| API-16-4 | Decide about goods in quarantine | 16.3 |

## Risks / Trade-offs

- [The backend changes a name] → `openapi.json` wins; fix the screen file in the same change.
- [A gap is built differently] → update the entry and the screen file before the UI.
- [Earlier screens exist already] → replace them; do not keep two versions of a page.
