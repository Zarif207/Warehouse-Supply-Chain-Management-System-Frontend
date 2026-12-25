# Open questions

I did not stop to ask. Each line is a question I met while drawing, and the option I took. Change any of them later by naming the screen ID.

**16 questions.** A ⚠ marks something the screen needs that no endpoint in `openapi/openapi.json` provides.

## Inputs and the whole run

| Screen | Question | What I drew |
|---|---|---|
| ALL | `_backend/` was not on any frontend branch. | Read `docs/business-flow.md`, `docs/PRD.md` and `openapi/openapi.json` from the backend repository, branch `dev`, read only. Nothing from it is copied here. |
| ALL | `design-reference/brand.md` did not exist. | Wrote it from `.ai/rules/design-system.md`, `.ai/PROJECT-CHOICES.md` and `src/app/globals.css`. Please check it: it is my reading of the brand, not yours. |
| ALL | `design-reference/hero/v1/` did not exist. | Used the home page hero on `development` as the visual reference: ink surface with a dot grid, one pink accent, white floating cards, flat isometric drawings. |
| ALL | The worked example has one product, one supplier and one shop. Lists need more rows. | The worked example always leads. Every other row comes from `mock-data/records`, which describes the same company, City Traders. |
| ALL | `mock-data` also has a PO-1071, an SO-5531, a credit limit of BDT 10,000 for Karim Store and an approval limit of BDT 50,000 for Sadia. The worked example says otherwise. | The worked example wins everywhere: PO-1071 is Fresh Foods for BDT 5,000, Karim Store has a limit of BDT 5,000 and Sadia approves up to BDT 3,000. |
| ALL | Order numbers in the example do not follow the dates in `mock-data` (SO-5531 sits next to SO-5607). | Kept both, because the numbers are the brief’s own. Treat them as sample data. |
| ALL | The business flow never names the owner. | Used “Shakil”, the owner in `mock-data`. |
| ALL | The brief counts nine public pages; `development` has ten. | Counted ten in the manifest. `/`, `/contact`, `/features` and `/pricing` are marketing pages with no flow, so they are not drafted. |
| ALL | The frontend `docs/PRD.md` is version 1.0 and differs from the backend PRD. | Followed the backend PRD and business flow, as the brief asks. |
| ALL | The business flow has no sales representative role, but the contract still returns `isSalesRep`, `canAddShops` and `assignedSr`. | No separate sales role is drawn. Staff enter orders; the two switches appear on the member access screen because the contract has them. |
| ALL | The Bangla names and labels have no approved translation. | Everything is in English. |

## _shell

| Screen | Question | What I drew |
|---|---|---|
| SH-0 | Does the menu show counts next to each page? | yes for tasks and for lists that wait for a person, no elsewhere. |
| SH-0 | The plan card needs the trial end date, and there is no endpoint for an owner to read the subscription. | drawn, and logged as a gap under CO-16. |
| SH-1 | Lists in the contract are paged with `page` and `limit`. Endless scrolling would need the same endpoint used differently. | page controls. |
| SH-2 | Real-time SKU check has no endpoint; a duplicate is only known after saving (409). | the error shows under the field after Save. |
| SH-3 | Can a person ask for access in the app? There is no endpoint for that. | a message to copy, or a way back to their tasks. No request button. |
