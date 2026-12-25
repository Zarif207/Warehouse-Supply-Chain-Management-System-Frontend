## Context

The owner chose one drawing for each of the 99 screens. This change builds the screens below. Each file holds the full plan of its screens: option, drawing, instruction, layout, phone, components, API fields and states.

- [Module 18. Supplier portal](screens/18-supplier-portal.md): 18.1, 18.2, 18.3, 18.4, 18.5, 18.6
- [Module 19. StockFlow admin](screens/19-stockflow-admin.md): 19.1, 19.2, 19.3, 19.4, 19.5, 19.8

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

- The platform dashboard is white with totals and growth on top, houses below.
- A company opens as a drawer over the list.
- The two buttons on the receipt become one: print also saves the PDF.
- Subscriptions and system health get their own routes.

### Corrections to the older plan text

The API was compared with `openapi.json` on 2026-12-25.

| The older text said | What is true |
|---|---|
| "No business endpoint is built", "runs on `mock-data/`" | The backend offers 85 endpoints. Mock data stays a switch for development only |
| `GET /platform/companies/{id}` | Not offered and not needed: the list row holds every fact |
| Suspend and reactivate a company | API-19-1 |
| `GET/PATCH /platform/plans` | API-5-3 and API-19-2 |
| `GET/PATCH /platform/settings` | API-19-5 |
| `GET /platform/health` | `GET /health/live` and `GET /health/ready`, without `/api/v1` |
| `GET /portal/companies` | `supplierCompanies` of `GET /me`, then `POST /me/switch-company` |
| `GET /portal/payables` | `due` of `GET /portal/dashboard`; payments are API-18-2 |
| `PATCH .../promised-date` exists | API-18-1 |
| `GET /plans` exists for the public pricing page | API-5-3 |
| `GET /tracking/{token}` exists without a page | Neither the endpoint nor a chosen screen exists; see "In the PRD, but on no chosen screen" |

## Missing APIs

Check openapi.json first. If the endpoint is still missing, build that entry of `docs/planning/missing-apis.md` in the backend repo, update openapi.json, then connect the UI. Until then the UI does what the entry says. No fake data in production.

| Gap | What | Screens |
|---|---|---|
| API-18-1 | Supplier changes the delivery date | 18.3, 18.4 |
| API-18-2 | What the company paid the supplier | 18.6 |
| API-19-4 | Problem reports of all companies | 19.1 |
| API-19-1 | Suspend and reactivate a company | 19.3 |
| API-5-3 | List the plans and choose one | 19.4 |
| API-19-2 | Change a plan | 19.4 |
| API-19-3 | Dates of the current plan | 19.5 |
| API-19-5 | Daily limit for the assistant | 19.8 |

## Risks / Trade-offs

- [The backend changes a name] → `openapi.json` wins; fix the screen file in the same change.
- [A gap is built differently] → update the entry and the screen file before the UI.
- [Earlier screens exist already] → replace them; do not keep two versions of a page.
