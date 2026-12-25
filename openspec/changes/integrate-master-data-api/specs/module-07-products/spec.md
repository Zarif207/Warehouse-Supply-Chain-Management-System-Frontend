## ADDED Requirements

### Requirement: Screen 7.1 Product catalog
The catalogue SHALL load the next products while scrolling, without a button, and SHALL keep the place when a person comes back from a product.

#### Scenario: Scroll to the end
- **WHEN** the last row comes into view
- **THEN** the next page is added once, without a jump

#### Scenario: Come back (later, with 7.3)
- **WHEN** the person opens a product and goes back
- **THEN** the same cards and scroll position show

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 7.1 in `screens/07-products.md` shows, and the page header stays

### Requirement: Screen 7.2 New product
The drawer SHALL add a product with name and prices as the only required fields and SHALL warn, not refuse, when the selling price is below the buying price.

#### Scenario: Add several
- **WHEN** the manager presses Save and add another
- **THEN** the product is saved, a toast confirms it and the empty form keeps category and supplier

#### Scenario: Loss
- **WHEN** selling is below buying
- **THEN** the line shows the loss in the error colour and saving still works

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 7.2 in `screens/07-products.md` shows, and the page header stays

### Requirement: Screen 7.3 Product detail
The page SHALL draw the stock of the last six days from the movements and mark the reorder line.

#### Scenario: Order more
- **WHEN** the manager presses Order more
- **THEN** 10.2 opens with the main supplier and this product filled in

#### Scenario: Stop selling with stock
- **WHEN** the owner stops a product with 90 pieces
- **THEN** the question names the 90 pieces before anything changes

#### Scenario: Not allowed or no data
- **WHEN** the caller may not see the screen, or the read answers with no rows or with an error
- **THEN** the no-permission, empty or error state written for 7.3 in `screens/07-products.md` shows, and the page header stays

### Requirement: Loading and company change on screens 7.1 to 7.3
These screens SHALL keep their header, titles and buttons while data loads, show a skeleton only where data is missing, and SHALL never show data of another company.

#### Scenario: First load
- **WHEN** the data has not arrived yet
- **THEN** only the areas that wait for data show a skeleton in the shape of the content

#### Scenario: Another company is chosen
- **WHEN** the person switches to another company or signs in as somebody else
- **THEN** the cache is cleared and no value of the former company shows, not even for a moment
