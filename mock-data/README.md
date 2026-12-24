# Mock data (draft)

Example requests and responses for the Mojud API: sixty days of business for a demo company, City Traders. Every name, phone number and barcode is invented.

The field names are a draft and can change until the real endpoints are built. The [API contract plan](https://github.com/Zarif207/Warehouse-Supply-Chain-Management-System-Backend/blob/main/docs/api/README.md) shows which page uses which endpoint.

| Folder | What it holds | Use it for |
|---|---|---|
| `api/` | One complete response per endpoint that loads data. Lists are cut to 20 rows | Building a page |
| `commands/` | The request to send and the response to expect, for endpoints that change something | Building forms and buttons |
| `api/errors/` | One example per error code | Error, "no permission" and field error states |
| `records/` | All rows behind a list. Some very long lists are cut | Trying search, filters, tabs and paging |

[INDEX.md](INDEX.md) lists every endpoint with its file.

## How to use it

1. Find the endpoint of your page in `INDEX.md`.
2. Copy the rows you need from `data` into your module's `*.demo.ts` file, and change its types to match.
3. Do not import these files from `src`. They must never reach production (see `.ai/rules/api.md`).

## Good to know

- "Today" in the data is 19 December 2026, 14:00 in Bangladesh. Compare dates with that day, not with the real clock.
- Money is a string such as `"1260.00"`. Quantities are pieces.
- Status values are uppercase, such as `OUT_FOR_DELIVERY`. The page turns them into labels.
- The same record has the same id in every file.
- The delivery code for every delivery that is out is `482913`.
- A `note` in a `commands/` file means the team still has to decide something there. The Q numbers are in the backend's [open questions](https://github.com/Zarif207/Warehouse-Supply-Chain-Management-System-Backend/blob/main/docs/planning/OPEN-QUESTIONS.md).
- Login has no example, because the login library defines those requests.

Good records to open first:

| Open | To see |
|---|---|
| `SO-5531` | Delivery with a return, two invoice versions, paid in two parts |
| `SO-5540` | Confirmed order that became short because its batch was blocked |
| `PO-1046` | Order received with 10 damaged pieces |
| `TR-21` | Transfer with one piece damaged and one missing |

## Updating

These files are a copy from the backend repository, commit `c7c0646`. Do not edit them by hand. When the backend data changes, copy `mock-data/output` (`api`, `commands`, `records`) again and update the commit above.
