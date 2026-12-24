#!/usr/bin/env node
// Lock the variant the user picked.
//   node lock.mjs <root>/source/<section>-variants.mjs <n> [--note "what the user said"]
// Writes: reference/<section>-<n>.png (full size), sections/NN-<section>.md (spec with exact markup/CSS),
//         locked.json, and refreshes the index table + prompt in instruction.md.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chrome, shoot } from './lib.mjs';

const [specArg, nArg] = process.argv.slice(2);
const i = process.argv.indexOf('--note');
const note = i > -1 ? process.argv[i + 1] : '';
const specPath = path.resolve(specArg || '');
const n = Number(nArg);
if (!specArg || !fs.existsSync(specPath) || !n) {
  console.error('usage: node lock.mjs <root>/source/<section>-variants.mjs <n> [--note "..."]');
  process.exit(1);
}
const spec = (await import(pathToFileURL(specPath).href + '?t=' + Date.now())).default;
const v = spec.variants[n - 1];
if (!v) { console.error(`variant ${n} not found (spec has ${spec.variants.length})`); process.exit(1); }
const root = path.dirname(path.dirname(specPath));
const section = spec.section || path.basename(specPath).replace(/-variants\.mjs$/, '');
const frame = { width: 1440, height: 900, ...spec.frame };
for (const d of ['reference', 'sections', 'lab']) fs.mkdirSync(path.join(root, d), { recursive: true });

// 1. full-size reference PNG of the picked variant
const base = pathToFileURL(path.dirname(specPath) + path.sep).href;
const single = `<!doctype html><html><head><meta charset="utf-8"><base href="${base}">${spec.fonts ? `<link rel="stylesheet" href="${spec.fonts}">` : ''}<style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:${frame.width}px;height:${frame.height}px;overflow:hidden}${spec.base || ''}${v.css || ''}</style></head><body>${v.html}</body></html>`;
const tmp = path.join(root, 'lab', section, `locked-${n}.html`);
fs.mkdirSync(path.dirname(tmp), { recursive: true });
fs.writeFileSync(tmp, single);
const ref = path.join(root, 'reference', `${section}-${n}.png`);
shoot(chrome(), tmp, ref, frame.width, frame.height, spec.wait || 6000);

// 2. locked.json (order = first lock time; re-locking a section replaces its entry, keeps its number)
const lockFile = path.join(root, 'locked.json');
const locked = fs.existsSync(lockFile) ? JSON.parse(fs.readFileSync(lockFile, 'utf8')) : [];
let entry = locked.find((e) => e.section === section);
const num = entry ? entry.num : String(locked.length + 1).padStart(2, '0');
const prevSpec = entry && entry.spec;
entry = { num, section, variant: n, name: v.name || '', reference: `reference/${section}-${n}.png`, source: `source/${path.basename(specPath)}`, spec: `sections/${num}-${section}.md`, date: new Date().toISOString().slice(0, 10), note };
const at = locked.findIndex((e) => e.section === section);
if (at > -1) locked[at] = entry; else locked.push(entry);
fs.writeFileSync(lockFile, JSON.stringify(locked, null, 2));

// 3. section spec: exact values from the source; prose sections are filled by the agent (short)
const specMd = path.join(root, entry.spec);
const keepProse = prevSpec && fs.existsSync(path.join(root, prevSpec)) ? fs.readFileSync(path.join(root, prevSpec), 'utf8').split('<!-- exact -->')[0] : null;
const prose = keepProse || `# ${num} — ${section}: variant ${n} "${v.name || ''}"

Locked ${entry.date}. Pixel target: \`${entry.reference}\` (${frame.width}×${frame.height}). Source: \`${entry.source}\` → variant ${n}.
${note ? `Owner's words: "${note}"\n` : ''}
## Where it goes
TODO(agent): exact files to create/edit in the app, and files that must not be touched.

## Content
TODO(agent): where every text, number, image and link comes from (real project data only; the demo copy is a stand-in).

## Behaviour and states
TODO(agent): hover, focus, active, empty/loading, motion. Write "none" if static.

## Responsive
TODO(agent): what changes at tablet and mobile.

## Acceptance
- [ ] Matches \`${entry.reference}\` side by side at ${frame.width}px (spacing, sizes, colours within ±2px).
- [ ] Uses the project's tokens from \`brand.md\`, not new hard-coded colours where a token exists.
- [ ] Typecheck and lint pass.
`;
fs.writeFileSync(specMd, `${prose.trimEnd()}\n\n<!-- exact -->\n## Exact markup and CSS (from the source, translate to the project's stack)\n\n\`\`\`html\n${v.html.trim()}\n\`\`\`\n\n\`\`\`css\n/* shared */\n${(spec.base || '').trim()}\n/* this variant */\n${(v.css || '').trim()}\n\`\`\`\n${spec.fonts ? `\nFonts: ${spec.fonts}\n` : ''}`);

// 4. instruction.md: create once, then refresh only the table between markers
const ins = path.join(root, 'instruction.md');
const table = ['| # | Section | Variant | Reference | Spec | Source |', '|---|---|---|---|---|---|',
  ...locked.map((e) => `| ${e.num} | ${e.section} | ${e.variant} — ${e.name} | \`${e.reference}\` | \`${e.spec}\` | \`${e.source}\` |`)].join('\n');
const rel = path.relative(process.cwd(), root).split(path.sep).join('/') || '.';
if (!fs.existsSync(ins)) {
  fs.writeFileSync(ins, `# Design reference — instruction

Every row below is a design the owner picked from rendered variations. The PNG is the pixel truth, the spec says
where it goes and where content comes from, and the source holds the exact HTML/CSS that produced the PNG.
Project tokens and taste rules: \`brand.md\`.

<!-- table -->
${table}
<!-- /table -->

## Copy-paste prompt (give this to the implementing agent, one session, unattended)

\`\`\`
Implement the locked designs listed in ${rel}/instruction.md, in table order, one commit per row.
For each row read ${rel}/brand.md, the row's spec file, its reference PNG and its source file. The PNG is the
pixel truth; the source has the exact values; the spec says which files to touch and where real content comes
from. Never invent copy, numbers, links or icons: use the project's own data. Do not build anything that is not
in a spec. After each row run typecheck + lint (and a screenshot compare if a browser is allowed here), fix your
own errors, commit, then continue without asking. When done, write ${rel}/REPORT.md: per row, files changed,
checks run, what was not verified, open questions. Then stop.
\`\`\`
`);
} else {
  const s = fs.readFileSync(ins, 'utf8');
  const next = s.includes('<!-- table -->') ? s.replace(/<!-- table -->[\s\S]*?<!-- \/table -->/, `<!-- table -->\n${table}\n<!-- /table -->`) : `${s.trimEnd()}\n\n<!-- table -->\n${table}\n<!-- /table -->\n`;
  fs.writeFileSync(ins, next);
}
console.log(JSON.stringify({ reference: ref, spec: specMd, instruction: ins }, null, 1));
