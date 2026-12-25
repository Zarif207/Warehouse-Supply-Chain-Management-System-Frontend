# Needs Shakil

Questions, decisions and backend bugs found while building the first version (the 65 screens of [priority-plan.md](priority-plan.md)). Nothing here stopped the work: each entry says what was done meanwhile.

## Decisions and questions

| # | Question | Recommendation | Done meanwhile |
|---|---|---|---|
| 1 | No email account is set for the backend (`SMTP_HOST` with a user and password), so a real person cannot confirm a new account. Which mail service should send? | Add a transactional mail service to the backend settings before real users sign up | Tests use a mail catcher on this computer |
| 2 | The live database needs `pnpm db:setup` once, or `POST /companies` answers 503. May it run there, and who runs it? | Run it once after the script is merged in the backend repo | Run only on the test database |
| 3 | The setup script is written but not committed in the backend repo, next to your own uncommitted Vercel changes. | Commit it on its own branch and open a pull request into `dev` | Left as it is |
| 4 | Advances, extra payments and the limits after a trial have no entry in [missing-apis.md](missing-apis.md). | Write the entries before building those later screens | Left out |
| 5 | The link in the confirm-email message always returns to the login page, so an invited person could lose their invitation there. May the browser keep the invitation link until it is accepted (7 days at most)? | Yes. Better later: the backend accepts a safe return address | It is kept in the browser; after log in the invited email goes back to the invitation |
| 6 | A new warehouse staff member can enter orders and add shops from the start (the backend switches both on), and no screen of this version can switch them off (screen 4.4 is later). Is that right? | Build 4.4 soon after this version | The team screen shows what the person can really do |
| 7 | Drawings and plans differ in small ways: the setup stepper has 3 steps, 2.3 uses a checkbox instead of a switch, 2.5 and 2.7 use the picture frame, "Save and log in" goes to the login page. Keep these? | Keep them | Built as said |
| 8 | In development, workspace pages show one Next.js note "Could not validate instant navigation". It comes from the layout that waits for `/me` before it shows a page, and was there before this work. Should the layout be changed? | Change it as its own small task | Left as it is |
| 9 | Step 4 choices the drawings do not settle: the category of a new product must be chosen (a "New category" button sits under it), an empty SKU is made by the server, only the chosen product chip shows a count, the pill on a product says Low or Out by free pieces (the server's rule), and whole amounts are written without ".00" on every screen. Keep these? | Keep them | Built as said |
| 10 | Purchase orders, where the API gives less than the drawing: the list shows "Pieces" (ordered) instead of "received of ordered" (API-10-1), the board asks once per status, a list tab of several statuses holds the newest 100, order lines show the SKU without "24 in a carton", and the text says "the owner" because a manager cannot read the owner's name. Keep these until the gaps are built? | Keep them; build API-10-1 next | Built as said |
| 11 | Goods that expire while still waiting for a shelf cannot be moved, because putting away accepts only storage shelves. How should they leave the stock? | Clear them with a stock adjustment (a later screen) | The screen says "Tell your manager" |
| 12 | Staff may not read suppliers, so they get no "Call" button on an arrival, and putting goods away asks for both the product and the shelf code. Keep these? | Keep them; the second one stops goods landing on the wrong shelf | Built as said |
| 13 | A sales representative sees "New order" and "Record payment" on a shop that is not theirs. Hide them? | Keep them; the server refuses what is not allowed | Built as drawn |
| 14 | The supplier's receipt says "{company} owes you BDT X", but payments are not taken off (the API gives the supplier none). Change the words? | "Value of the good pieces" until API-18-2 is built | The drawn words are kept |
| 15 | The supplier's receipt "From" shows the signed-in person's name, and the delivery day starts on the wanted day (the drawing shows a day early). Keep these? | Keep them | Built as said |
| 16 | The invoice paper shows later payments and "Still to pay". Should it stay a frozen copy of the delivery day instead? | Keep it current, as drawn | Built as drawn |
| 17 | Picking and delivery choices: packing sits at `picking/{id}/pack` (the plan says `packing/{id}`), every piece must be scanned or typed before "Pack", and "Who tries again?" has an extra "Decide later". Keep these? | Keep them | Built as said |
| 18 | "To collect" shows the order total, because a delivery carries no paid amount, and there is no call for one delivery (`GET /deliveries/{id}`). Add both to the backend? | Yes, add them to [missing-apis.md](missing-apis.md) | The page shows the total and finds the delivery in the list |
| 19 | The plan of 13.2 lets every staff member take orders, the PRD asks for the sales permission. Which one? | The PRD; correct the plan | Built as the PRD says |
| 20 | On the 13.2 keypad the first digit replaces the number already there, so "+" then "2 0" gives 20, not 120. Keep it? | Keep it | Built as said |

## Backend bugs

| # | What happens | How to repeat it | What the frontend does |
|---|---|---|---|
| B1 | A payment sent again with the same `Idempotency-Key` but another `salesOrderId` returns the first payment instead of an error (seen in the source, not tried). | `POST /payments` twice with one key, changing `salesOrderId` the second time. | The screen makes a new key whenever what it sends changes |

## Not tested

- **Camera scanning.** No camera on this computer was used: codes were typed in every run.
- **A fast server.** Every check ran against the remote test database, where one save takes 8 to 17 seconds. Speed was not measured.
- **Forced loading, error, not-allowed and empty states** (faked answers) were checked on the 24 full pages and in the popups 9.2, 9.4, 11.2 to 11.4, 11.6, 13.4, 15.5 and 15.7, with their widths at 390, 768 and 1440 px. Not checked: the failed-delivery panel (15.9) and the popups of 10.3 to 10.5. You asked to stop the checks here.
- **Four tasks left unticked: 10.3, 10.4, 10.5 and 15.9.** Built and connected. Blocker: you asked me to stop testing before their popups were checked (failed save and 768 px for 10.3 to 10.5; failed reads and failed save for 15.9). The screens of steps 1 to 4 were not part of the last forced-state sweep.
- **The full story after the last edits** was not run again, as you asked. It passed at 1440 and 390 px before them. On the final code, one run at 1440 px went from the supplier order to sending the goods out; delivery and payment were not repeated.
- **A real mail service.** Confirm and invitation emails were caught on this computer.
- **Real roles with a permission switched off.** "Not allowed" was checked by faking the server's answer, and by the four logins of the story.
- **Automated tests.** The project has no test runner yet, so none were written or run.
- **The platform admin and the 34 later screens** are not part of this version. Their pages are as they were.
