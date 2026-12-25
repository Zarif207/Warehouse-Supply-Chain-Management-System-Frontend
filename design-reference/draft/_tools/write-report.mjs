// Writes REPORT.md from manifest.md, coverage.md and OPEN-QUESTIONS.md. Run it last: node design-reference/draft/_tools/write-report.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const D = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(D, f), 'utf8');
const rows = rd('manifest.md').split('\n').map((l) => l.match(/^\|\s*\[([A-Z]{2}-\d\d)\]\(([^)]*)\/screen\.md\)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/)).filter(Boolean).map(([, id, dir, name, group]) => ({ id, dir, name, group, phone: fs.existsSync(path.join(D, dir, 'sheet-mobile.png')) }));
const groups = [...new Set(rows.map((r) => r.group))];
const cov = rd('coverage.md');
const [, paths, all, ops, allOps] = cov.match(/\((\d+) of (\d+) paths, (\d+) of (\d+) operations\)/);
const [, flows, allFlows] = cov.match(/in step order \((\d+) of (\d+)\)/);
const gaps = cov.slice(cov.indexOf('**No endpoint at all'));
const questions = rd('OPEN-QUESTIONS.md').match(/\*\*(\d+) questions/)[1];
const phones = rows.filter((r) => r.phone).length;

fs.writeFileSync(path.join(D, 'REPORT.md'), `# Report

${rows.length} screens are drawn, four variations each, ${rows.length * 4} in total. ${phones} of them also have a phone sheet. The app shell, the data table, the form and the page states are drawn once in \`_shell\`.

Nothing is decided. Start with the [app shell](_shell/00-app-shell/sheet.png), because every other screen sits inside its variation 1. Then open one group after the other. [README.md](README.md) explains how to pick.

## Screens

**Shell:** [app shell, 8 variations](_shell/00-app-shell/sheet.png) · [data table, 6](_shell/01-data-table/sheet.png) · [form, 6](_shell/02-form/sheet.png) · [empty, loading, error and not allowed, 6](_shell/03-states/sheet.png)

${groups.map((g) => { const l = rows.filter((r) => r.group === g); return `### ${g} (${l.length})\n\n| ID | Screen | Sheets | Notes |\n|---|---|---|---|\n${l.map((r) => `| ${r.id} | ${r.name} | [sheet](${r.dir}/sheet.png)${r.phone ? ` · [phone](${r.dir}/sheet-mobile.png)` : ''} | [notes](${r.dir}/screen.md) |`).join('\n')}\n`; }).join('\n')}
## Coverage

| | Covered | Total |
|---|---|---|
| Paths in \`openapi.json\` | ${paths} | ${all} |
| Operations (method and path) | ${ops} | ${allOps} |
| Flows F1 to F19 | ${flows} | ${allFlows} |

**Not covered: no path and no flow is missing.** [coverage.md](coverage.md) has both tables. I compared the tables and the notes with the contract by script: every endpoint and every field name in the notes exists there, except \`pagePath\` on PA-06, which is marked as test data. The script compares names, not meaning.

The gaps go the other way. These screens need something large that the contract does not have. Smaller gaps, such as one missing field, carry a ⚠ in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

${gaps.trim()}

**Pages of the app that I did not draw:** \`/\`, \`/features\`, \`/pricing\` and \`/contact\`. They are marketing pages. No flow and no endpoint belongs to them.

## What was not checked

- **Nothing was run against the real app.** These are pictures made from HTML files. No page was opened in the app, and no request was sent to the backend.
- **No typecheck, no lint and no tests.** The app's packages were not installed, as the brief asks.
- **No accessibility pass.** Keyboard use, screen readers, focus order and contrast were not tested. The colour pair used in the charts was checked for colour blindness, nothing else was.
- **Only two sizes:** 1440 × 900, and 390 × 844 for the ${phones} phone sheets. Sizes between them and dark mode are not drawn.
- **Empty, loading, error and no-access states** are described for each screen in its notes. They are drawn once, in \`_shell/03-states\`.
- **English only.** Longer Bangla text may need more room.
- **Text that is cut off or overlaps** was checked by script on every sheet, and I looked at every sheet.

## Open questions

There are **${questions}** in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md). Each has the option I took. These three matter most:

1. **Is my reading of the brand right?** \`brand.md\` did not exist, so I wrote [design-reference/brand.md](../brand.md) from the design rules and the CSS of the app. Every sheet follows it. If something in it is wrong, it is wrong everywhere.
2. **How does stock get corrected?** No endpoint saves opening stock (CO-17), a stock count (WS-18), a return or a decision about damaged goods (WS-19). A company that starts with goods on its shelves cannot enter them, and a wrong number stays wrong. The three screens are drawn, but their buttons cannot work yet.
3. **How does an owner lock somebody out, and how do they see their plan?** No endpoint changes or switches off a member (CO-14), so a person who leaves keeps their access. No endpoint shows an owner their trial end or plan (CO-16), and the platform team cannot suspend a company or change a plan (PA-03, PA-04).

## Files I changed that I did not create

None. The branch only adds files: \`design-reference/draft/\` and \`design-reference/brand.md\`. \`BRIEF.md\` is your brief, copied unchanged from \`claude/friendly-gauss-wdza59\`. Nothing under \`src/\` changed. The backend repository was only read, and none of its files is copied here.
`);
console.log(`REPORT.md: ${rows.length} screens, ${phones} phone sheets, ${questions} questions`);
