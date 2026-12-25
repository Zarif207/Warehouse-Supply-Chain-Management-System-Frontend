# CO-07 — Set up the first warehouse
**Group:** 01-company · **Role:** Owner · **Flow:** F3, step 4 → F4, steps 1–3
**Existing route:** src/app/(setup)/workspace/[companySlug]/onboarding

![The four variations](sheet.png)

Setup page. The person has no company yet, so there is no app menu. Drawn with one slim setup header shared by CO-06 and CO-07.

## Purpose
Create the first warehouse with enough shelves to receive goods today.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/warehouses` | Sends `name`, `code`, `city`, `address`. RCV and Q-01 are created with it. |
| POST | `/api/v1/warehouses/{id}/zones` | Sends `name`: “Zone A”. |
| POST | `/api/v1/zones/{id}/racks` | Once per rack: `code`, `gridX`, `gridY` for its place on the map. |
| POST | `/api/v1/racks/{id}/shelves` | Once per rack: `count`. Returns the shelf codes such as A-01-01. |

## On this screen
- Name, code, city and address of the warehouse
- Number of racks and shelves on each rack
- The shelf codes that will exist, and the two special places RCV and Q-01
- Skip, because the owner can do this later in WM-02 and WM-04

## States
- **Empty:** The form with the city filled in from the company.
- **Loading:** One button starts several calls. The button shows “Making 8 shelves”, and each finished part ticks off.
- **Error:** 409 means the code is taken: shown under Short code. If a later call fails, the warehouse is kept and the page says which racks are missing, with one button to finish.
- **Permission denied:** Only the owner reaches this page.
- **Role difference:** None.

## The four variations
1. **Counts and a rack drawing** — Two counters make the racks grow on the right with their real shelf codes. No drawing skills needed.
2. **Draw it on the floor** — A floor plan where racks are placed on a grid, with the receiving and quarantine areas in place. Best when the layout matters.
3. **Pick a size** — Four ready sizes. One click makes the zones, racks and shelves, so most owners finish in under a minute.
4. **Ends in printed labels** — The same details as a three-step list, with the barcode labels for each shelf ready to print beside it.

## Open questions
- Several calls must succeed one after another. There is no single call for the whole layout. **Taken:** the page keeps what was made and continues from there.
- The shelf labels in variation 4 are drawn on the page from the shelf code. The contract has no label or print call. **Taken:** no endpoint is needed: the page prints them itself.
