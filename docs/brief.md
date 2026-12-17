# Mojud project brief

Dec 14, 2026 · Mohammad Ashikur Rahman Tuhin

## Summary

Mojud is a web application that helps distribution companies run their warehouses. A company can use it to order goods, receive them, store them, sell them and deliver them. Many companies use the same application, but each company can see only its own data.

- **Name:** "Mojud" means "stock" in Bangla. It is a working name, and the team may still change it.
- **Project:** This is project KZ7-08, Multi-Tenant SaaS Warehouse and Supply Chain Management.
- **Team:** Team Circle has six members and is led by Shakil Ahmmed.
- **Main strength:** Mojud tracks goods by batch. A company can sell the batch that expires first, and it can find every customer who received a faulty batch.
- **Limits:** The team has 14 days to build the project and no budget, so it will use only free services.
- **Status:** This is a draft. The team must approve it before work on the proposal begins.

## The problem

Distribution companies lose money when their stock records do not match the goods in the warehouse. Mojud solves five common problems:

- **Overselling:** Two customers are promised the same goods because nobody reserved the stock.
- **Expired goods:** Older goods stay at the back of the shelf while newer goods are sold first.
- **Slow recalls:** When a batch is faulty, the company cannot quickly find out which customers received it.
- **Goods lost in transfer:** Some goods disappear between two warehouses, and nobody knows where it happened.
- **No accountability:** Stock figures change, but there is no record of who changed them or why.

## Goals

1. The system shows one correct stock figure for every product, batch and shelf.
2. A manager can find every customer who received a batch within a few seconds.
3. The system records who made each stock change, when they made it and why.
4. No company can ever see another company's data.

## Who will use it

Mojud is for any business that stores and delivers goods. The sample data will show a distributor of everyday products such as biscuits, juice and soap, because everyone understands these products.

The system has five roles:

| Role | What this person does | What this person can see |
| --- | --- | --- |
| Platform Admin | Manages companies and subscription plans, and checks that the system is healthy. | All company accounts and their usage |
| Company Owner | Creates warehouses, invites employees, gives permissions and approves purchase orders. | Everything in their own company |
| Manager | Runs one or more warehouses and handles purchases, sales and transfers. | The warehouses assigned by the owner |
| Staff | Receives, checks, stores, picks, packs and counts goods. With the owner's permission, a staff member can work as a sales representative (SR) and take orders from shops. | The tasks at their own warehouse |
| Supplier | Accepts purchase orders, gives a delivery date and checks the payment status. | Only the orders sent to them |

- A supplier is not an employee of the company. One supplier can serve several companies with a single account.
- The customers are the shops that buy from the company. They do not log in or place orders in the system. A sales representative visits the shop and enters its order, or a manager enters it when the shop calls. Shops receive a link to track each delivery.

## How a company starts

1. The owner presses **Start free trial** on the landing page and registers with an email address or a Google account.
2. A 30-day free trial starts immediately. The owner does not wait for approval from the Platform Admin.
3. Right after registration, the system asks whether the owner wants to import demo data. If the owner says yes, sample products, employees and stock are added, and the owner can edit them. If the owner says no, the company starts empty.
4. A **Remove demo data** button deletes the samples at any time.
5. When the trial ends, the owner must choose a paid plan to create purchase orders or receive goods. Existing records can still be viewed.

Payment uses a test system, so no real money is charged. Sample employees and customers have invented email addresses, so the system never sends real emails to them.

## The 12 features

| # | Feature | What it does |
| --- | --- | --- |
| 1 | Purchase orders and supplier portal | A manager creates a purchase order and the owner approves it. A manager can also approve orders up to a set amount if the owner gives permission. The supplier then accepts it and gives a delivery date. |
| 2 | Receiving and quality check | Staff compare the delivered goods with the order. They record how many are good, damaged or missing, and then store the good ones. |
| 3 | Batch, expiry and recall | The system tracks each batch and its expiry date. A manager can block a faulty batch, see every customer who received it and send them a recall email. Returned goods stay in quarantine until a manager decides what to do with them. One screen shows the full journey of a batch, from the supplier to the shelf to the customer. |
| 4 | Sales orders and stock reservation | A sales representative or manager enters the shop's order. When a manager or the owner confirms it, the system reserves the goods at once. The same goods cannot be sold to another customer. |
| 5 | Picking, packing and delivery | Staff follow a list to collect and pack the goods. The customer receives a tracking link and a code, and staff enter the code at delivery. |
| 6 | Warehouse transfers | Managers move goods between warehouses and see what is on the way. The system also suggests moving goods that will expire soon to a warehouse where they sell faster. |
| 7 | Stock counts and corrections | Staff count the goods on the shelves. A manager approves any difference before the stock figure changes. |
| 8 | Barcode scanning by phone | Staff scan products with a phone camera. Scans made without internet are saved and sent later, and no scan is counted twice. |
| 9 | Warehouse map | A coloured 2D map shows the racks and shelves. Clicking a shelf shows what is stored there. |
| 10 | Reorder planner | The system shows which products will run out and when. It can turn a suggestion into a draft purchase order. |
| 11 | AI assistant | Users ask questions in plain language about their stock. They can also ask about company documents, and the answer shows its source. |
| 12 | Dashboard and alerts | One screen shows stock value, low stock, goods close to expiry and late deliveries. |

### Basic parts

The system also needs the following parts. They are not counted among the 12 features.

- **Landing page:** This is the first page a visitor sees. It explains the problem and the solution, shows the subscription plans and has a **Start free trial** button. The team will design it later.
- **Accounts:** Users can register and log in. Owners can invite employees and give them roles.
- **Subscription plans:** Owners can see their plan and pay through the test system.
- **Demo import:** A new owner can add sample data to their own company.
- **Demo login:** The login page has four buttons that let a visitor enter as an owner, manager, staff member or supplier without registering. The team will add these buttons one or two days before submission.
- **System health page:** The Platform Admin can see whether the system is working properly.

All pages must work on phones. Staff pages will be designed for phones first, because staff use them while walking around the warehouse.

### Product settings

Batch and expiry tracking can be turned on or off for each product. For example, it is on for juice and off for chairs. Stock is counted in pieces, and each product stores how many pieces are in one carton. If a carton holds 24 pieces, receiving 5 cartons adds 120 pieces.

### What we will not build now

- The map will be 2D, not 3D.
- The system will send emails, not SMS messages.
- Payments will be tests only. Payments to suppliers will be recorded, not made online.
- There will be no special rules for medicine or cold storage.
- There will be no live chat between users, and shops will not have their own login or portal.

### If there is extra time

The team can add product import from a CSV file, a view of stock on a past date, and a performance score for suppliers.

### If there is not enough time

The team will drop small parts in this order: offline scanning, AI answers from documents, the delivery code, and expiry-based transfer suggestions. All 12 features will still exist without these parts. Purchasing, receiving, stock reservation and delivery must never be dropped.

## How goods move through the system

Goods can be sold only after staff have checked and stored them. Damaged and returned goods go to quarantine, where a manager decides what happens next.

Main workflow, from purchase to delivery (the original diagram, written as text):

```text
Purchase order → Supplier accepts → Goods arrive → Quality check
  ├─ Good pieces → Shelf (available) → Sales order confirmed (reserved) → Pick and pack → Delivery
  └─ Damaged pieces → Quarantine → Manager decides
Returned goods → Quarantine → Manager decides
```

### Example

A company receives 100 pieces, and 10 of them are damaged. A customer then orders 20 pieces. "Available" means the goods that can still be sold.

| Step | In the warehouse | Damaged | Reserved | Available |
| --- | --- | --- | --- | --- |
| The goods are received and stored | 100 | 10 | 0 | 90 |
| The order for 20 pieces is confirmed | 100 | 10 | 20 | 70 |
| The 20 pieces leave the warehouse | 80 | 10 | 0 | 70 |

### Rules the system must always follow

1. Stock can never go below zero.
2. The same goods can never be reserved for two orders.
3. Every stock change is saved permanently. A mistake is corrected with a new entry, and the old entry stays.
4. The batch that expires first is sold first. Expired or blocked batches cannot be sold.
5. Goods in transfer are added to the new warehouse only after that warehouse confirms them.
6. The server checks the user's company, role and warehouse before every action.

## Technology

The frontend will use Next.js and the backend will use NestJS. The proposal must name at least two technologies that the course did not teach. The team can name NestJS and PostgreSQL with Prisma, after checking them against the course outline.

| Part | Tool | Why we need it |
| --- | --- | --- |
| Frontend | Next.js, TypeScript, Tailwind CSS, RTK Query | The first three are already in the project repository. RTK Query loads data from the backend. |
| Backend | NestJS | It gives all six members the same structure to follow. |
| Database | PostgreSQL on Neon, with Prisma | It keeps stock figures correct when several people work at the same time. |
| Login | Better Auth, with email and Google login | It also supports companies and their members. The team must first test it with NestJS. |
| AI | Free models on OpenRouter | The team already used OpenRouter in the course. The free limit is about 50 requests a day. |
| Document search | pgvector | It helps the AI assistant find the right part of a company document. |
| Fast temporary storage | Redis | The team will decide later where to use it. Saving repeated AI answers is one option. |
| Offline scans | IndexedDB | This storage is built into the browser, so staff do not install anything. |
| Email | Nodemailer with a team Gmail account | It works without a domain. Gmail allows about 500 emails a day. |
| Payment | Stripe test mode | If Stripe does not accept an account from Bangladesh, the team will use the SSLCommerz test system. |
| Testing | Jest, and Playwright if time allows | Jest checks the stock calculations. Playwright checks the main steps in a real browser. |
| Automatic checks | GitHub Actions | It builds and tests the code in every pull request. |
| Error reports | Sentry, UptimeRobot and Pino | They tell the team when something breaks, so nobody has to keep checking the logs. |
| Hosting | Vercel | It can run both [Next.js and NestJS](https://vercel.com/docs/frameworks/backend/nestjs). |

The project does not need Socket.IO, because there is no live chat. Screens will load new data every few seconds instead. The browser should call the backend through the frontend's address, because two separate vercel.app addresses cannot share a login cookie.

### Barcode library

The team will test these options and choose one:

| Option | Advantage | Limitation |
| --- | --- | --- |
| zxing-wasm | It reads both barcodes and QR codes. | The team must build the camera screen. |
| html5-qrcode | It includes a ready camera screen. | The team must check whether it is still updated. |
| [Quagga2](https://github.com/ericblade/quagga2) | It is updated regularly and supports Safari on iPhone. | It does not read QR codes. |
| Barcode Detection API | It is built into some browsers. | It does not work on iPhone. |

To compare them, scan 10 real products in low light with one Android phone and one iPhone. Choose the option that reads quickly and correctly on both.

### How AI will be used

- The AI assistant shows only the information that the user is allowed to see.
- The AI can explain and suggest, but it cannot change stock or place an order.
- Normal code calculates the reorder quantity, and the AI only explains the result.
- All other features continue to work if the AI service is unavailable.

### Database

All six members will connect to one shared development database on Neon. The live site will use a separate database, so testing cannot damage live data. Only one person at a time should change the database structure, and that person must inform the others.

The team's current ERD has 26 tables. It needs these additions:

- Batches need a number, an expiry date and a status. Stock and stock movements must be linked to a batch.
- Supplier accounts must be able to connect to several companies.
- Managers need a permission to approve purchase orders, with a maximum amount. Staff need a permission to take sales orders, and each sales order must store who entered it and who confirmed it.
- Products need buying and selling prices, a barcode and a carton size.
- Deliveries need a tracking link and a delivery code.
- New tables are needed for subscriptions, customer returns, company documents, email history and AI history.
- Each barcode scan needs its own ID, so that it is counted only once.
- Every table that holds company data needs a company ID.

## Work plan

The team will plan the project together. After that, each member will build complete features, including both the backend and the frontend.

### Before coding starts

1. The team reviews and approves this brief.
2. The team writes the proposal. Shakil must email it by 10:00 AM Bangladesh time on Dec 16, 2026.
3. The team writes the PRD, which explains the exact rules of each feature.
4. The team updates the ERD and agrees on the final database structure.
5. The team makes a UI prototype and then designs the screens for each role in Figma.
6. The team studies NestJS together for two days. By the end, each member should be able to build a small API.

### The 14 days of building

| Days | Work | Result |
| --- | --- | --- |
| 1–3 | The whole team builds the shared base: login, roles, company data separation, the stock module and the first deployment. | A user can log in to the live site and see only their own company. |
| 4–7 | The team builds features 1 to 5 and the dashboard. | One product can move from purchase order to delivery. |
| 8–11 | The team builds features 6 to 11, the landing page, the subscription plans and the demo import. | All 12 features work with the sample data. |
| 12–14 | The team fixes problems, tests everything, adds the demo login buttons, writes the README and practises the demo. No new features are added. | The full demo runs twice without an error. |

### Dividing the work

The six members will share the 12 features and the basic parts. The team will decide who builds what after the PRD and ERD are ready.

All features must use the same stock module to change stock. No member should write a separate stock calculation.

### How we use Git

1. Each member creates a branch named after their feature and pushes their work to it.
2. The member opens a pull request into the `development` branch.
3. The repository owner, Zarif, reviews the pull request and merges it.
4. When all the work is finished and tested, Zarif merges `development` into `main`.

Nobody pushes directly to `development` or `main`. Nobody commits `.env` files, because they contain passwords and keys.

### README

Recruiters will read the README before they read the code. It must include:

- a short description of the problem and the solution
- a link to the live site and instructions for the demo login
- screenshots of the main pages
- a diagram that shows how the parts of the system connect
- the reasons for choosing NestJS and PostgreSQL
- the real test results

## How we will know it works

- [ ] A product can move from purchase order to delivery without anyone editing the database by hand.
- [ ] When 50 orders for one piece each are confirmed at the same moment and only 10 pieces are left, exactly 10 orders succeed.
- [ ] A user cannot open another company's data, even by changing the page address.
- [ ] A recall shows every customer who received the faulty batch.
- [ ] Sending the same barcode scan twice changes the stock only once.
- [ ] A new owner can register, import the demo data and start using the system without help.

The team will record the real test results. Only those results may be used in the README and the presentation.

## Demo story

1. A customer reports that a batch of juice is faulty.
2. The manager blocks the batch, so nobody can sell it.
3. The system lists every shop that received it, and the manager sends them a recall email.
4. A new delivery arrives, and staff scan it with a phone.
5. The new stock figure appears on the dashboard.

The team can also show offline scanning during an online meeting. Only the phone goes into airplane mode, while the laptop stays connected. The phone cannot share its own screen while it is offline, so the team shows it on the laptop through a USB cable or a webcam.

## Risks

| What could go wrong | What we will do |
| --- | --- |
| Learning NestJS takes more than two days. | One member builds an example module, and the others follow it. |
| The team cannot finish everything in 14 days. | The team finishes the main steps by day 7 and then drops the small parts listed above. |
| Stripe does not accept an account from Bangladesh. | The team tests this before sending the proposal and uses SSLCommerz if needed. |
| Gmail blocks the emails. | The team tests email early. Every email is also saved inside the application. |
| The free AI limit runs out during the demo. | The team prepares the demo questions and saves their answers in advance. |
| One company sees another company's data. | One shared check protects all company data, and automatic tests confirm it. |

## Decisions the team still needs to make

The first four decisions must be made before the proposal is sent.

| Question | Recommendation |
| --- | --- |
| Is Mojud the final name? | Use it for now. Ask a few people outside Bangladesh whether it is easy to say and remember. |
| Does everyone agree with the 12 features? | Approve the list in this brief. |
| Which technologies did the course not teach? | Check the course outline, and then choose at least two. |
| Will the backend change from Express to NestJS? | Agree on this with Zarif, because the repository currently uses Express. |
| What happens when the free trial ends? | Let users view their records, but require a plan for new purchase orders and receiving. |
| How many plans will there be, and what will each include? | Offer two or three plans with different limits on warehouses and users. |
| Can a manager approve purchase orders? | Yes, if the owner gives permission and sets a maximum amount. The owner is always notified. |
| When do the 14 days start? | Start after the planning, design and NestJS study, if the rules allow it. |
| How long is the final presentation, and is it live? | Ask Programming Hero. |
