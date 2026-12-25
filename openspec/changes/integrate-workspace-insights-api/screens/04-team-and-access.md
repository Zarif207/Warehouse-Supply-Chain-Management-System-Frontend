# Module 4. Team and access

Screens in this change: 4.1, 4.2, 4.3, 4.4. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 4.1 Team members

| | |
|---|---|
| Chosen option | 3. List and profile |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/10-team-members/sheet.png) `design-reference/draft/01-company/10-team-members/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/employees` (existing) |
| Opens as | page |
| Who | Owner; Manager reads only |
| Missing APIs | API-4-1 |

**Layout, top to bottom**

1. Header panel: "Team" and "Invite someone"
2. Left panel (about 400px): search, then people with avatar, role and warehouse, last active or the pill Invited or Expired
3. Right panel: avatar, name, pill, email, "Change access"
4. Three small boxes: open tasks, cash to hand over, last active
5. Facts: role, works in, approves purchase orders
6. "What Jamal can do" as a short list by role

**Phone:** List first; a person opens as its own view with a back button.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /members` | `id`, `name`, `email`, `role`, `status`, `canApprovePo`, `approvalLimitAmount`, `isSalesRep`, `canAddShops`, `warehouses`, `lastActiveAt`, `openTasks`, `uncollectedCash`, `invitation.status`, `invitation.expiresAt`, `search`, `page` | both panels |
| `POST /members/invitations/{id}/resend` | `inviteUrl` | Resend, opens 4.3 |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-4-1 Change or stop a member's access: Change access (opens 4.4)

**States**

- Loading: Ten row skeletons and a profile skeleton
- Empty: Only the owner: "Invite your first person" with the two roles explained
- Error: ErrorState in the panel that failed
- No permission: Staff: AccessDenied. A manager sees no Invite, Resend or Change access

**Patterns:** UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-14 List beside detail, UI-15 Facts, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `UserPlus`, `Search`, `Check`

## 4.2 Invite a team member

| | |
|---|---|
| Chosen option | 1. One dialog |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/11-invite-member/sheet.png) `design-reference/draft/01-company/11-invite-member/sheet.png` |
| Owner's instruction | Opens as a dialog. |
| Route | `/workspace/[companySlug]/employees` |
| Opens as | dialog |
| Who | Owner |
| Missing APIs | None |

**Layout, top to bottom**

1. Title "Invite someone" and "They get an email with a link that works for 7 days."
2. Name and Email
3. Role as two cards: Manager, Warehouse staff
4. "Works in, at least one": one card per warehouse
5. For a manager: switch "Can approve purchase orders" with "Up to BDT"
6. Footer: Cancel, Send invitation

**Phone:** The dialog fills the screen, role cards under each other.

**Shared components:** `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /members/invitations` | `name`, `email`, `role`, `warehouseIds`, `canApprovePo`, `approvalLimitAmount`, `inviteUrl`, `invitation.expiresAt` | send |
| `GET /warehouses` | `id`, `name`, `code` | Works in |

**States**

- Loading: Send shows progress; warehouses are skeleton cards
- Empty: The only warehouse is already chosen
- Error: 409 under Email: already in the team; 403 or 422 for the limit of the plan on top of the form
- No permission: The button on 4.1 is not shown

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-11 Steps and result page, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `UserPlus`

## 4.3 Invitation link and resend

| | |
|---|---|
| Chosen option | 1. Success dialog with the link |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/12-invitation-link/sheet.png) `design-reference/draft/01-company/12-invitation-link/sheet.png` |
| Owner's instruction | Opens as a dialog. Polish it again; do not copy the drawing as it is. |
| Route | `/workspace/[companySlug]/employees` |
| Opens as | dialog (result page of 4.2, and after Resend) |
| Who | Owner |
| Missing APIs | None |

**Layout, top to bottom**

1. Green mark and "Jamal is invited"
2. One line: an email is on its way; send this link yourself if it does not arrive
3. The link in one field with "Copy link" inside the same box
4. Quiet row: WhatsApp and Text message open the app of the device
5. Line: works until the date; the link shows only once, a new one can be made
6. Button "Done" at full width

**Phone:** Link and button under each other, share through the phone.

**Shared components:** `MultipageModal`, `BaseButton`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /members/invitations` | `inviteUrl`, `invitation.expiresAt`, `name`, `email` | link after inviting |
| `POST /members/invitations/{id}/resend` | `inviteUrl`, `invitation.expiresAt` | new link |

**States**

- Loading: After Resend the link line is a skeleton
- Empty: Opened without a link: "The link was shown once" and "Make a new one"
- Error: 409 on Resend: the person has joined, the list is read again
- No permission: Owner only

**Patterns:** UI-06 Buttons, UI-11 Steps and result page, UI-12 Toast, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Copy`, `Check`, `MessageCircle`, `MessageSquare`

**Added by plan**

- Polish as asked: the yellow warning box becomes one quiet line, the three tiles become one row

## 4.4 Member access and roles

| | |
|---|---|
| Chosen option | 1. Side panel on the team list |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/14-member-access/sheet.png) `design-reference/draft/01-company/14-member-access/sheet.png` |
| Owner's instruction | Opens as a drawer. |
| Route | `/workspace/[companySlug]/employees` |
| Opens as | drawer |
| Who | Owner |
| Missing APIs | API-4-1 |

**Layout, top to bottom**

1. Header: avatar, name, pill, email
2. Role as two cards
3. Works in: one card per warehouse
4. Manager: switch "Can approve purchase orders" with "Up to BDT"
5. Staff: switches "Takes sales orders" and "Can add shops"
6. Quiet box "Stop access": the person is logged out, old records keep the name; opens a short question
7. Footer: Cancel, Save access

**Phone:** Full width, footer fixed.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /members` | `role`, `warehouses`, `canApprovePo`, `approvalLimitAmount`, `isSalesRep`, `canAddShops`, `status`, `openTasks`, `uncollectedCash` | current values |
| `GET /warehouses` | `id`, `name`, `code` | Works in |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-4-1 Change or stop a member's access: Save access, Stop access, Give access again

**States**

- Loading: Name at once, fields as skeletons
- Empty: Not possible
- Error: The reason stands on top, the values stay
- No permission: Owner only; the owner’s own access cannot be opened

**Patterns:** UI-06 Buttons, UI-08 Drawer, UI-10 Short question, UI-17 Choice cards and toggles, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `ShieldOff`

**Added by plan**

- Question before stopping access, with open tasks and cash not handed in (facts from option 4)
- Two switches for staff, from the PRD table of permissions
