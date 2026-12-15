# Barcode scanning by phone (SCN)

Sources: PRD feature 8, "Not in this version", "Parts that can come later" #2.

## Business rules

- **BR-SCN-001** Staff and managers scan during receiving, picking and counting with the phone camera. The scan opens the product. `[PRD]`
- **BR-SCN-002** Every scan screen also accepts a typed barcode or product code, and product search by name, in case the camera fails. `[PRD]`
- **BR-SCN-003** An unknown barcode shows a clear message. The owner or a manager can link it to a product (`BR-CAT-004`). Staff can continue by searching the product. `[PRD]`
- **BR-SCN-004** Scans for receiving and counting work offline. The phone saves them and sends them when the connection returns. Picking needs a connection. `[PRD]`
- **BR-SCN-005** Every scan has its own ID made on the phone. If the same scan arrives twice, it is counted once. `[PRD]`
- **BR-SCN-006** The screen shows how many scans are waiting to be sent. `[PRD]`
- **BR-SCN-007** Scanning again adds one more of the same product; staff can also type a quantity. Whether a carton barcode adds a full carton: `DEC-30`. `[PRD]`
- **BR-SCN-008** When saved scans arrive, the server checks them against the current state (order still open, quantity still expected, count still assigned). Rejected scans are shown to the user with the reason; accepted scans are applied in the order they were made. `[Derived]`
- **BR-SCN-009** Scans saved offline belong to the logged-in user and company; they are not sent if the user has logged out or switched company before the connection returns. `[Derived]` (follows `BR-TEN-006`)
- **BR-SCN-010** Barcode label printing can come later (PRD "Parts that can come later" #2). `[PRD]`

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-SCN-01 | 10 cartons scanned offline; sending breaks halfway; all 10 are sent again. | 10 cartons counted, not 20. |
| EC-SCN-02 | Staff try to pick while offline. | Blocked with "Picking needs internet". |
| EC-SCN-03 | Offline receipt scans exceed what the order still expects when they arrive. | Excess scans rejected and shown; the rest applied. |
| EC-SCN-04 | An unknown barcode is scanned by staff. | Message shown; staff search by name; a manager can link the barcode later. |

## Acceptance criteria

- **AC-SCN-01** Given ten scans made in airplane mode, when the phone comes online, then each appears once in the system.
- **AC-SCN-02** Given a scan already received, when the same scan ID is sent again, then nothing changes and the original result is returned.
- **AC-SCN-03** Given scans waiting offline, when the user looks at the scan screen, then it shows the number waiting.
