# Stock counts and corrections (CNT)

Sources: PRD feature 7, feature 8 (offline counting), "Stock rules".

## Business rules

- **BR-CNT-001** The owner or a manager of the warehouse starts a count for a shelf, a rack or a whole warehouse and assigns it to a staff member (or counts it themselves). `[PRD]`
- **BR-CNT-002** The counter enters or scans the quantity per product and batch on each shelf. They can add a product or batch the system does not expect there. Counting can be done offline (`BR-SCN-004`). `[PRD]` (enter or scan, offline) `[Derived]` (unexpected items)
- **BR-CNT-003** The counter never sees the system's figure while counting. `[PRD]`
- **BR-CNT-004** When the count is submitted, the system compares it with its figures at that time. Lines with no difference close; lines with a difference wait for approval. `[PRD]`
- **BR-CNT-005** For a difference, a manager or the owner approves it or asks for a recount. A correction needs one reason: damaged, lost, found, expired or entry mistake. `[PRD]`
- **BR-CNT-006** Nobody can approve a count they counted themselves, except the owner. `[PRD]`
- **BR-CNT-007** Stock changes only after approval, through a `COUNT_ADJUSTMENT` ledger entry that records the difference, the reason, the counter and the approver. `[PRD]`
- **BR-CNT-008** If stock moves on a shelf during the count (any ledger entry for that shelf between start and submit), the system asks for a new count of that shelf. `[PRD]` Freezing a shelf during counting: `DEC-28`.
- **BR-CNT-009** A correction cannot make stock lower than the quantity reserved on that shelf and batch. The manager must first change or cancel an order. `[PRD]`
- **BR-CNT-010** Quarantine stock is counted separately from shelves; whether counts include quarantine: `DEC-28`.

## Status workflow

| From | To | Trigger | By |
| --- | --- | --- | --- |
| — | Assigned | Start and assign | Owner; manager (W) |
| Assigned | Submitted | Counter submits | Assigned counter |
| Submitted | Closed | No differences | System |
| Submitted | Waiting for approval | Differences found | System |
| Waiting for approval | Approved | Approve with reason per line | Owner; manager (W), not the counter |
| Waiting for approval | Recount requested | Ask for new count | Owner; manager (W) |
| Recount requested | Submitted | Counter submits again | Assigned counter |
| Assigned | Cancelled | Cancel before submit | Owner; manager (W) `[Derived]` |

Status names here are `[Derived]`; the PRD defines the steps but not names.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-CNT-01 | A manager counts a shelf and tries to approve the difference. | Rejected; another manager or the owner approves. |
| EC-CNT-02 | The owner counts and approves their own count. | Allowed. |
| EC-CNT-03 | A sale leaves a shelf while it is being counted. | That shelf needs a recount; other shelves continue. |
| EC-CNT-04 | A count shows 15 on a shelf with 20 reserved. | Approval is rejected until orders are changed. |
| EC-CNT-05 | A correction is approved without a reason. | Rejected. |

## Acceptance criteria

- **AC-CNT-01** Given 50 packets in the system and 47 counted, when a manager approves with reason "lost", then stock becomes 47 and the ledger shows −3, the reason, the counter and the approver.
- **AC-CNT-02** Given a count with a difference, when it is submitted and not yet approved, then stock has not changed.
- **AC-CNT-03** Given a staff member counting, when they open the count screen, then no system quantities are shown.
