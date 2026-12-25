# Open questions

I did not stop to ask. Each line is a question I met while drawing, and the option I took. Change any of them later by naming the screen ID.

**57 questions.** A ⚠ marks something the screen needs that no endpoint in `openapi/openapi.json` provides.

## Inputs and the whole run

| Screen | Question | What I drew |
|---|---|---|
| ALL | `_backend/` was not on any frontend branch. | Read `docs/business-flow.md`, `docs/PRD.md` and `openapi/openapi.json` from the backend repository, branch `dev`, read only. Nothing from it is copied here. |
| ALL | `design-reference/brand.md` did not exist. | Wrote it from `.ai/rules/design-system.md`, `.ai/PROJECT-CHOICES.md` and `src/app/globals.css`. Please check it: it is my reading of the brand, not yours. |
| ALL | `design-reference/hero/v1/` did not exist. | Used the home page hero on `development` as the visual reference: ink surface with a dot grid, one pink accent, white floating cards, flat isometric drawings. |
| ALL | The worked example has one product, one supplier and one shop. Lists need more rows. | The worked example always leads. Every other row comes from `mock-data/records`, which describes the same company, City Traders. |
| ALL | `mock-data` also has a PO-1071, an SO-5531, a credit limit of BDT 10,000 for Karim Store and an approval limit of BDT 50,000 for Sadia. The worked example says otherwise. | The worked example wins everywhere: PO-1071 is Fresh Foods for BDT 5,000, Karim Store has a limit of BDT 5,000 and Sadia approves up to BDT 3,000. |
| ALL | Order numbers in the example do not follow the dates in `mock-data` (SO-5531 sits next to SO-5607). | Kept both, because the numbers are the brief’s own. Treat them as sample data. |
| ALL | The business flow never names the owner. | Used “Shakil”, the owner in `mock-data`. |
| ALL | The brief counts nine public pages; `development` has ten. | Counted ten in the manifest. `/`, `/contact`, `/features` and `/pricing` are marketing pages with no flow, so they are not drafted. |
| ALL | The frontend `docs/PRD.md` is version 1.0 and differs from the backend PRD. | Followed the backend PRD and business flow, as the brief asks. |
| ALL | The business flow has no sales representative role, but the contract still returns `isSalesRep`, `canAddShops` and `assignedSr`. | No separate sales role is drawn. Staff enter orders; the two switches appear on the member access screen because the contract has them. |
| ALL | The Bangla names and labels have no approved translation. | Everything is in English. |

## _shell

| Screen | Question | What I drew |
|---|---|---|
| SH-0 | Does the menu show counts next to each page? | yes for tasks and for lists that wait for a person, no elsewhere. |
| SH-0 | The plan card needs the trial end date, and there is no endpoint for an owner to read the subscription. | drawn, and logged as a gap under CO-16. |
| SH-1 | Lists in the contract are paged with `page` and `limit`. Endless scrolling would need the same endpoint used differently. | page controls. |
| SH-2 | Real-time SKU check has no endpoint; a duplicate is only known after saving (409). | the error shows under the field after Save. |
| SH-3 | Can a person ask for access in the app? There is no endpoint for that. | a message to copy, or a way back to their tasks. No request button. |

## 01-company

| Screen | Question | What I drew |
|---|---|---|
| CO-01 | Today’s register page asks for a company name that nothing saves, and not for the person’s name, which the API needs. | asked for the name and left the company to CO-06. |
| CO-01 | Google sign-in is planned for later (P1) and is not in the contract. | not drawn. |
| CO-02 | Variation 3 checks by itself whether the email is confirmed. `GET /auth/get-session` cannot tell before login, so ⚠ no endpoint covers live checking from another device. | drawn as an option. Without it, the page waits for the person to press Log in. |
| CO-02 | How long is a link valid? The flow does not say. | the page never prints a number of hours. |
| CO-02 | The API answers a resend the same way for an unknown address. | the page says “if this address has an account” only in the resend message. |
| CO-03 | A session lasts 7 days. Does “Keep me logged in” off end it when the browser closes? | yes, that is what `rememberMe: false` does. |
| CO-03 | Is remembering names on a shared computer acceptable for privacy? | drawn as an option, names only and stored on the device. |
| CO-04 | How long does the reset link work? The flow does not say. | the page says “works once” and gives no time. |
| CO-04 | A person who lost their mailbox has no path in the flows. | told them to ask the owner for a new invitation. An owner in that position must write to support. |
| CO-05 | Variation 3 shows the name and email of the account. The reset token does not return them, so ⚠ no endpoint provides this. | drawn. Without it, that line goes away. |
| CO-05 | Does a new password log out other devices? The flow does not say. | variation 4 says so, because it is the safer behaviour. |
| CO-06 | The company’s own email is planned (P1), but `POST /companies` has no such field. | not drawn here. It appears in CO-15 and is marked there. |
| CO-06 | The web address in variation 4 is made by the server (`slug`) and is known only after creation. | drawn as a preview made from the name on the page. |
| CO-07 | Several calls must succeed one after another. There is no single call for the whole layout. | the page keeps what was made and continues from there. |
| CO-07 | The shelf labels in variation 4 are drawn on the page from the shelf code. The contract has no label or print call. | no endpoint is needed: the page prints them itself. |
| CO-08 | The trial end date is not readable after the company is made. ⚠ no endpoint. | drawn, because an owner needs it. It needs a subscription read. |
| CO-08 | Importing opening stock is planned (P1) and has no endpoint. | linked in variation 2, drawn in CO-17. |
| CO-09 | Meghna Distributors and Surma Trading come from `mock-data`. The worked example has only one company. | used them, because this screen needs more than one. |
| CO-09 | Should a person with two companies always see this page after login, or go straight to the last one? | drew both: variations 1 to 3 ask, variation 4 does not. |
| CO-10 | What Jamal “can do” in variation 3 comes from the role, not from the API. | written as fixed text for each role. |
| CO-10 | The contract also returns `isSalesRep` and `canAddShops`, which the business flow has dropped. | left them out of the list. |
| CO-11 | Today’s dialog still has “takes sales orders” and “adds shops” switches. The flow says they must go, and the request has no such fields. | removed them. |
| CO-11 | Is there a limit on people during the trial? The contract does not return it here. | the refusal message from the server is shown as it is. |
| CO-12 | “Email sent” is known only as far as the server accepted it. The contract returns no delivery status. | the page never says “delivered”. |
| CO-12 | The flow calls the page `/invitation`, the link in `mock-data` uses `/invite`. | drawn with `/invite?token=`. CO-13 lives at the existing `/invitation` route. |
| CO-13 | The lookup does not return the role or the warehouse, so a person cannot see what they will be before accepting. ⚠ no endpoint. | left both out. |
| CO-13 | A new person has to confirm the email before accepting, although the link already proves the address. | followed AUTH-2: the email is confirmed first. |
| CO-14 | ⚠ no endpoint saves a change of role, warehouse, limit or status (TEAM-7 and TEAM-8 are P1). | drawn in full, because the owner needs it as soon as someone leaves. |
| CO-14 | What happens to open tasks and collected cash when a person leaves? The flow does not say. | variation 4 asks for both to be settled first. |
| CO-14 | Does a higher limit release orders that already wait for the owner? | no, they stay with the owner. |
| CO-15 | ⚠ no endpoint reads or saves the company after creation. The flow lists address, phone and email as P1. | drawn in full. |
| CO-15 | Do old invoices change when the address changes? | no, variation 2 says they keep the old details. |
| CO-15 | Closing a company is in no flow. | variation 4 draws it as a request to the platform team, not as a button that deletes. |
| CO-16 | ⚠ no endpoint gives the owner their subscription, limits or the plans, and none changes a plan. | drawn from the seeded plans in the backend’s sample data: Starter BDT 500, Business BDT 1,500. |
| CO-16 | How is a plan paid for? The contract names STRIPE and SSLCOMMERZ as providers, the flow says P2. | stopped at “Choose”, no payment form is drawn. |
| CO-16 | Which plan applies during the trial? | the limits of Business, as the platform data shows for trial companies. |
| CO-17 | ⚠ no endpoint saves opening stock or dues (INV-6 is P1). | drawn, because without it no first number is right. |
| CO-17 | After the first sales, may opening stock still be changed? | no. A stock count (WS-18) corrects it. |
| CO-17 | Can opening stock go straight to a shelf without a receipt? | yes, as a movement of type OPENING. |
| CO-18 | ⚠ no endpoint creates or lists problem reports (P2 in the flow). | drawn from the fields in the backend’s sample data: subject, page, status and replies. |
| CO-18 | Where do help articles come from? | fixed text in the app, no content system. |
