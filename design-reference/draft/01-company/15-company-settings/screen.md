# CO-15 — Company settings
**Group:** 01-company · **Role:** Owner · **Flow:** F3, rules (address, phone, email, P1)
**Existing route:** src/app/(company)/workspace/[companySlug]/settings

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Keep the company’s printed details right.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- Company name: readable from `GET /me` (`company.name`, `company.slug`). Changing it ⚠ no endpoint
- Phone, city, address ⚠ no endpoint after `POST /companies`
- Email ⚠ no endpoint, not even at creation
- Logo ⚠ no endpoint
- Currency and time zone are fixed for every company (BDT, Asia/Dhaka)

## States
- **Empty:** Phone, email and address show “Add” until they are filled in.
- **Loading:** The name shows at once from `/me`; the other fields are grey.
- **Error:** The typed values stay, the reason shows above the form.
- **Permission denied:** Managers and staff do not see Settings in the menu.
- **Role difference:** Owner only.

## The four variations
1. **Label left, fields right** — One card with four rows that explain where each detail is used. Save sits at the top.
2. **With the next invoice** — Fields on the left and the invoice as it will print on the right, so a wrong phone number is noticed at once.
3. **Read first, change one** — A plain list of values with Change on each line and a settings menu beside it. Nobody edits by accident.
4. **Cards that say who sees it** — The form in one card; beside it, who sees these details, and closing the company kept apart.

## Open questions
- ⚠ no endpoint reads or saves the company after creation. The flow lists address, phone and email as P1. **Taken:** drawn in full.
- Do old invoices change when the address changes? **Taken:** no, variation 2 says they keep the old details.
- Closing a company is in no flow. **Taken:** variation 4 draws it as a request to the platform team, not as a button that deletes.
