// Collects every open question from the screen folders into OPEN-QUESTIONS.md, so the log and the screens cannot drift.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { groups, rowsOf } from './manifest-data.mjs';
import { inputs } from './open-inputs.mjs';

const draft = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = async (rel) => { const f = path.join(draft, rel, 'variants.mjs'); return fs.existsSync(f) ? (await import(pathToFileURL(f).href)).doc : null; };
let count = 0;
const row = (id, q, a) => { count += 1; return `| ${id} | ${q} | ${a} |`; };
const out = [];
const table = (title, rows) => { if (rows.length) out.push(`## ${title}\n\n| Screen | Question | What I drew |\n|---|---|---|\n${rows.join('\n')}\n`); };
table('Inputs and the whole run', inputs.map(([q, a]) => row('ALL', q, a)));
const shell = [];
for (const d of fs.readdirSync(path.join(draft, '_shell')).filter((x) => /^\d\d-/.test(x))) { const doc = await read(`_shell/${d}`); for (const [q, a] of doc?.open || []) shell.push(row(doc.id, q, a)); }
table('_shell', shell);
const gaps = [];
for (const g of groups) {
  const rows = [];
  for (const s of rowsOf(g)) { const doc = await read(`${g.dir}/${s.folder}`); if (!doc) continue; for (const [q, a] of doc.open || []) { rows.push(row(s.id, q, a)); if (/⚠|no endpoint/i.test(q)) gaps.push(s.id); } }
  table(g.dir, rows);
}
fs.writeFileSync(path.join(draft, 'OPEN-QUESTIONS.md'), `# Open questions

I did not stop to ask. Each line is a question I met while drawing, and the option I took. Change any of them later by naming the screen ID.

**${count} questions.** A ⚠ marks something the screen needs that no endpoint in \`openapi/openapi.json\` provides.

${out.join('\n')}`);
console.log(`${count} questions; screens with a missing endpoint: ${[...new Set(gaps)].join(', ')}`);
