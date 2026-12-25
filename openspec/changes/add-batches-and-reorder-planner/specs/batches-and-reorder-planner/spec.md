## ADDED Requirements

### Requirement: Batch page shows the journey and the recall list
The batch page SHALL show the supplier, receiving, every place where the batch is stored and every shop that received it, from the batch detail (API-12-3).

#### Scenario: Recall list
- **WHEN** a manager opens a blocked batch
- **THEN** every shop that received it is listed, and a shop without an email shows its phone number

#### Scenario: Unblock needs a reason
- **WHEN** a manager unblocks a batch without writing a reason
- **THEN** the form shows an error and sends nothing

### Requirement: Reorder planner suggests, never orders
The reorder planner SHALL list the backend suggestions with days left and the suggested quantity, and SHALL create only a draft purchase order that still needs approval.

#### Scenario: Not enough data
- **WHEN** the backend says that a product has too few sales days (API-12-5)
- **THEN** the row says there is not enough data and offers no draft

#### Scenario: Draft from a suggestion
- **WHEN** the manager changes the quantity and creates a draft
- **THEN** the purchase-order form opens with that supplier, warehouse, product and quantity
