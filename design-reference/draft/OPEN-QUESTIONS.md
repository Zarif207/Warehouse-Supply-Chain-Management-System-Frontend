# Open questions

I did not stop to ask. Each line is a question I met while drawing, and the option I took. Change any of them later by naming the screen ID.

**125 questions.** A ⚠ marks something the screen needs that no endpoint in `openapi/openapi.json` provides.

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

## 02-warehouse-manager

| Screen | Question | What I drew |
|---|---|---|
| WM-01 | Does a manager see the stock value? The contract returns it to both. | yes, for their own warehouse. |
| WM-01 | The number of warehouses the plan allows has no endpoint for the owner. ⚠ no endpoint. | shown in variations 1 and 2, logged with CO-16. |
| WM-02 | Variation 2 says that a code is free while typing. ⚠ no endpoint checks a code before saving. | drawn from the list of warehouses already loaded. |
| WM-02 | Copying a layout is not in the flow. | offered as an option made from existing calls. |
| WM-03 | A manager cannot read the member list, which is for the owner. ⚠ no endpoint for “people here”. | variation 1 shows names, the others only a count or the manager. |
| WM-04 | ⚠ no endpoint renames, moves or deletes a zone, rack or shelf. WH-5 says a shelf with goods cannot be removed. | only “Remove” of an unsaved rack is drawn. |
| WM-04 | The place on the floor (`gridX`, `gridY`) is required by the contract, but the flow does not ask for it. | variation 2 asks for it, the others put the rack in the next free place. |
| WM-05 | ⚠ no endpoint returns what is on one shelf. | the panel is drawn with product, batch and expiry, because the map is of little use without it. |
| WM-05 | ⚠ no endpoint moves goods between two shelves. | “Move the goods” is drawn in variation 1 only. |
| WM-06 | The list cannot be filtered by category. `GET /products` has no such query. | chips and menu are drawn; the filter would run on the loaded list until the API has it. |
| WM-06 | No upload exists for product pictures. ⚠ no endpoint. | simple pack drawings are used, one for each kind of product. |
| WM-07 | D15: the flow says the form cannot make a category, but the contract has `POST /categories`. | a small “New category” choice is drawn. |
| WM-07 | Is a selling price below the buying price refused? | no, the page only shows the loss in red. |
| WM-07 | A product cannot be changed after saving. ⚠ no endpoint updates a product. | no edit screen exists in this set. WM-08 shows the facts as read-only. |
| WM-08 | ⚠ no endpoint changes a price, a reorder point or stops a product. | no Edit button is drawn. It would sit beside “Order more”. |
| WM-08 | ⚠ no endpoint finds orders by product. | drawn in variation 4 only. |
| WM-08 | After the 10 damaged bottles go back, the order stays PARTLY_RECEIVED (D2). | shown as such. |
| WM-09 | The list has no “pieces received”. | drawn, because half-arrived orders are the ones people look for. |
| WM-09 | The status filter takes one status. | tabs that join two statuses need two calls. |
| WM-10 | ⚠ no endpoint lists the products of one supplier. | variations 1 and 2 need it. `GET /products` returns `mainSupplier`, so the page can filter what it has loaded. |
| WM-10 | The product lookup has no buying price. | the page reads it from the product after choosing. |
| WM-10 | Orders are in pieces; people think in cartons. | variation 3 shows both, the others only pieces. |
| WM-11 | ⚠ no endpoint tells a manager who will approve. | the owner’s name is drawn. “The owner” is the fallback. |
| WM-11 | D22: should the owner get “Create and approve” in one step? | two steps, as the flow says. |
| WM-12 | Quick reasons such as “Too many” are not in the contract. | they only fill the text of `reason`. |
| WM-12 | Can the owner change the number of pieces while approving? | no. Send back and let Sadia change it, as the flow says. |
| WM-13 | The contact person’s name is on the supplier (`contactPerson`), not on the order. | read from `GET /suppliers/{id}`. |
| WM-13 | There is no partial yes (F9). | every variation shows all 100 pieces and never asks for a number. |
| WM-13 | The promised date cannot be changed later (PO-9 is P1). ⚠ no endpoint. | no “change date” is drawn. |
| WM-14 | D2: do the 10 damaged pieces still count as “to come”? The contract keeps them in `quantityOutstanding`. | yes, the order stays PARTLY_RECEIVED until 10 good ones come or it is closed. |
| WM-14 | ⚠ no endpoint records a payment to a supplier. | the page shows what is owed and no Pay button. |
| WM-15 | The dashboard has no “overdue” total, only `shopDue`. | the number of overdue shops is counted from the shop list. |
| WM-15 | Is stock value in or without VAT, and does it include quarantine? | without quarantine, at buying price, as F18 says. |
| WM-16 | The dashboard has no counts for picking, packed or receiving. | they are counted from the lists. One call for all of them would be better. |
| WM-16 | Can an order be confirmed from the list without opening it? | yes, in variation 1, and it opens when stock or credit is a problem. |
| WM-17 | The answer has no totals for the four numbers on top and no reorder level. | totals are added up over all pages; the reorder level comes from `GET /products`. |
| WM-17 | `attention` mixes low and expiring. | the page splits them with the two flags in each row. |
| WM-17 | There is no category filter on this endpoint. | the category chips filter through the product list. |
| WM-18 | The answer does not say for which order pieces are held. | the order is found through `GET /sales-orders`. |
| WM-18 | The movement list has no running total. | the page adds it up from the first movement, so all pages must be loaded for the statement. |
| WM-18 | The Sankey picture works for one batch. | with several batches the person picks one first. |
| WM-19 | There is no date filter and no filter by person or shelf. | the buttons are drawn; they need three more query fields. |
| WM-19 | ⚠ no endpoint for a download. | the Download button waits for one. |
| WM-19 | There are no day totals in the answer. | they are added up from the loaded rows and hidden while the day is not fully loaded. |
| WM-20 | ⚠ no endpoint for a list of batches (P1, INV-4). | drawn from the PRD. It needs a batch list with expiry, free pieces, shelf and value. |
| WM-20 | When is a batch “soon”? | 30 days, the same as `isExpiringSoon` in the demo data. |
| WM-20 | Can expired pieces still be sold by mistake? | no. They never count as free. |
| WM-21 | ⚠ no endpoint to block a batch, to allow it again, or for the list of shops (P1, INV-4). | drawn from the PRD. Movements know the sales order, so the shops can be found. |
| WM-21 | This screen shows the batch after SO-5531 was delivered. | 70 on the shelf, 20 with the shop, 10 sent back: 100. |
| WM-21 | Where is “called” stored? | on the recall, with name and time. It needs a field. |
| WM-22 | ⚠ no endpoint for transfers (P1, INV-7). | drawn from the PRD and the demo records. Only the movements TRANSFER_OUT and TRANSFER_IN are in the contract. |
| WM-22 | The route is a drawing, not a live position. | nothing in the plan tracks a truck. It shows sent and arrived only. |
| WM-22 | Who may send a transfer from the other warehouse? | only its own manager or the owner. |
| WM-23 | ⚠ no endpoint for sales per day, days left and the suggested amount (P2). | numbers come from the demo records. Until then the page can only list low stock. |
| WM-23 | How is the amount found? | sales a day × 30 days + delivery days, minus free and coming, rounded up to cartons. To confirm. |
| WM-23 | A new product has no sales yet. | it says “Not enough sales yet” and suggests nothing. |
| WM-24 | ⚠ no endpoint for an alert list (P1, DASH-6). | the page can be built from the dashboard counts, the inventory and the shop list until there is one. |
| WM-24 | “Remind me tomorrow” needs a place to be stored. | drawn in variation 3 only. |
| WM-24 | There is no late amount in the contract, only `shopDue`. | BDT 111,887 is added up from the 13 late sales orders in the demo data. |
| WM-25 | ⚠ no endpoint for sales per day, best shops, best products, dates or a download. | the dashboard backs the 30-day total, 7 days of pieces, stock value and dues. The rest is added up from the demo records and needs a report endpoint. |
| WM-25 | Which day counts for a sale? | the day it was delivered, as `salesLast30Days` does. |
| WM-25 | Weekly email in variation 2. | ⚠ no endpoint. Drawn as an idea. |
| WM-26 | ⚠ no endpoint for the activity history. | rule 9 says every change keeps who, when and why. Drawn from the demo records; stock changes alone can come from `GET /stock-movements`. |
| WM-26 | Values before and after in variation 4. | only possible if the backend stores both. The credit figures there are an example. |
| WM-26 | How long is it kept? | not in the documents. To decide. |
| WM-27 | ⚠ no endpoint for the assistant (P2). | drawn from section 2.20 and the demo records. |
| WM-27 | May the assistant write anything by itself? | no. It fills in drafts. |
| WM-27 | Variation 3 is a panel, the others are a page. | both can exist together. If only one is built, choose here. |
