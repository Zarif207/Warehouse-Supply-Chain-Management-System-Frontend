# Browser findings

Problems seen while checking the built screens with Playwright, module by module. Nothing is fixed while testing: all of them are collected here first, then fixed together.

| Status | Meaning |
|---|---|
| open | Seen, not fixed |
| fixed | Fixed, not yet seen again in the browser |
| checked | Fixed and seen working |

| # | Module and screen | Width | What happens | How to repeat it | Status |
|---|---|---|---|---|---|
| 1 | 10.2 New purchase order | 1440 | For a supplier with no linked products the cards show no buying price and "Price each" starts empty, although the product has a buying price | Owner, New purchase order, choose Golden Grain Mills, add Mango juice | fixed, checked |
| 2 | 18.3 Portal orders, 18.4 Portal order | 1440 | The line between the steps is drawn over the circles: it crosses the check marks and the red dot | Supplier, open an accepted order | fixed, checked |
| 3 | 11.2 Count a delivery | 1440 | Before anything is typed the main button reads "Save the receipt" (greyed out) instead of "Next: check quality" | Staff, Arrivals, "Count this delivery" | fixed, checked |
| 4 | 10.6 Follow a purchase order | 1440 | After the goods are on a shelf the page still says the good pieces are "Waiting for a shelf" (this call does not say whether they were put away) | Owner, open a received order after putting it on a shelf | fixed, checked |
| 5 | 13.1 Sales orders, 10.1 board, 9.1 Shops (every chip row) | 1440, 390 | The row of chips shows a grey scrollbar when the chips do not fit | Manager, Sales orders; on a phone also Purchase orders and Shops | fixed, checked |
| 6 | 15.4 Pack an order, 13.5 Order | 1440 | Times are written three ways: "Last scans" writes 20:35, the delivery map writes "8:38 PM", the other screens write 8:35 pm | Staff, Pack an order, scan a code | fixed, checked |
| 7 | 15.6 Dispatch | 1440 | The card of the chosen stop is a bar across the whole page that covers the bottom of the map and its legend; the map is taller than the screen | Manager, Dispatch | fixed, checked |
| 8 | 15.8 Complete a delivery, 11.3 Save the receipt (every slow save) | 1440, 390 | The server took longer than 15 s: the page said "Could not reach the server" although the delivery was saved. Pressing again then shows the old payment as "Paid before" together with the same amount typed again ("BDT 600 goes to older bills"). It was not counted twice | Staff, deliver with BDT 1,000 while the server is slow | fixed, checked |
| 9 | 14.4 Bills and payments | 1440 | A paid order shows its payments as small buttons; the drawing shows the same filled bar as an open order | Owner, a shop with a paid order, "Bills and payments" | fixed, checked |
| 10 | 14.3 Record a payment | 1440 | From the shop page the dialog opens over "Bills and payments"; the plan says over the shop page | Owner, shop page, "Record payment" | fixed, checked |
| 11 | 14.2 Invoice | 1440 | The line under the invoice ("Prices include VAT. Entered by ...") is semibold; the drawing has it in small regular grey | Open any invoice | fixed, checked |
| 12 | 10.2 New purchase order | 390 | The sheet says "Your order" twice, one under the other | Owner on a phone, New purchase order, add a product, "See order" | fixed, checked |
| 13 | 10.6 Follow a purchase order | 390 | Before the supplier answered, the step line says "Step 3 of 5: Accepted", which reads as already accepted | Owner on a phone, open a sent order with no answer | fixed, checked |
| 14 | 11.2 Count a delivery (and the other dialogs that the plan says are full screen) | 390 | The dialog is not full screen: the number pad is cut off and needs scrolling | Staff on a phone, Arrivals, "Count this delivery" | fixed, checked |
| 15 | 15.8 Complete a delivery | 390 | In the bottom bar "Not delivered" stands above the main button; every dialog has the main button on top | Staff on a phone, "I am there" | not a bug: the plan puts the text button above |
| 16 | 9.3 Shop detail | 390 | In the round button "Record payment" the two lines of text are not centred | Owner on a phone, open a shop | fixed, checked |
| 17 | 14.3 Record a payment | 390 | The names of the payment methods break inside a word: "bKas / h", "Naga / d", "Bank / trans / fer" | Owner on a phone, shop, "Record payment" | fixed, checked |
| 18 | 14.1 Invoices | 390 | The days under the chart run into each other ("19 Dec 20 Dec 21 Dec") | Owner on a phone, Invoices | fixed, checked |
| 19 | 13.5 Order | 1440 | "Record payment" shows on an order that was not delivered; the backend refuses a payment before delivery | Staff, an order whose delivery failed | fixed, checked |
| 20 | 11.5 Put away, a product with no shelf yet | 1440 and 390 | Typing a real shelf code before choosing one said "Take it to the shelf above", though no shelf was named | Put away a new product, scan it, type A-01-04 without choosing a shelf | fixed, checked |
| 21 | 10.1 Purchase orders board, not allowed | 1440 | Each column said "We could not load this" instead of saying the page is not allowed | Open the board while the server answers 403 | fixed, checked |
| 22 | 10.2 New purchase order, not allowed | 390 | The form stayed open with nothing that said it is not allowed; a failed warehouse or supplier read showed grey boxes for ever | Open the page while the server answers 403 | fixed, checked |
| 23 | 18.2 Supplier home, not allowed | 1440, 390 | The page said "We could not load this" instead of saying it is not allowed | Supplier, open the home while the server answers 403 | fixed, checked |
| 24 | 9.2 New shop, new product (side panels) | 390 | A list the form needs that failed to load (sellers, categories, suppliers) left an empty choice with no message | Open the panel while that read fails | fixed, checked |
| 25 | 15.9 Failed delivery | 390 | The same for the list of other drivers | Open the panel while that read fails | fixed (not seen in the browser) |
| 26 | Every popup and section that reads data, not allowed | 768 | It said "We could not load this" with a Try again button instead of saying it is not allowed | Open Assign a delivery while the server answers 403 | fixed, checked |
| 27 | 11.6 Put goods on a shelf | 768 | When the shelves did not load there was no Try again, and the panel said no shelf holds the product | Open the panel while the shelf read fails | fixed, checked |
