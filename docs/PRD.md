# Mojud product requirements document (PRD)

Mojud helps distribution companies buy, store, sell and deliver goods with correct stock figures. This document explains exactly how each feature must work. The team will use it to update the ERD, design the screens and build the features.

**Status:** This is version 1.0. If a rule needs to change, update this document first, so that everyone works from the same rules.

**Business rules:** [`docs/business-rules/`](business-rules/README.md) turns this document into numbered rules (`BR-…`), a permission matrix, status workflows, edge cases and Given–When–Then acceptance criteria for each module. It does not change any rule here. Questions this document does not answer yet, and conflicts with the brief and the proposal, are listed in [`docs/business-rules/99-open-decisions.md`](business-rules/99-open-decisions.md). When the team decides one, update this document and the matching rule together.

**Words used in this document**

| Word | Meaning |
| --- | --- |
| Company | A distributor that uses Mojud. |
| Supplier | A business that sells goods to the company, such as a biscuit factory. |
| Customer | A shop that buys goods from the company. It does not log in. |
| SR | A sales representative. This is a staff member who has permission to take orders from shops. |
| Batch | Goods that were made together and expire on the same date. |
| Shelf | The exact place in a warehouse where goods are kept. |
| Quarantine | A separate place for damaged, returned or suspicious goods. These goods cannot be sold. |
| Reserved | Goods that are kept for a confirmed order but have not left the warehouse. |
| Available | Goods that can still be sold. |
| Due (baki) | Money that a shop still has to pay. |
| Debit note | A record that says the company will pay a supplier less because some goods were bad. |

## One complete example

This example follows one batch of juice through the whole system. City Traders is the company, Fresh Foods is the supplier and Karim Store is the shop.

1. **Purchase:** A manager orders 100 bottles at BDT 50 each. The owner approves the order, and Fresh Foods accepts it.
2. **Receiving:** The bottles arrive, and 10 are damaged. Staff put 90 good bottles on a shelf and 10 in quarantine. City Traders owes Fresh Foods 90 × 50 = BDT 4,500.
3. **Sales order:** An SR visits Karim Store and enters an order for 20 bottles at BDT 70 each. The order is Pending, so nothing is reserved yet.
4. **Confirmation:** The manager confirms the order, and the system reserves 20 bottles.
5. **Delivery:** Staff pick and pack the bottles. The manager assigns the delivery to a staff member, and the goods leave the warehouse.
6. **Return and payment:** Karim Store accepts 18 bottles and sends 2 back. One is broken, and the other is not wanted. The bill becomes 18 × 70 = BDT 1,260. The shop pays BDT 1,000, so BDT 260 is due.
7. **Check:** The manager puts the good bottle back on the shelf and disposes of the broken one.
8. **Recall:** Later, Fresh Foods says that the batch is faulty. The manager blocks it. The system shows that Karim Store received 18 bottles, and the manager sends the shop a recall email.

| After this step | In the warehouse | Quarantine | Reserved | Available |
| --- | --- | --- | --- | --- |
| 2. Receiving | 100 | 10 | 0 | 90 |
| 3. Sales order entered | 100 | 10 | 0 | 90 |
| 4. Order confirmed | 100 | 10 | 20 | 70 |
| 5. Goods leave | 80 | 10 | 0 | 70 |
| 6. Two bottles come back | 82 | 12 | 0 | 70 |
| 7. Returned bottles checked | 81 | 10 | 0 | 71 |
| 8. Batch blocked | 81 | 10 | 0 | 0 |

After step 8, the 71 bottles are still on the shelf, but nobody can sell them.

## Roles and permissions

Mojud has five roles. An SR is not a sixth role. The owner turns on the "Take sales orders" permission for a staff member.

| Action | Owner | Manager | Staff | Supplier |
| --- | --- | --- | --- | --- |
| Create warehouses and invite employees | Yes | No | No | No |
| Make an employee or a product inactive | Yes | No | No | No |
| Enter opening stock and opening dues | Yes | Yes | No | No |
| Add products and suppliers | Yes | Yes | No | No |
| Add shops | Yes | Yes | With permission | No |
| Create purchase orders | Yes | Yes | No | No |
| Approve purchase orders | Yes | With permission, up to a set amount | No | No |
| Accept or decline purchase orders | For a supplier who does not log in | For a supplier who does not log in | No | Yes |
| Receive, store, pick, pack and deliver goods | Yes | Yes | Yes | No |
| Assign a delivery to a staff member | Yes | Yes | No | No |
| Enter sales orders | Yes | Yes | With permission (SR) | No |
| Confirm sales orders | Yes | Yes | No | No |
| Give discounts | Yes | Yes | No | No |
| Print or download invoices | Yes | Yes | For their own orders and deliveries | No |
| Record a payment from a shop | Yes | Yes | On delivery, or with SR permission | No |
| Set a shop's credit limit | Yes | Yes | No | No |
| Confirm money handed in by staff | Yes | Yes | No | No |
| Record returned goods | Yes | Yes | Yes | No |
| Decide what happens to returned or damaged goods | Yes | Yes | No | No |
| Send transfers | Yes | Yes | No | No |
| Confirm that a transfer has arrived | Yes | Yes | Yes | No |
| Count stock | Yes | Yes | Yes | No |
| Approve stock corrections | Yes | Yes | No | No |
| Block a batch and send a recall | Yes | Yes | No | No |
| Change the subscription plan | Yes | No | No | No |

These rules also apply:

- Managers and staff can work only in the warehouses assigned to them. The owner can work in all warehouses.
- An SR can see the shops, products, selling prices and available stock of their warehouse, and how much each shop owes. An SR can see only the orders that they entered.
- A supplier can see only the purchase orders sent to them. If a supplier serves three companies, the orders of each company are shown separately.
- The Platform Admin manages companies and plans. The Platform Admin cannot change the stock or orders of any company.

## Stock rules for every feature

All features must use one shared stock module. No feature may change a stock figure in any other way.

**Available = goods in the warehouse − quarantine − reserved − expired or blocked goods**

1. Stock is recorded for each product, batch, shelf and warehouse. A product without batch tracking is recorded without a batch.
2. Stock is counted in pieces. Users may enter cartons, and the system converts them into pieces.
3. Stock, reserved stock and available stock can never go below zero.
4. Every stock change creates a permanent record with the product, batch, quantity, place, user, time and reason. Records cannot be edited or deleted.
5. If a change includes several steps, all steps succeed together or none of them is saved.
6. The system reserves the batch that expires first. It never reserves goods that are expired, blocked or in quarantine. If reserved goods expire before they leave the warehouse, the reservation is released and the system reserves another batch.
7. Goods leave the stock when they leave the warehouse, not when the order is confirmed.

| Event | In the warehouse | Reserved | Available |
| --- | --- | --- | --- |
| Good goods are received | Goes up | No change | Goes up |
| Damaged goods are received into quarantine | Goes up | No change | No change |
| A sales order is confirmed | No change | Goes up | Goes down |
| A confirmed order is cancelled | No change | Goes down | Goes up |
| Goods leave for delivery | Goes down | Goes down | No change |
| Returned goods come back into quarantine | Goes up | No change | No change |
| Goods in quarantine are checked and put back on a shelf | No change | No change | Goes up |
| Damaged goods are disposed of or sent back to the supplier | Goes down | No change | No change |
| A transfer leaves the first warehouse | Goes down | No change | Goes down |
| A transfer is confirmed at the second warehouse | Goes up | No change | Goes up |
| A batch is blocked | No change | Reservations for it are released | Goes down |

## Order statuses

Every screen must use the same status names. The system saves who changed a status and when.

### Purchase order

| Status | Meaning | What can happen next |
| --- | --- | --- |
| Draft | The manager is still preparing it. | Waiting for approval, Cancelled |
| Waiting for approval | The owner must decide. | Approved, Draft (sent back with a reason) |
| Approved | The supplier can see it and must answer. | Accepted, Declined, Cancelled |
| Accepted | The supplier has given a delivery date. | Partly received, Received, Cancelled |
| Declined | The supplier cannot deliver and has given a reason. | None. The manager can copy it into a new order. |
| Partly received | Some goods are still missing. | Received, Closed |
| Received | All goods have arrived. | None |
| Closed | The manager has decided not to wait for the missing goods. | None |
| Cancelled | The order was stopped before any goods arrived. | None |

### Sales order

| Status | Meaning | What can happen next |
| --- | --- | --- |
| Pending | The order is entered, but no goods are reserved. | Confirmed, Cancelled |
| Confirmed | The goods are reserved. | Picking, Cancelled |
| Picking | Staff are collecting the goods. | Packed, Cancelled |
| Packed | The goods are ready to leave. | Out for delivery, Cancelled |
| Out for delivery | The goods have left the warehouse. | Delivered, Partly delivered, Delivery failed |
| Delivered | The shop accepted all the goods. | None. A later return can be recorded. |
| Partly delivered | The shop accepted some goods and sent the rest back. | None. A later return can be recorded. |
| Delivery failed | The shop did not receive any goods. | Out for delivery, Returned |
| Returned | All the goods have come back to quarantine. | None |
| Cancelled | The order was stopped before the goods left. | None |

### Transfer

| Status | Meaning | What can happen next |
| --- | --- | --- |
| Draft | The manager is still preparing it. | In transit, Cancelled |
| In transit | The goods have left the first warehouse. | Received, Received with a difference |
| Received | The second warehouse confirmed the full quantity. | None |
| Received with a difference | Some goods are missing or damaged. | None. The difference stays in a report. |
| Cancelled | The transfer was stopped before the goods left. | None |

## Features 1 to 5: buying, selling and delivering

### 1. Purchase orders and supplier portal

**Used by:** Owner, manager and supplier

**How it works**

1. A manager chooses a supplier, a warehouse, the products, the quantities and the buying prices.
2. The manager sends the order for approval, and the owner approves it or sends it back with a reason.
3. The supplier receives an email, logs in and accepts or declines the order.
4. When accepting, the supplier gives a delivery date. The supplier can change this date later, and the manager is told about it.

**Rules**

- If a manager has permission, they can approve orders up to the amount set by the owner, including their own. The owner is always notified.
- An approved order cannot be edited. To change it, the manager cancels it and creates a new one.
- An order cannot be cancelled after goods have arrived. The manager can close it instead.
- The owner or manager records payments made to the supplier. The supplier sees the total, the amount paid and the amount due.

**Example:** The owner lets a manager approve orders up to BDT 50,000. The manager can approve an order of BDT 40,000, and the owner gets a notice. An order of BDT 60,000 waits for the owner.

**Done when:** An order can go from draft to accepted, and a manager cannot approve an amount above their limit.

#### Suppliers who do not log in

Some suppliers will not use Mojud. The owner or a manager can call such a supplier and then record the answer and the delivery date. The order shows that it was accepted by phone and who recorded it. All other steps stay the same.

### 2. Receiving and quality check

**Used by:** Staff and manager

**How it works**

1. Staff open an accepted purchase order on a phone when the goods arrive.
2. They scan or choose each product and enter how many pieces are good and how many are damaged. The system calculates how many are missing.
3. For products with batch tracking, they enter the batch number and expiry date.
4. They choose a shelf for the good pieces. Damaged pieces go to quarantine.

**Rules**

- An order can arrive in several deliveries. If 100 pieces are ordered and 60 arrive, the order stays open for the other 40.
- Staff cannot receive more pieces than the order still expects.
- Good pieces become available only after staff choose a shelf.
- Goods that are already expired can only go to quarantine.

**Done when:** Receiving 90 good and 10 damaged pieces adds 90 to available stock and 10 to quarantine.

#### How much the company owes the supplier

The company pays only for good goods. The system calculates this amount from the quality check, not from the quantity ordered.

**Amount to pay = good pieces received × buying price − debit notes − payments already made**

A **debit note** is a record that says the company will pay the supplier less because some goods were bad.

**Example:** The company orders 100 pieces at BDT 50 each. 90 are good and 10 are damaged, so it owes 90 × 50 = BDT 4,500. Later it finds 5 more damaged pieces from the same delivery and makes a debit note for BDT 250. It now owes BDT 4,250.

**Rules**

- Damaged and missing pieces are never added to the amount owed.
- Damaged pieces do not count as delivered. The manager can wait for new pieces from the supplier or close the order.
- If damage is found after receiving, the pieces move to quarantine. The owner or a manager creates a debit note with the batch, quantity and reason.
- If the company has already paid for these goods, the amount becomes a credit and is taken off the next payment to that supplier.
- The supplier can see the good, damaged and missing quantities and every debit note.

**Done when:** The example above shows BDT 4,500 after receiving and BDT 4,250 after the debit note.

### 3. Batch, expiry and recall

**Used by:** Owner and manager

**How it works**

1. The manager searches for a batch and opens its page.
2. The page shows the supplier, the receiving date, every place where the batch is stored and every shop that received it.
3. If the batch is faulty, the manager blocks it and writes a reason.
4. The system lists the shops that received it. The manager checks the recall email and sends it to them.
5. When goods come back, staff record the return. A manager then decides whether to sell them again, dispose of them or send them back to the supplier.

**Rules**

- Blocking works immediately in all warehouses.
- If blocked goods are reserved for an order, the system reserves another batch. If there is not enough stock, the manager sees which orders are short.
- A manager can unblock a batch, but must write a reason.
- Returned goods always go to quarantine first.
- If a shop has no email address, the system shows its phone number so that the manager can call.
- Goods are marked as "expiring soon" 30 days before the expiry date. The owner can change this number.

**Done when:** The recall list shows every shop that received the batch, and nobody can sell the batch after it is blocked.

### 4. Sales orders and stock reservation

**Used by:** SR, manager and owner

**How it works**

1. An SR visits a shop, chooses it from the customer list and enters the products and quantities on a phone.
2. If a shop orders by phone call or message, a manager enters the order on the same screen.
3. The order is saved as Pending.
4. A manager or the owner checks the order and confirms it. The system then reserves the goods.

**Rules**

- Each order is sent from one warehouse. An SR's orders go to the warehouse assigned to that SR. If the goods are in two warehouses, the manager creates two orders or transfers the goods first.
- The SR can see how many pieces are available, but a Pending order does not reserve them.
- If there is not enough stock, the order cannot be confirmed. The system shows how many pieces are available, and the manager can reduce the quantity.
- If two orders are confirmed at the same moment, they can never reserve the same pieces.
- The selling price comes from the product. Only a manager or the owner can change it on an order.
- The order shows who entered it and who confirmed it.
- If a shop is new, an SR with the "Add shops" permission can add it. Without this permission, the SR asks a manager. The system does not allow two shops with the same phone number, so the same shop is not added twice.

**Example:** A warehouse has 30 packets that expire in March and 50 packets that expire in May. A shop orders 40. The system reserves the 30 March packets first and then 10 May packets.

**Done when:** If 50 orders for one piece each are confirmed at the same moment and only 10 pieces are left, exactly 10 orders succeed.

#### Shop payments and dues (baki)

A shop does not have to pay in full before it receives the goods. It can pay everything, pay a part or pay later. Mojud records the money, but the payment itself happens outside the system in cash or by bKash, Nagad or bank transfer.

**How it works**

1. A shop can pay an advance when it orders. The SR or manager records it.
2. At delivery, staff enter how much the shop paid. This can be the full amount, a part or nothing.
3. The unpaid amount is added to the shop's due.
4. When the shop pays later, an SR, a manager or the owner records the payment, and the due goes down.

| Payment status | Meaning |
| --- | --- |
| Unpaid | The shop has paid nothing for this order. |
| Partly paid | The shop has paid a part, and the rest is due. |
| Paid | The shop has paid the full amount. |
| Overdue | The payment date has passed, and some money is still due. |

**Example:** An order costs BDT 10,000. The shop pays BDT 4,000 at delivery, so BDT 6,000 is due. A week later it pays BDT 5,000, and BDT 1,000 is still due.

**Rules**

- The payment status is separate from the order status. An order can be Delivered and still Unpaid.
- The owner or a manager can set a credit limit and a number of payment days for each shop. The default is 15 days after delivery.
- If a new order would take the shop above its limit, the system shows a warning. The manager or owner can still confirm the order, but must write a reason.
- A payment is used for the oldest unpaid order first. The user can also choose a specific order.
- If a shop pays more than it owes, or cancels an order after paying an advance, the extra money stays as its balance for the next order.
- When a shop returns goods, the value of those goods is taken off its due. If the shop has already paid for them, the value is added to its balance.
- Each payment stores the amount, method, date and the person who received it. It cannot be edited or deleted. A mistake is corrected with a new entry.
- Money collected by staff or an SR is shown as "with the collector" until a manager confirms that it was handed in.
- The shop's page shows all its orders, payments, returns and the total due.

**Done when:** The example above shows BDT 1,000 due, and the payment history adds up to the same amount.

#### Discounts

- The owner or a manager can give a discount on one order, either as an amount or as a percentage. An SR cannot give a discount.
- The price is saved when the order is entered. If the product price changes later, the order keeps its old price.
- If the final price is below the buying price, the system shows a warning.

**Done when:** A 10% discount on an order of BDT 1,000 gives a total of BDT 900 on the order and the invoice.

### 5. Picking, packing and delivery

**Used by:** Staff, manager and customer

**How it works**

1. Staff open the pick list. It shows the shelf, product, batch and quantity in the order of the shelves.
2. They scan each product while collecting it, and then mark the order as packed.
3. A manager assigns the delivery to a staff member, who sees it in their task list. When the goods leave, the shop receives an email with a tracking link and a 6-digit delivery code.
4. At the shop, staff ask for the code and enter it. The order becomes Delivered, or Partly delivered if the shop sends some goods back. Staff also enter how much the shop paid, and the rest is added to its due.

**Rules**

- If staff scan the wrong product or batch, the system does not accept it.
- If a product is missing from the shelf, staff report it. The manager can choose another shelf or reduce the order.
- The tracking page shows only that order. It does not show the delivery code.
- If the shop has no email address, the manager can copy the link and the code and send them by phone message.
- After five wrong codes, only a manager can complete the delivery, and they must write a reason.
- If a delivery fails, staff choose a reason. They can try again or bring the goods back to quarantine.

**Done when:** An order can be picked, packed and delivered with the correct code, and a wrong code is rejected.

#### When a shop sends goods back

A shop may accept only some of the goods. Staff record the returned pieces at the shop, and a manager decides what happens to them in the warehouse.

1. At the shop, staff enter how many pieces were accepted and how many were returned.
2. For each returned piece, they choose a reason: **damaged**, **not wanted**, **wrong product** or **expired**.
3. The shop pays only for the pieces that it accepted.
4. All returned pieces go to quarantine first. None of them can be sold yet.
5. A manager checks the pieces and chooses one result for each:

| Result | When to use it | What happens to the stock |
| --- | --- | --- |
| Put back on a shelf | The piece is still good. | It becomes available again. |
| Dispose | The piece is damaged and cannot be sold. | It is removed from stock and recorded as a loss. |
| Send back to the supplier | The supplier caused the problem. | It is removed from stock. A debit note is created only if the piece was counted as good when it was received, because the company never owed money for pieces that arrived damaged. |

**Example:** A shop orders 10 pieces at BDT 100 each. It accepts 8 and returns 2. One piece is damaged, and the other is not wanted. The shop's bill becomes BDT 800. The manager disposes of the damaged piece and puts the good one back on a shelf. Available stock goes up by 1, and the loss report shows 1 piece.

**Rules**

- The same steps apply when a shop returns goods days after the delivery.
- A shop cannot return more pieces than it received.
- A returned piece keeps its batch number and expiry date. An expired or blocked piece cannot go back on a shelf.
- The loss is calculated with the buying price.

**Done when:** The example above gives a bill of BDT 800, 1 more available piece and 1 piece in the loss report.

#### Invoice

- The system creates an invoice when the order is packed. Users can print it or download it as a PDF.
- The invoice shows the invoice number, date, company, shop, products, quantities, prices, discount, total, amount paid, earlier due and new total due.
- If the shop returns some goods at delivery, the system creates a revised invoice with the same number. The first version is also kept.
- Product prices already include VAT, so the invoice does not calculate VAT separately.

**Done when:** The revised invoice for the example above shows 8 pieces and BDT 800.

## Features 6 to 9: running the warehouse

### 6. Warehouse transfers

**Used by:** Owner, manager and staff

**How it works**

1. A manager of the first warehouse chooses the second warehouse, the products, the batches and the quantities.
2. When the goods leave, the manager marks the transfer as In transit.
3. At the second warehouse, staff count the goods and enter the good, damaged and missing pieces. Good pieces go to a shelf, and damaged pieces go to quarantine.

**Rules**

- Only available goods can be transferred.
- Goods in transit do not belong to the available stock of either warehouse.
- If goods are missing, both managers see the difference and the owner is notified.
- The system suggests a transfer when a batch will probably not sell before it expires in its current warehouse, but another warehouse sells that product faster. A manager decides whether to use the suggestion.

**Example:** The Dhaka warehouse has 200 packets that expire in 20 days, but it sells only 5 a day. It will sell about 100 before they expire. The Chattogram warehouse sells 15 a day and has none left, so the system suggests moving 100 packets there.

**Done when:** A transfer of 50 pieces that arrives with 48 adds 48 to the second warehouse and shows a difference of 2.

### 7. Stock counts and corrections

**Used by:** Staff, manager and owner

**How it works**

1. A manager starts a count for a shelf, a rack or a whole warehouse and gives it to a staff member.
2. Staff count the goods and enter or scan the quantities.
3. The system compares the count with its own figures.
4. If there is a difference, a manager approves it or asks for a new count.

**Rules**

- Staff do not see the system's figure while counting, so they cannot simply copy it.
- A correction needs a reason: damaged, lost, found, expired or entry mistake.
- Nobody can approve a count that they did themselves, except the owner.
- If stock moves on a shelf during the count, the system asks for a new count of that shelf.
- A correction cannot make stock smaller than the reserved quantity. The manager must first change or cancel an order.

**Example:** The system shows 50 packets on a shelf, but staff count 47. The manager approves the difference with the reason "lost". The stock becomes 47, and the record shows −3, the reason and both names.

**Done when:** A count with a difference changes the stock only after approval, and the reason is saved.

### 8. Barcode scanning by phone

**Used by:** Staff and manager

**How it works**

1. Staff press the scan button during receiving, picking or counting.
2. The phone camera reads the product's barcode, and the system opens the product.
3. Staff enter the quantity or scan again to add one more.

**Rules**

- The same product page must also open by typing the barcode, in case the camera does not work.
- If a barcode is unknown, the system shows a clear message. A manager can connect it to a product. If a product has no barcode, the system gives it a code. Staff can type this code or search for the product by name.
- Scans for receiving and counting can be made without internet. The phone saves them and sends them when the connection returns.
- Picking needs an internet connection, because the reservation may have changed.
- Every scan has its own ID. If the same scan is sent twice, the system counts it once.
- The screen shows how many scans are still waiting to be sent.

**Example:** The internet stops while staff are receiving goods. They scan 10 cartons, and the phone shows "10 scans waiting". When the internet returns, the phone sends them. The connection breaks again during sending, so the phone sends all 10 a second time. The system still counts 10 cartons, not 20.

**Done when:** Ten scans made in airplane mode appear once in the system after the phone is online again.

### 9. Warehouse map

**Used by:** Owner, manager and staff

**How it works**

1. The owner or a manager adds zones, racks and shelves to a warehouse and places the racks on a grid.
2. The map shows every shelf in a colour.
3. A user clicks a shelf to see its products, batches and quantities.
4. A user can search for a product, and the map shows every shelf that holds it.

**Rules**

- The colours show four states: empty, in use, expiring soon, and blocked or expired. The map also shows a short label, so users do not depend only on colour.
- A shelf that holds goods cannot be deleted.
- On phones, the map can also be viewed as a list.

**Done when:** Searching for a product marks the correct shelves on the map.

## Features 10 to 12: planning and decisions

### 10. Reorder planner

**Used by:** Owner and manager

**How it works**

1. The system calculates the average daily sales of each product in each warehouse over the last 30 days.
2. It shows how many days the available stock will last.
3. It suggests an order when the stock will run out before a new delivery can arrive.
4. The manager changes the quantity if needed and creates a draft purchase order.

**How the numbers are calculated**

- Days left = available stock ÷ average daily sales
- Order now if days left is equal to or less than the supplier's delivery days + 7 safety days
- Suggested quantity = 30 days of sales + the sales during the delivery days − available stock − goods already ordered
- The suggested quantity is rounded up to full cartons.

**Example:** A product sells 10 pieces a day, and 80 pieces are available. The supplier needs 5 days. The stock will last 8 days, which is less than 12 days, so the system suggests an order. It suggests 300 + 50 − 80 = 270 pieces, which becomes 288 pieces in cartons of 24.

**Rules**

- If a product has less than 7 days of sales records, the system says that there is not enough data.
- The planner never sends an order by itself.

**Done when:** The example above gives 8 days and 288 pieces.

### 11. AI assistant

**Used by:** Owner and manager

**How it works**

1. The user presses a ready-made question or types their own, such as "Which products will expire this month?"
2. For a ready-made question, normal code finds the data and shows the answer without using AI. For a typed question, normal code finds the data and the AI writes the answer in simple words.
3. The owner or a manager can upload company documents as PDF or text files, such as a return policy.
4. If the answer comes from a document, the assistant shows the document name and the part it used.

**Rules**

- The assistant uses only the data that the user is allowed to see.
- It cannot change stock, create orders or send emails.
- If it cannot find an answer, it says so and does not guess.
- Stock answers show the time of the data and a link to the page where the user can check it.
- The free AI service allows about 50 requests a day for the whole application. The system therefore saves repeated answers for a short time and allows each company 10 typed questions a day at first. The Platform Admin can change this number. The screen shows how many typed questions are left.
- Ready-made questions have no limit. They include "What will run out soon?", "Which shops owe us money?" and "What will expire soon?" They keep working when the typed questions are used up or the AI service is unavailable, and so do all other features.

**Example:** A manager asks, "Which products will expire this month?" The assistant answers, "Two products will expire this month: 71 bottles of mango juice on 20 December and 30 packets of biscuits on 28 December." Below the answer, it shows the time of the data and a link to the batch list.

**Done when:** The stock figures in an answer match the dashboard, and a manager cannot get information about a warehouse they do not manage.

### 12. Dashboard and alerts

**Used by:** All roles, with different content

| Role | What the dashboard shows |
| --- | --- |
| Owner | Stock value, orders waiting for approval, low stock, goods expiring soon, late deliveries, total shop dues, overdue shops, losses from damaged goods and a comparison of warehouses |
| Manager | The same information for their own warehouses, and sales orders waiting for confirmation |
| Staff | Today's tasks: goods to receive, orders to pick, deliveries to make and shelves to count |
| SR | Their own orders, the dues of their shops and the money they have not handed in yet |
| Supplier | New purchase orders, upcoming delivery dates and payments due |
| Platform Admin | Number of companies, plans in use, open problem reports and system health |

**Rules**

- Stock value is the quantity in the warehouse, without quarantine, multiplied by the buying price.
- Users see an alert inside the application for low stock, goods expiring soon, late deliveries, overdue shop payments, transfer differences and waiting approvals.
- Clicking an alert opens the page where the user can solve the problem.
- The activity page shows who changed what and when. The owner sees the whole company, and managers see their own warehouses.
- The dashboard loads new data every few seconds while it is open.

**Done when:** Each role sees only its own information, and a new order appears on the manager's dashboard without reloading the page.

## Basic parts

These parts are needed, but they are not counted among the 12 features.

### Registration and free trial

- An owner presses **Start free trial** on the landing page and registers with an email address or a Google account.
- The owner enters the company name, and the 30-day trial starts immediately.
- The system asks whether the owner wants to import demo data.
- Employees and suppliers join through an email invitation. The invitation works for 7 days.
- If a supplier already has an account, the new company is added to the same account.
- When an employee leaves, the owner makes the account inactive. The employee is logged out and cannot log in again. The account is not deleted, because the old records must still show who did the work. Open tasks return to the manager, and the system shows any collected money that has not been handed in.

### Opening stock and opening dues

A new company usually has goods in its warehouse and money to collect from shops before it starts using Mojud.

- The owner or a manager enters the goods already in the warehouse, with the quantity, shelf, batch, expiry date and buying price.
- They also enter how much each shop owes and how much the company owes each supplier.
- These entries are saved as "Opening", so they are not confused with new purchases or sales.
- After normal work has started, stock can be changed only through receiving, sales, returns, transfers and stock counts.

### Inactive products

The owner can make a product inactive when the company stops selling it. It no longer appears in new orders, but its old records stay. A product that is still in stock shows a warning first.

### Subscription plans

- The landing page and the owner's settings show the plans and their prices.
- There are two plans. Starter costs BDT 500 a month for 1 warehouse and 5 users. Business costs BDT 1,500 a month for 5 warehouses and 30 users. The Platform Admin can change the prices and limits later. Suppliers do not count as users.
- Payment runs in test mode, so no real money is charged.
- When the trial or the plan ends, the company cannot create purchase orders or receive goods. It can still view all records, finish its open sales orders and record payments from shops.

### Demo data

- The demo data includes products, suppliers, shops, employees, stock and past sales, so that the dashboard and the reorder planner have something to show.
- The owner can edit the demo data.
- **Remove demo data** deletes the demo records and everything that uses them. The system shows a warning first. This is the only case in which stock records can be deleted.
- The system never sends emails to demo addresses.

### Demo login

- The login page has four buttons: owner, manager, staff and supplier. The team will add them one or two days before submission.
- All visitors use the same demo company. The team must be able to reset its data.

### Emails

| Email | Who receives it |
| --- | --- |
| Invitation | New employee or supplier |
| Purchase order approved | Supplier |
| Tracking link and delivery code | Shop |
| Recall | Shops that received the batch |
| Password reset | User |

Every email is also saved in the application with its status. If an email fails, the user can send it again.

### Help and support

Every page has a **Help** button for users who are logged in.

1. The user first sees short answers to common questions, such as "How do I create a purchase order?"
2. If this does not help, the user presses **Report a problem**, describes the problem and can add a screenshot.
3. The Platform Admin sees the report in a list and writes an answer.
4. The user receives the answer in the application and by email. The user can reply if the problem is not solved.

| Status | Meaning |
| --- | --- |
| Open | Nobody has started working on the report. |
| In progress | The Platform Admin is working on it. |
| Solved | The problem is fixed. If the user replies, the report opens again. |

**Rules**

- There is no limit on the number of reports. Support has no connection with the limit on AI questions.
- Users can ask for help even after the trial or the plan has ended.
- The report automatically saves the company, the user, the page and the time.
- Users see their own reports, and the owner sees all reports from the company.
- The Platform Admin sees only what is in the report. The report does not give access to the company's stock or orders.

**Example:** A staff member cannot receive an order and reports the problem with a screenshot. The Platform Admin answers that the supplier has not accepted the order yet. The staff member tells the manager, and the report is marked as Solved.

**Done when:** A user can send a report, the Platform Admin can answer it, and the user can see the answer.

## General requirements

- **Privacy:** The server checks the user's company, role and warehouse for every request. Hiding a button is not enough.
- **Phones:** All pages must work on a phone. Pages for staff and SRs are designed for phones first.
- **Messages:** Every page must have a loading state, an empty state and a clear error message.
- **Dangerous actions:** The system asks for confirmation before a user cancels an order, blocks a batch or removes demo data.
- **Language and units:** The interface is in English. Prices are in BDT, and times use Bangladesh time.

## Screens to design in Figma

| Area | Screens |
| --- | --- |
| Public | Landing page, register, login, order tracking |
| First steps | Company details, demo data question, opening stock and dues, help and problem reports (for all users) |
| Owner and manager | Dashboard, products, suppliers, shops, purchase orders, sales orders, shop payments and dues, returns, invoice, batches and recall, transfers, stock counts, warehouse map, reorder planner, AI assistant, activity page |
| Owner only | Warehouses, employees and permissions, subscription plan, company settings |
| Staff | Today's tasks, receive goods, pick and pack, deliver, count stock, scan |
| SR | My orders, new order, my shops, record a payment |
| Supplier | Company list, purchase orders, payments |
| Platform Admin | Companies, plans, problem reports, system health |

The first prototype should show the main path: purchase order → receiving → sales order → picking → delivery → recall. The team can record this prototype as a video, so that every member sees how the system works.

## Not in this version

- A login, portal or order page for shops
- A 3D map, SMS messages and live chat
- Online payments from shops or to suppliers. Mojud only records these payments.
- Separate VAT calculation, free-item offers such as "buy 10, get 1 free", and special rules for medicine or cold storage

Barcode scanning, including offline scanning, must be in the first version.

## Parts that can come later

The team will build the first two parts only after everything else works. If time runs short, the other three parts can also wait, in the order shown.

| Order | Part | What happens without it |
| --- | --- | --- |
| 1 | Flash sales: a lower product price between a start time and an end time | Managers give a discount on each order. |
| 2 | Printing barcode labels | Staff type the product code or search by name. |
| 3 | AI answers from company documents | The assistant answers only questions about stock. |
| 4 | Delivery code | Staff press a button to mark an order as delivered. |
| 5 | Transfer suggestions based on expiry dates | Managers choose the transfers themselves. |

Purchasing, receiving, stock reservation, delivery, returns, shop dues and scanning must never be left out.
