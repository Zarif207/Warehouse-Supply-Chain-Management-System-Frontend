# Module 8. Suppliers

Screens in this change: 8.1, 8.2, 8.3, 8.4. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 8.1 Suppliers

| | |
|---|---|
| Chosen option | 3. Cards |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/01-suppliers/sheet.png) `design-reference/draft/04-suppliers/01-suppliers/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/suppliers` (existing) |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Header panel: "Suppliers" and "New supplier"
2. Strip: chips All, We owe, Use the portal, By phone; search
3. Cards in four columns: letters, pill (Uses the portal, Invited, By phone), name, contact and city, number of products, "We owe"
4. Quiet line at the end for suppliers that are not used now

**Phone:** One card per row with a call button.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /suppliers` | `id`, `name`, `contactPerson`, `phone`, `city`, `due`, `portalStatus`, `productCount`, `isActive`, `owing`, `access`, `search`, `page` | cards and chips |

**States**

- Loading: Eight card skeletons
- Empty: "No suppliers yet. Add the first one to order goods."
- Error: ErrorState in the list
- No permission: Staff: AccessDenied

**Patterns:** UI-01 Page header panel, UI-02 Toolbar strip, UI-05 Status pill, UI-06 Buttons, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-23 Drawings of goods and places, UI-27 Motion

**Icons (lucide-react):** `Plus`, `Phone`, `Search`

**Added by plan**

- Call button on the card (the drawing says "a call is one tap away")

**Left out of the drawing**

- Which products a supplier sells: the card shows up to four neutral packs and "+N" from `productCount`; the names are on 8.3

## 8.2 New supplier

| | |
|---|---|
| Chosen option | 3. Quick panel |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/02-new-supplier/sheet.png) `design-reference/draft/04-suppliers/02-new-supplier/sheet.png` |
| Owner's instruction | Opens as a drawer from the right side |
| Route | `/workspace/[companySlug]/suppliers` |
| Opens as | drawer from the right |
| Who | Owner, Manager |
| Missing APIs | None |

**Layout, top to bottom**

1. Title "New supplier", "A name and a phone number are enough"
2. Company name, Phone
3. Part "More, if you know it" that opens and closes: contact person, city, address, email ("Needed to invite them to the portal"), delivery days, payment days
4. Footer: "Save and add another", "Save supplier"

**Phone:** Full width; phone field opens the number keyboard.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /suppliers` | `name`, `contactPerson`, `phone`, `email`, `address`, `city`, `leadTimeDays`, `paymentTermsDays`, `id` | save |

**States**

- Loading: The button shows progress
- Empty: Cursor in the name
- Error: 409 under the name: "You already have Fresh Foods"
- No permission: Staff do not see the button

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-08 Drawer, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `ChevronDown`

## 8.3 Supplier detail

| | |
|---|---|
| Chosen option | 3. Promises on a time line |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/03-supplier-detail/sheet.png) `design-reference/draft/04-suppliers/03-supplier-detail/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/suppliers/[supplierId]` (existing) |
| Opens as | page |
| Who | Owner, Manager |
| Missing APIs | API-8-2 |

**Layout, top to bottom**

1. Header panel: name, pill, "Call Rahim" and "New order"; Invite to the portal when not invited (owner)
2. Panel "Does Fresh Foods keep its word?": one bar per order from the day it was sent to the day it came, with the wanted day and today marked; green arrived, blue promised, grey no answer, red declined
3. Four cards: We owe with the day to pay, Arrived broken, Said no, Contact
4. Panel "They sell us": products with buying price
5. Drawer behind "We owe": bills, payments, debit notes and "Record payment"

**Phone:** Cards first; each order is a card with its dates in words instead of a bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /suppliers/{id}` | `name`, `contactPerson`, `phone`, `email`, `address`, `city`, `leadTimeDays`, `paymentTermsDays`, `due`, `portalStatus`, `openPurchaseOrders`, `totalPaid`, `products.name`, `products.sku`, `products.buyingPrice` | head, cards, products |
| `GET /purchase-orders` | `supplierId`, `id`, `poNumber`, `status`, `sentAt`, `respondedAt`, `requestedDeliveryDate`, `promisedDeliveryDate`, `closedAt`, `declineReason`, `piecesOrdered`, `totalAmount`, `lateDays` | bars |
| `GET /purchase-orders/{id}` | `receipts.receivedAt`, `receipts.items.quantityDamaged`, `items.quantityGood` | day of arrival and broken pieces, for the four orders drawn |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-8-2 Payments to a supplier: payments, debit notes, day to pay

**States**

- Loading: Name first, bars and cards as skeletons
- Empty: "You have not ordered from Fresh Foods yet"
- Error: Bars and facts fail apart
- No permission: 404 for an unknown supplier; staff: AccessDenied

**Patterns:** UI-01 Page header panel, UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-08 Drawer, UI-15 Facts, UI-20 Chart, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Phone`, `Plus`, `Send`, `Banknote`

**Added by plan**

- "They sell us" and email and address in the contact card (from option 4)
- Record payment drawer (PRD: the owner or manager records payments to the supplier)

## 8.4 Invite a supplier to the portal

| | |
|---|---|
| Chosen option | 1. Small dialog |
| Drawing | [sheet.png](../../../../design-reference/draft/04-suppliers/04-invite-supplier/sheet.png) `design-reference/draft/04-suppliers/04-invite-supplier/sheet.png` |
| Owner's instruction | Opens as a multi-page modal (MultipageModal) |
| Route | `/workspace/[companySlug]/suppliers/[supplierId]` |
| Opens as | multi-page modal |
| Who | Owner |
| Missing APIs | API-8-1 |

**Layout, top to bottom**

1. Page 1: "Invite Fresh Foods", "Rahim can then answer your orders online"
2. Email, "The invitation works only for this address"
3. Box "They will see": three lines with a tick, two with a cross
4. "Works for 7 days"; buttons Not now, Send invitation
5. Page 2, result: "Sent to orders@…", works until, the link with Copy, WhatsApp and text message, "Until Rahim accepts, you still record the answers by phone."

**Phone:** Full screen; share through the phone.

**Shared components:** `MultipageModal`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /suppliers/{id}` | `email`, `contactPerson`, `phone`, `portalStatus` | fills page 1 |
| `POST /suppliers/{id}/invitations` | `email`, `expiresAt`, `inviteUrl`, `status` | send; the same call sends again |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-8-1 Email address on a supplier invitation: typing or changing the address

**States**

- Loading: Send shows progress
- Empty: No saved address: "Fresh Foods has no email yet", Send is off (409 from the server) until API-8-1 exists; the answer is then recorded by phone (10.5)
- Error: 409: "Fresh Foods already uses the portal"; other errors on the error page with Try again
- No permission: Managers do not see the button

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-10 Short question, UI-11 Steps and result page, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Check`, `X`, `Copy`, `MessageCircle`, `MessageSquare`

**Added by plan**

- Page 2 with the link (from option 3)

**Left out of the drawing**

- QR code
