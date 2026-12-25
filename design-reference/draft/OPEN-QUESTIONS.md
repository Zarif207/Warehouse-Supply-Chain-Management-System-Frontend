# Open questions

I did not stop to ask. Each line is a question I met while drawing, and the option I took. Change any of them later by naming the screen ID.

**297 questions.** A ⚠ marks something the screen needs that no endpoint in `openapi/openapi.json` provides.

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
| SHELL-0 | Does the menu show counts next to each page? | yes for tasks and for lists that wait for a person, no elsewhere. |
| SHELL-0 | The plan card needs the trial end date, and there is no endpoint for an owner to read the subscription. | drawn, and logged as a gap under CO-16. |
| SHELL-1 | Lists in the contract are paged with `page` and `limit`. Endless scrolling would need the same endpoint used differently. | page controls. |
| SHELL-2 | Real-time SKU check has no endpoint; a duplicate is only known after saving (409). | the error shows under the field after Save. |
| SHELL-3 | Can a person ask for access in the app? There is no endpoint for that. | a message to copy, or a way back to their tasks. No request button. |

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
| WM-18 | Moving goods from shelf to shelf. | ⚠ no endpoint. The contract knows the movement type RELOCATE, but nothing creates it. |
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

## 03-warehouse-staff

| Screen | Question | What I drew |
|---|---|---|
| WS-01 | The contract has no order of importance for tasks. | late first, then deliveries expected today, then orders by wanted day. |
| WS-01 | “Cash you carry” (variation 4) is P1, PAY-7. | ⚠ no endpoint for the total a staff member holds. It could be added up from payments. |
| WS-02 | Putaway is not in the answer of `GET /tasks`. | it is reached from Home and the menu. It should be a task too. |
| WS-02 | “Done today” in variation 3. | ⚠ no endpoint for finished tasks. |
| WS-02 | Is picking assigned to one person? | the contract has `assignedTo` in the demo data only. Every staff member of the warehouse sees every order. |
| WS-03 | Goods arrive without an order. | not possible in the contract. The page has no button for it. |
| WS-03 | May staff see `unitBuyingPrice`? | the page leaves it out. |
| WS-04 | Should the expected number be visible while counting? | yes in these drawings. Hiding it gives an honest count but slows the work. |
| WS-04 | Save for later. | ⚠ no endpoint for a half-finished count. It can be kept on the phone. |
| WS-04 | Same batch number with a different expiry date. | the backend refuses it. The message stands under the date. |
| WS-05 | Photos of the damage. | ⚠ no endpoint. `damageNote` is text only. |
| WS-05 | The four questions of variation 2. | the answer of a receipt has a `checklist`, but the request has no field for it. ⚠ cannot be saved today. |
| WS-05 | Do damaged pieces count as received? (D2) | no. Fresh Foods still has to bring 10. |
| WS-05 | Everything is damaged (D17). | allowed: 0 good and 100 damaged. All go to quarantine. |
| WS-06 | The totals of the receiving area and of quarantine in variation 3. | they come from `GET /dashboard` or `GET /inventory`, not from the receipt. |
| WS-06 | Signature of the driver. | ⚠ no field. It is only a line on the printed page. |
| WS-06 | Can a wrong receipt be changed? | ⚠ no endpoint. A manager would correct it with an adjustment. |
| WS-07 | “Waits since” and the receipt number (variation 1). | ⚠ not in the answer of `GET /putaways`. They can be found in `GET /stock-movements`: the RECEIVE line of the batch has `createdAt` and `referenceNumber`. Or leave them out. |
| WS-07 | Order of the walk. | ⚠ no endpoint. It is drawn by zone and rack, from A to C. |
| WS-07 | What is the suggested shelf based on? | the shelf that already holds the product, else an empty one. |
| WS-08 | How much room does a shelf have? | ⚠ no field in the contract. The page shows how many pieces lie there, not how many fit. |
| WS-08 | Scanning a shelf code. | ⚠ no endpoint finds a shelf by code. The page can compare with the codes from the map. |
| WS-08 | Can quarantine goods be put on a normal shelf? | no. Only a manager can release them (WS-19). |
| WS-09 | Scanning a shelf code or a batch code. | ⚠ no endpoint. Only products can be looked up today. |
| WS-09 | “On shelf” and “held” numbers. | the lookup has only `available`. The rest comes from `GET /inventory/products/{productId}`. |
| WS-09 | Scan many (variation 4). | ⚠ no endpoint for a list of scans. It stays on the phone until a sales order is made. |
| WS-09 | Report damage. | ⚠ no endpoint for staff. |
| WS-10 | Can two people pick the same order? | the contract does not stop it. The page should show who started, but there is no field for that. |
| WS-10 | Picking several orders in one walk (variation 4). | works with the endpoints, one call for each pick line. The app has to keep the pieces of each shop apart. |
| WS-11 | A piece is missing on the shelf (D11). | “Less is there” saves a smaller number, but ⚠ no endpoint to tell the manager or to take another shelf. |
| WS-11 | Taking back a pick. | ⚠ no endpoint to lower a picked number. |
| WS-11 | Does the phone work without network? | `clientScanId` prevents double saving, so scans can wait on the phone. |
| WS-12 | Number of boxes and labels (variation 4). | ⚠ no field in the contract. The label can be printed but the number is not saved. |
| WS-12 | Is scanning every piece required? (D3) | no. `lines` is optional. |
| WS-12 | The order is cancelled after packing (D9). | the invoice exists already. The page does not offer Cancel. |
| WS-13 | May a manager deliver too? | the list shows staff only. |
| WS-13 | Places on a map (variation 4). | ⚠ no coordinates in the contract. Areas are placed by name. |
| WS-13 | Sending a whole plan (variation 3). | one call for each order. ⚠ no endpoint changes the person after assigning. |
| WS-14 | Where is the driver now? | ⚠ no endpoint. The map shows shops, not people. |
| WS-14 | Order of the stops. | ⚠ no field. They are in order of assigning. |
| WS-14 | Coordinates of a shop. | ⚠ not in the contract, only area and address. |
| WS-15 | Who may send goods out? (D6) | the assigned person only. |
| WS-15 | The checklist of variation 1. | ⚠ no endpoint. It only helps and is not saved. |
| WS-15 | Undo after leaving by mistake. | ⚠ no endpoint. That is why variation 4 uses a slider. |
| WS-16 | The six-digit code (variation 3). | P1 in the flows, yet `code` is in the contract. It is drawn in one variation only. |
| WS-16 | A shop takes only a part. | P1 (DEL-8). `lines[].quantityAccepted` exists, the demo accepts all or nothing. |
| WS-16 | Signature (variation 4). | ⚠ no field in the contract. |
| WS-16 | Cash hand-over to the company (D19). | the payment is stored as WITH_COLLECTOR. ⚠ no endpoint to confirm the hand-over. |
| WS-16 | Copy by SMS. | ⚠ no endpoint. |
| WS-17 | The shop never takes the goods (D1). | “Bring it back” is drawn in variations 2 and 3. The answer has `failureOutcome` RETURNED_TO_QUARANTINE, but ⚠ no endpoint sets it. |
| WS-17 | Day of the second try. | ⚠ no field. “Tomorrow” is only a text. |
| WS-17 | May staff start the second try, or only a manager? | both in these drawings. |
| WS-18 | Saving a count, sending it and approving it (INV-8, P1). | ⚠ no endpoint at all. The four drawings show the screen as it should be when the endpoints exist. |
| WS-18 | Should the expected number be hidden? | variation 4 hides it, the others show it. |
| WS-18 | Goods move during a count. | the difference is measured against the number at the start. |
| WS-19 | Deciding: put back, throw away, send back (INV-5, P1). | ⚠ no endpoint. |
| WS-19 | Recording a return from a shop (DEL-7, P1). | ⚠ no endpoint. “Record a return” is drawn but leads nowhere today. |
| WS-19 | Why a piece is in quarantine and from whom. | ⚠ not in the answer of `GET /inventory`. The drawings take it from the receipt and the return. |
| WS-19 | Is the mango juice returned by Karim Store sold again (D12)? | no. It is damaged, so only send back or throw away make sense. |

## 04-suppliers

| Screen | Question | What I drew |
|---|---|---|
| SU-01 | Sorting by debt (variation 2). | ⚠ the contract sorts only by name and date. The page can sort one loaded page itself. |
| SU-01 | The total of all debts. | ⚠ not in the answer. It is the sum of all pages. |
| SU-01 | Products on the card (variations 3 and 4). | the list gives only `productCount`; the products come from `GET /suppliers/{id}`. |
| SU-02 | Changing a supplier later. | ⚠ no endpoint. There is no PATCH for suppliers, so a wrong phone number stays wrong. |
| SU-02 | Switching a supplier off. | ⚠ no endpoint, although `isActive` exists. |
| SU-03 | Due date of the debt (18 January). | worked out from the receiving day and `paymentTermsDays`. ⚠ the contract has no due date for supplier debts. |
| SU-03 | Paying a supplier (RCV-11, P1). | ⚠ no endpoint, so no Pay button is drawn. |
| SU-03 | Pieces on the way for each product (variation 2). | added up from the open orders on the page. |
| SU-04 | Who may invite suppliers (D5)? | the owner only, as in the contract. |
| SU-04 | Changing the email here. | ⚠ no endpoint. The call takes no address and a supplier cannot be edited, so the field shows the saved one. |
| SU-04 | An email for each new order (PO-8, P1). | variation 4 mentions it. ⚠ not in the contract. |
| SU-04 | Sending the invitation again. | the same call is used. The contract does not say what happens to the old link. |
| SU-05 | The page does not know if the address already has a login. | ⚠ the lookup does not say it. Variations 1 and 4 start with login and offer to create one. |
| SU-05 | The name of the other distributor. | Meghna Distributors, one of the companies on the platform. Variation 2 can show it because the person is logged in (`supplierCompanies`). |
| SU-06 | Numbers for the other company in the picker. | ⚠ the contract gives numbers only for the open company, so no badge is drawn on Meghna Distributors. |
| SU-06 | The day City Traders should pay (variation 3). | ⚠ payment days are not in the portal answers. |
| SU-07 | “On the way” (variation 2). | the contract has no status for it. It means accepted and not received. |
| SU-07 | Changing the promised day later (PO-9, P1). | ⚠ no endpoint. |
| SU-08 | A supplier can bring only a part. | there is no partial yes. They say yes, and the rest is closed later (WM-14). |
| SU-08 | The four reasons. | the contract takes free text. The page sends the chosen sentence. |
| SU-08 | Changing the day after saying yes (PO-9, P1). | ⚠ no endpoint. |
| SU-09 | Why were they broken? | ⚠ not in the portal answer. The damage note stays inside the company. |
| SU-09 | The supplier does not agree. | ⚠ no endpoint. They have to call. |
| SU-09 | PDF of the receipt. | ⚠ no endpoint. The browser can print the page. |
| SU-10 | List of payments (RCV-11, P1). | ⚠ no endpoint. All four variations show the empty place where payments will stand, because no payment to a supplier exists in the worked example. |
| SU-10 | Paid amount for each order. | ⚠ not in the portal answer. |
| SU-10 | Phone number of City Traders (variation 4). | ⚠ not in the portal answer. |

## 05-shops

| Screen | Question | What I drew |
|---|---|---|
| SH-01 | Due dates for each shop (variation 2). | the list gives only `oldestUnpaidDays`. The dates come from `GET /sales-orders?due=…` or the ledger of each shop. ⚠ no endpoint gives them for all shops at once. |
| SH-01 | Totals of all shops. | ⚠ not in the answer. Each total is the sum of all pages. |
| SH-01 | Filter by salesperson (variation 4). | ⚠ the contract has no filter for it. The page groups `assignedSr` itself. |
| SH-02 | Position on the map (variation 4). | ⚠ no endpoint stores a position. The pin stands in the middle of the area typed by the person. |
| SH-02 | Phone check while typing (variation 3). | ⚠ no own endpoint. The page can search with `GET /shops?search=`, but staff see only shops of their warehouse. The 409 answer is the real check. |
| SH-02 | The business flow says the current form has no address field. | drawn with the address, because the contract has it. |
| SH-03 | Orders of one shop. | ⚠ `GET /sales-orders` has no filter for a shop. The search by name can also find a second shop with a similar name. |
| SH-03 | No endpoint changes the name, phone or address of a shop. | ⚠ no endpoint. No edit button is drawn. |
| SH-03 | Who set the credit limit, and when (variation 2). | ⚠ no endpoint. The shop answer has the limit but not who set it, and there is no activity history (see WM-26). |
| SH-03 | Position on the map (variation 4). | ⚠ no endpoint. The pin stands in the middle of the area. |
| SH-03 | Order the same again (variation 3). | opens SH-06 with the lines filled in. It needs no new endpoint. |
| SH-04 | A limit of 0. | means no credit, each unpaid order shows a warning (default Q6). The slider says “No credit”. |
| SH-04 | Limits of the other shops (variation 2). | read from `GET /shops`, all pages. No own endpoint. |
| SH-04 | Does a change count for old bills? | The flow does not say. Drawn: due dates already set do not move. |
| SH-05 | Counts on tabs and columns. | ⚠ no endpoint gives them. The page asks for each state with `limit=1` and reads `meta.total`. |
| SH-05 | Orders for one delivery day (variation 3). | ⚠ the contract has no filter for `requestedDeliveryDate`. The page can sort by it and cut the list itself. |
| SH-05 | Moving a card with the mouse (variation 2). | not possible: each step has its own rules and its own button. |
| SH-06 | Product pictures and categories (variation 2). | ⚠ `GET /products/lookup` gives neither a picture nor a category. The page reads them from `GET /products`. |
| SH-06 | “Easy to add” (variation 3). | ⚠ no endpoint suggests products. It shows other goods of the same supplier from the product list. |
| SH-06 | Discounts. | P1 in the flow (SO-10), although the contract has the fields. Not drawn. |
| SH-06 | Cartons as unit (variation 4). | the contract knows only pieces. The page multiplies by `cartonSize`. |
| SH-07 | Changing a pending order. | ⚠ no endpoint. To change the pieces, staff cancel and enter it again. No Edit button is drawn. |
| SH-07 | A message to staff after the answer (variation 4). | ⚠ no endpoint for messages in the app. The page reads the order again when it is opened. |
| SH-07 | Phone number of Sadia. | ⚠ not in the answer. Call Sadia needs `GET /members`, which staff cannot read. |
| SH-08 | Shelf and batch before confirming (variations 1 and 2). | ⚠ the contract gives `reservations` only after confirming. Before that the page can guess it from `GET /inventory/products/{productId}`: `locations[]` has shelf, batch, `expiryDate`, `onHand` and `reserved`. Earliest expiry first. |
| SH-08 | The credit already in use. | ⚠ `shop.due` holds only delivered orders. The sum of confirmed orders comes from `GET /sales-orders`, or from the refusal of the server. |
| SH-08 | “Reduce to available” (Open D4). | ⚠ no endpoint changes a line. Not drawn; the order can only wait or be cancelled. |
| SH-08 | A held batch that expires before it leaves (Open D10). | no answer in the flow. Not drawn. |
| SH-09 | Tabs for To pay, Late and Paid. | ⚠ the contract has no filter for them on invoices. `GET /sales-orders?due=overdue` knows it for orders. |
| SH-09 | Pay by. | ⚠ the invoice has only `paymentTermsDays`. The day comes from `dueDate` of the order. |
| SH-09 | `paidAmount` on the invoice. | it is the amount at the moment the invoice was made. What is still to pay today comes from the order. |
| SH-09 | Totals by day (variation 4). | ⚠ no endpoint. The page adds up the invoices of 12 days itself. |
| SH-10 | Pay by. | ⚠ not on the invoice, only `paymentTermsDays`. The day is counted from the delivery. |
| SH-10 | Payments after the invoice (variation 4). | ⚠ `paidAmount` stays as it was when the invoice was made. The list of payments comes from `GET /shops/{id}/payments`. |
| SH-10 | Download PDF (variation 2). | ⚠ no endpoint makes a PDF. The browser can save one from its print window. |
| SH-10 | A changed bill gets a new version with a reason (P1). | no endpoint. The version is only shown. |
| SH-10 | The debt before this invoice. | `previousDueAmount` is 0 for Karim Store, so no line is drawn. With a debt a line “Before this invoice” comes above Total. |
| SH-11 | The shop takes only a part (PARTLY_DELIVERED). | P1 in the flow, but the contract has it. The table then shows 18 of 20 and the pieces that came back. |
| SH-11 | Position on the map (variation 2). | ⚠ no endpoint. The pin stands in the middle of the area. |
| SH-11 | Stock before and after (variation 4). | ⚠ not in these answers. It comes from `GET /stock-movements`. |
| SH-11 | Handing over the cash (Open D19). | ⚠ no endpoint confirms it. Only the state “With Jamal” is shown. |
| SH-11 | Hours between the steps (variation 3). | counted by the page from `statusHistory`. |
| SH-12 | The example of the flow has only one open order. | Karim Store pays its last BDT 400 a week later. To show a split, this screen uses Janata Grocery from the test records, with three open orders. |
| SH-12 | Splitting by hand over several orders. | ⚠ the contract takes one `salesOrderId`, not amounts for each order. So the choice is: oldest first, or start with one order. |
| SH-12 | More money than the debt. | the contract has a `balance`; the flow does not say if it is allowed. Drawn as allowed with a hint. |
| SH-12 | Correcting a wrong amount. | ⚠ no endpoint, P1 (PAY-6). The hint before saving says that it cannot be changed. |
| SH-12 | A paper slip for the shop (variation 3). | ⚠ no endpoint. The browser prints it. |
| SH-13 | Credit for goods that came back. | ⚠ the contract has `returns[]`, but says that it is always empty. The line RET-39 needs number, day and amount there. |
| SH-13 | Karim Store in this ledger. | It has three lines only: bill 1,400, paid 1,000, paid 400, owes 0. So Janata Grocery continues here from SH-12. |
| SH-13 | The debt after each line (variations 1 and 3). | ⚠ not in the answer. The page counts it from `openingDue`, the bills, the payments and the returns. |
| SH-13 | Pages and dates. | ⚠ the endpoint has no paging and no date filter, it sends all lines at once. The page cuts them itself. |
| SH-13 | A payment that was wrong. | `reversesPaymentId` exists for the opposite entry, but ⚠ no endpoint creates one (PAY-6, P1). |

## 06-platform-admin

| Screen | Question | What I drew |
|---|---|---|
| PA-01 | Late payment and ended trial (variation 2). | the state of the subscription is in `recentCompanies` only for the newest. For all it comes from `GET /platform/companies`. |
| PA-01 | The open report (variation 2). | ⚠ no endpoint lists problem reports. |
| PA-01 | The line since August (variation 3). | ⚠ no endpoint. The page counts `createdAt` of all companies. |
| PA-01 | A company with an ended trial and no plan. | `plansInUse` has no number for it. Drawn as “No plan”, the difference to the total. |
| PA-02 | Price of a plan (variation 3). | ⚠ no endpoint gives it. The two prices are fixed in the setup script (F1). |
| PA-02 | Filter for a trial. | the filter `plan` takes a code; for a trial the contract does not say what to send. |
| PA-02 | Opening one company (variation 2). | ⚠ no endpoint for one company. The row already has all fields. |
| PA-03 | Suspend and reactivate. | ⚠ no endpoint, P1 in the flow. The screen is ready, the buttons cannot work yet. |
| PA-03 | A reason. | the flow does not ask for one. Drawn, because the owner will ask why. It can be left out. |
| PA-03 | Since when the payment is late. | ⚠ not in the answer. The contract has only PAST_DUE. The day in the text is typed by the admin. |
| PA-03 | What members see after login. | the flow does not say it. Drawn as one message with a contact button (variation 3). |
| PA-03 | No endpoint for one company. | ⚠ the page takes the row from the list. |
| PA-04 | Reading, changing and hiding a plan. | ⚠ no endpoint, P1 in the flow. The values come from the setup script (F1): Starter 500, 1, 5; Business 1,500, 5, 30. |
| PA-04 | Lower limits than a company already uses. | the flow does not say what happens. Drawn: a check shows who would lose room (variation 3). |
| PA-04 | Does a new price count for companies that already pay? | the flow does not say. Not drawn. |
| PA-04 | A third plan. | the flow only knows two. No “New plan” button is drawn. |
| PA-05 | The state of a subscription as a filter. | ⚠ the contract filters only by plan and company status. The tabs count on the loaded list. |
| PA-05 | Prices and the sum each month (variations 1 and 4). | ⚠ no endpoint gives a price. The sum uses the two prices of the setup script. |
| PA-05 | When a paid month ends. | ⚠ `currentPeriodEnd` is only in the answer of `POST /companies`, not in this list. |
| PA-05 | Giving a company a longer trial. | ⚠ no endpoint and not in the flow. No button is drawn. |
| PA-05 | Does a trial count as a plan? | no. During the trial `plan` is empty and the limits are those of Business. |
| PA-06 | The whole screen. | ⚠ no endpoint lists, reads or answers problem reports. P2 in the PRD. The records exist only in the test data of the frontend. |
| PA-06 | The picture of the page. | drawn from the page name, it is not a real screenshot. The test data has only `pagePath`. |
| PA-06 | Does the person get the answer by email? | the flow does not say. Drawn: by email and in StockFlow. |
| PA-06 | Who may close a report. | the flow does not say. Drawn: the admin here, and the person who sent it in CO-18. |
| PA-07 | The whole screen. | ⚠ no endpoint reads, answers or closes a problem report. P2 in the PRD. |
| PA-07 | More than one answer for one report. | the test data has one answer. Variation 4 is a conversation and needs a list of messages. |
| PA-07 | Ready answers (variation 3). | not in the PRD. They could be fixed texts in the frontend. |
| PA-07 | The picture of the page. | a drawing made from the page name, not a real screenshot. The admin must never see data of a company. |
| PA-08 | Trial length. | ⚠ no endpoint. The setup script writes 30 days into the settings (F1). |
| PA-08 | Email and File storage. | ⚠ not part of the two checks. The test data of the frontend calls Email slow, but nothing can tell us that. Drawn as “Not checked” (variations 1 and 3), left out in 2 and 4. |
| PA-08 | Is a new trial length for running trials too? | the flow does not say. Drawn: only for new companies. |
| PA-08 | A history of the checks. | ⚠ no endpoint. Not drawn. |
