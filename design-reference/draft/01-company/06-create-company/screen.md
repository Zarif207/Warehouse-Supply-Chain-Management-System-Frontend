# CO-06 — Create company
**Group:** 01-company · **Role:** Owner · **Flow:** F3, steps 1–3
**Existing route:** src/app/(setup)/workspace/[companySlug]/onboarding

![The four variations](sheet.png)

Setup page. The person has no company yet, so there is no app menu. Drawn with one slim setup header shared by CO-06 and CO-07.

## Purpose
Give the business its own private space and start its 30-day trial.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/companies` | Sends `name`, `address?`, `city?`, `phone?`. Returns `company.slug` and `subscription.trialEndsAt`. |
| GET | `/api/v1/me` | Confirms that the person has no company before showing this page, and is read again after creation. |

## On this screen
- Company name → `name`, the only required field
- Phone, city, address → optional, printed on invoices
- Setup steps: company, warehouse, team, opening stock
- After creation the new company is the active one, and the person continues to CO-07

## States
- **Empty:** The form, with the cursor in the name.
- **Loading:** The button shows progress and stays locked, because a double click may create only one company.
- **Error:** 409 or 422 shows under the name. 503 or 500: “Nothing was saved, try again”, because the company is created in one step or not at all.
- **Permission denied:** Not possible for a logged-in person. Without a session the person goes to CO-03.
- **Role difference:** The person becomes the owner. Invited people never see this page.

## The four variations
1. **One big question** — The whole page is the company name in very large type. Phone and address hide behind one line.
2. **With a live invoice** — Form on the left; on the right an invoice fills in while typing, which shows why the address is worth adding.
3. **The trial on a dark panel** — The left side lists what the 30 days include. The form stays short on white.
4. **Form and what gets made** — A fuller form with the web address under the name, and a list of everything the system creates in one step.

## Open questions
- The company’s own email is planned (P1), but `POST /companies` has no such field. **Taken:** not drawn here. It appears in CO-15 and is marked there.
- The web address in variation 4 is made by the server (`slug`) and is known only after creation. **Taken:** drawn as a preview made from the name on the page.
