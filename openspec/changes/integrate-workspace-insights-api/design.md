## Context

The owner chose one drawing for each of the 99 screens. This change builds the screens below. Each file holds the full plan of its screens: option, drawing, instruction, layout, phone, components, API fields and states.

- [Module 4. Team and access](screens/04-team-and-access.md): 4.1, 4.2, 4.3, 4.4
- [Module 5. Settings, plan and help](screens/05-settings-plan-and-help.md): 5.1, 5.2, 5.3
- [Module 17. Dashboards, tasks and reports](screens/17-dashboards-tasks-and-reports.md): 17.1, 17.2, 17.3, 17.4, 17.5, 17.6, 17.7, 17.8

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

- The dashboards of owner and manager share one structure; staff have their own.
- Cards on My tasks move only inside their own column; their order stays on the device.
- No download button on reports; the PRD does not ask for a file.
- The assistant is a drawer over any page; its answers never change data.

### Corrections to the older plan text

The API was compared with `openapi.json` on 2026-12-25.

| The older text said | What is true |
|---|---|
| "No business endpoint is built", "runs on `mock-data/`" | The backend offers 85 endpoints. Mock data stays a switch for development only |
| `GET /dashboard/sales` for a sales rep | One endpoint for all roles: `GET /dashboard`; staff get `counts.myOpenSalesOrders` and `openOrders` |
| `GET /members/{id}`, `PATCH /members/{id}`, deactivate, reactivate, cancel invitation | Only `GET /members`, `POST /members/invitations` and `.../resend` exist. The rest is API-4-1 |
| `GET/PATCH /company/settings` | API-5-1 |
| `GET /subscription`, `POST /subscription/change-plan` | API-5-2 and API-5-3 |
| `GET /alerts`, `GET /reports`, `GET /activities`, `/assistant/*` | API-17-2, API-17-3, API-17-4 and API-17-5 |
| `/problem-reports` | API-5-4 |

## Missing APIs

Check openapi.json first. If the endpoint is still missing, build that entry of `docs/planning/missing-apis.md` in the backend repo, update openapi.json, then connect the UI. Until then the UI does what the entry says. No fake data in production.

| Gap | What | Screens |
|---|---|---|
| API-4-1 | Change or stop a member's access | 4.1, 4.4 |
| API-5-1 | Read and change the company | 5.1 |
| API-5-2 | Read the subscription | 5.2 |
| API-5-3 | List the plans and choose one | 5.2 |
| API-5-4 | Report a problem and read the answers | 5.3 |
| API-17-1 | Money that staff still have to hand in | 17.3 |
| API-16-3 | Stock counts | 17.4 |
| API-17-2 | Alerts | 17.5 |
| API-17-3 | Reports | 17.6 |
| API-17-4 | Who changed what | 17.7 |
| API-17-5 | AI assistant | 17.8 |

## Risks / Trade-offs

- [The backend changes a name] → `openapi.json` wins; fix the screen file in the same change.
- [A gap is built differently] → update the entry and the screen file before the UI.
- [Earlier screens exist already] → replace them; do not keep two versions of a page.
