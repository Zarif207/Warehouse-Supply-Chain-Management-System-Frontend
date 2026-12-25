# Module 9. Shops

Screens in this change: 9.1, 9.2, 9.3, 9.4. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 9.1 Shops and dues

| | |
|---|---|
| Chosen option | 3. Credit rings |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/01-shops/sheet.png) `design-reference/draft/05-shops/01-shops/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/customers` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "Shops" and "New shop"
2. Strip: chips All, Owe money, Late, Over the limit; search
3. Cards in four columns: ring around the letters that shows the used part of the credit limit, name, contact and area, "Owes" and "Can still buy"
4. Legend: credit in use; in use and a bill is late

**Phone:** One card per row, ring at the left, two numbers at the right.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /shops` | `id`, `name`, `contactPerson`, `phone`, `area`, `creditLimit`, `due`, `balance`, `oldestUnpaidDays`, `isOverdue`, `dues`, `search`, `sortBy`, `page` | cards and chips |

**States**

- Loading: Eight card skeletons with a round block
- Empty: "No shops yet. Add the first shop to take an order."
- Error: ErrorState in the list
- No permission: Every company role may open it; staff see the shops of their warehouses

**Patterns:** UI-01 Page header panel, UI-02 Toolbar strip, UI-06 Buttons, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Search`

**Added by plan**

- Chip "Over the limit" (the API has it)

**Left out of the drawing**

- Chip "Room to sell"

## 9.2 New shop

| | |
|---|---|
| Chosen option | 2. Shop front |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/02-new-shop/sheet.png) `design-reference/draft/05-shops/02-new-shop/sheet.png` |
| Owner's instruction | Not a page: "New shop" on the shop list opens a drawer from the right side. The shop front drawing (Karim Store) sits at the top of the drawer, the form fields below it. |
| Route | `/workspace/[companySlug]/customers` |
| Opens as | drawer from the right |
| Who | Owner, Manager; every Staff member (`memberships.permissions.canAddShops` of `GET /me` is true for all staff) |
| Missing APIs | None |

**Layout, top to bottom**

1. Shop front drawing at the top of the drawer; the typed name lands on the sign, the address below it
2. Shop name; contact person and phone; area and address; email; home warehouse
3. For owner and manager: sold by, credit limit, days to pay
4. For staff: "This shop will be yours. Your manager sets its credit limit."
5. Footer: Cancel, Save shop

**Phone:** The drawing is lower (160px) and scrolls away with the form.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /shops` | `name`, `contactPerson`, `phone`, `email`, `area`, `address`, `homeWarehouseId`, `assignedStaffMemberId`, `creditLimit`, `paymentTermsDays`, `id` | save |
| `GET /warehouses` | `id`, `name`, `code` | home warehouse |
| `GET /members` | `id`, `name`, `role` | sold by, for owner and manager only |

**States**

- Loading: Selects with skeleton rows
- Empty: The sign says "Shop name"; the only warehouse is filled in
- Error: 409 under the phone: a shop with this number already exists
- No permission: The button is not shown without the permission

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-08 Drawer, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `MapPin`

## 9.3 Shop detail

| | |
|---|---|
| Chosen option | 2. Shop front |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/03-shop-detail/sheet.png) `design-reference/draft/05-shops/03-shop-detail/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/customers/[shopId]` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff of the warehouse |
| Missing APIs | API-9-1 |

**Layout, top to bottom**

1. Soft blue banner: breadcrumb, "Karim Store owes BDT 400", "Pay by Sunday 3 January. Karim answers at …", buttons New order, Record payment, Call; shop front with the name at the right
2. Panel "What happened": time line with open bills, payments, deliveries, and the day the shop was added
3. Side panel "Credit" with "Change": bar in use and limit, time to pay, home warehouse, sold by

**Phone:** Banner without the drawing; buttons in a row of three; Record payment in the bottom bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /shops/{id}` | `name`, `contactPerson`, `phone`, `area`, `address`, `homeWarehouse.name`, `assignedSr.name`, `creditLimit`, `paymentTermsDays`, `due`, `balance`, `isOverdue`, `addedBy.name`, `createdAt` | banner and credit |
| `GET /shops/{id}/payments` | `bills.soNumber`, `bills.dueDate`, `bills.totalAmount`, `bills.amountPaid`, `bills.deliveredAt`, `payments.amount`, `payments.method`, `payments.paidOn`, `payments.receivedBy.name` | time line and the next day to pay |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-9-1 Sales orders of one shop: open orders in the time line

**States**

- Loading: Name first, then banner numbers and time line
- Empty: "No orders yet. Take the first one."
- Error: Time line and credit fail apart
- No permission: 404: "This shop does not exist", also for a shop of another warehouse; staff see no Change

**Patterns:** UI-01 Page header panel, UI-06 Buttons, UI-15 Facts, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Banknote`, `Phone`, `Clock`, `Truck`, `UserRound`, `Pencil`

**Added by plan**

- Link "Bills and payments" to 14.4

## 9.4 Credit limit and payment days

| | |
|---|---|
| Chosen option | 4. Days on a calendar |
| Drawing | [sheet.png](../../../../design-reference/draft/05-shops/04-credit-terms/sheet.png) `design-reference/draft/05-shops/04-credit-terms/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/customers/[shopId]` |
| Opens as | wide dialog over the shop |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Title "Credit for Karim Store"
2. Left: "Pay within 15 days", chips 7, 15, 30 and a number field; a calendar from the day of delivery with the days to pay in soft primary and the last day in primary
3. Labels below: goods arrive, last day to pay, late
4. Right: "Up to BDT 5,000", amount field, chips 0, 5,000, 15,000, 30,000, a bar with what is used and left
5. Line "This counts for new orders."
6. Footer: Cancel, Save credit terms

**Phone:** Limit first, then the calendar with 7 days in a row.

**Shared components:** `MultipageModal`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `PATCH /shops/{id}/credit-terms` | `creditLimit`, `paymentTermsDays` | save, only what changed |
| `GET /shops/{id}` | `name`, `creditLimit`, `paymentTermsDays`, `due` | values of today |

**States**

- Loading: Fields and calendar as skeletons
- Empty: New shop: 0 and 15 days
- Error: 422 under the field: "Write 0 or more"
- No permission: Staff do not see Change

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-10 Short question, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `CalendarDays`

**Added by plan**

- Number field for other day counts beside the chips
