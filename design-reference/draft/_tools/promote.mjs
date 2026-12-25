// Copies one screen's spec out of draft/ so the skill's lock script can work on it.
//   node design-reference/draft/_tools/promote.mjs WM-14
// It prints the lock command to run next. Nothing in draft/ changes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { screens } from './manifest-data.mjs';

const draft = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const id = (process.argv[2] || '').toUpperCase();
const s = screens.find((x) => x.id === id);
if (!s) { console.error(`Usage: promote.mjs <screen ID>. Known IDs: ${screens.map((x) => x.id).join(' ')}`); process.exit(1); }
const from = path.join(draft, s.group.dir, s.folder, 'variants.mjs');
const src = path.join(path.dirname(draft), 'source');
fs.mkdirSync(src, { recursive: true });
const name = `${s.id.toLowerCase()}-${s.folder.replace(/^\d+-/, '')}-variants.mjs`;
fs.writeFileSync(path.join(src, name), fs.readFileSync(from, 'utf8').replaceAll("'../../_shell/", "'../draft/_shell/"));
console.log(`Copied to design-reference/source/${name}\nNow run:\n  node .claude/skills/system-x-create-ui-variations/scripts/lock.mjs design-reference/source/${name} <variation number>`);
