# Warehouse transfers (TRF)

Sources: PRD feature 6, "Order statuses: Transfer", "Stock rules"; project context related workflows.

## Business rules

- **BR-TRF-001** A transfer moves goods from a source warehouse to a different destination warehouse of the same company. It has lines of product, batch (if tracked), source shelf and quantity. `[PRD]` (warehouses, products, batches, quantities) `[Derived]` (shelf)
- **BR-TRF-002** The owner, or a manager of the source warehouse, creates the transfer as Draft and sends it. Whether that manager must also manage the destination: `DEC-26`. `[PRD]`
- **BR-TRF-003** Only available pieces can be transferred: no quarantine, reserved, expired or blocked pieces. Availability is checked when the transfer is sent (In transit). Whether a Draft holds stock: `DEC-26`. `[PRD]` (only available) `[Derived]` (check at send)
- **BR-TRF-004** When the goods leave, the manager marks the transfer In transit. The source loses the pieces (`TRANSFER_OUT`) in one transaction. `[PRD]`
- **BR-TRF-005** Goods in transit belong to the available stock of neither warehouse. `[PRD]`
- **BR-TRF-006** At the destination, staff, a manager or the owner count the goods and enter good, damaged and missing pieces per line. Good + damaged + missing must equal the quantity sent. Good pieces go to a destination shelf, damaged pieces to quarantine. `[PRD]` (fields) `[Derived]` (must add up)
- **BR-TRF-007** If all pieces arrive good, the status is Received. Otherwise it is Received with a difference; both managers see the difference and the owner is notified. The difference stays in a report. `[PRD]` Accounting for missing pieces: `DEC-27`.
- **BR-TRF-008** Only a Draft can be cancelled. `[PRD]`
- **BR-TRF-009** Batch and expiry stay the same after a transfer. `[Derived]`

### Transfer suggestions

- **BR-TRF-020** The system suggests a transfer when a batch will probably not sell before it expires in its warehouse, but another warehouse sells that product faster. The manager decides. Suggestions never move stock by themselves. `[PRD]`
- **BR-TRF-021** Sales speed uses the same 30-day average as the reorder planner (`BR-INS-001`). Suggested quantity = pieces that will not sell before expiry. `[PRD]` (example) `[Derived]` (formula)
- **BR-TRF-022** Suggestions can be left out of the first version (PRD "Parts that can come later" #5). `[PRD]`

## Status workflow

| From | To | Trigger | By | Guards and effects |
| --- | --- | --- | --- | --- |
| — | Draft | Create | Owner; source manager | — |
| Draft | In transit | Goods leave | Owner; source manager | Available check; `TRANSFER_OUT` |
| Draft | Cancelled | Cancel | Owner; source manager | No stock effect |
| In transit | Received | All pieces good | Destination staff, manager, owner | `TRANSFER_IN` |
| In transit | Received with a difference | Any damaged or missing | Same | `TRANSFER_IN`, `TRANSFER_IN_QUARANTINE`, `TRANSFER_LOSS`; owner notified |

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-TRF-01 | A Draft for 50 is sent when only 40 are available. | Rejected with the available figure. |
| EC-TRF-02 | Source and destination are the same warehouse. | Rejected. |
| EC-TRF-03 | Staff of the source warehouse try to confirm arrival. | Rejected unless also assigned to the destination. |
| EC-TRF-04 | Destination enters 48 good, 0 damaged, 0 missing for 50 sent. | Rejected: does not add up to 50. |
| EC-TRF-05 | Someone cancels an In transit transfer. | Rejected. |
| EC-TRF-06 | The batch in transit is blocked. | Destination receives it; good pieces land on a shelf but are not available while blocked. `[Derived]` |

## Acceptance criteria

- **AC-TRF-01** Given 50 pieces sent, when the destination confirms 48 good and 2 missing, then the destination gains 48, the source lost 50, the status is Received with a difference, and the report shows 2.
- **AC-TRF-02** Given a transfer In transit, when available stock is read in both warehouses, then neither includes it.
- **AC-TRF-03** Given Dhaka with 200 packets expiring in 20 days, selling 5 a day, and Chattogram selling 15 a day with none left, when suggestions run, then a transfer of 100 to Chattogram is suggested.
- **AC-TRF-04** Given a reserved piece, when a manager tries to transfer it, then it is rejected.
