# Platform owner screens

Two versions per screen (A is left on the sheet, B is right). A box is ticked only after the owner picks and the
pick is locked with `lock.mjs`. Frame and drawings: `source/platform-kit.mjs`.

| Done | # | Screen | Spec in `source/` | Latest sheet in `lab/` | Pick and notes |
|---|---|---|---|---|---|
| [x] | 1 | Dashboard | `platform-dashboard-variants.mjs` | `platform-dashboard/sheet-r1.png` | A locked: `reference/platform-dashboard-1.png`, `sections/53-*.md` |
| [ ] | 2 | Companies | `platform-companies-variants.mjs` | `platform-companies/sheet-r3.png` | waiting |
| [x] | 3 | One company, open | `platform-company-window-variants.mjs` | `platform-company-window/sheet-r1.png` | B locked: `reference/platform-company-window-2.png`, `sections/54-*.md` |
| [x] | 4 | Plans | `platform-plans-variants.mjs` | `platform-plans/sheet-r2.png` | B locked: `reference/platform-plans-2.png`, `sections/55-*.md` |
| [x] | 5 | Subscriptions and trials | `platform-subscriptions-variants.mjs` | `platform-subscriptions/sheet-r2.png` | B locked: `reference/platform-subscriptions-2.png`, `sections/56-*.md` |
| [x] | 6 | Problem reports | `platform-reports-variants.mjs` | `platform-reports/sheet-r1.png` | B locked: `reference/platform-reports-2.png`, `sections/57-*.md` |
| [x] | 7 | One problem report | `platform-report-variants.mjs` | `platform-report/sheet-r1.png` | B locked: `reference/platform-report-2.png`, `sections/58-*.md` |
| [x] | 8 | System | `platform-system-variants.mjs` | `platform-system/sheet-r1.png` | A locked: `reference/platform-system-1.png`, `sections/59-*.md` |

Data on the sheets comes from the local demo. Problem reports, service health and settings come from the demo data
helper, not from the real backend. The clock times ("12:15 pm", "4:16 pm") are placeholders.

Not drawn yet: the confirm and result steps for suspend, change plan and save settings; phone widths.
