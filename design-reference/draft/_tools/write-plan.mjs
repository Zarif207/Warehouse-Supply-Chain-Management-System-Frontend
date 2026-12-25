// Writes manifest.md, coverage.md and every group README from manifest-data.mjs.
//   node design-reference/draft/_tools/write-plan.mjs <path-to-openapi.json>
// The contract lives in the private backend repository, so its path is an argument and it is never copied here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { groups, rowsOf, screens, flows } from './manifest-data.mjs';

const draft = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const repo = path.dirname(path.dirname(draft));
const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const code = (s) => '`' + s + '`';
const short = (s) => s.replace('src/app/', '');
const link = (s) => `[${s.id}](${s.group.dir}/${s.folder}/screen.md)`;
const byId = Object.fromEntries(screens.map((s) => [s.id, s]));

// ---------- manifest ----------
const L = [];
L.push('# Manifest — every screen, in journey order', '',
  `${screens.length} screens in ${groups.length} groups. Read top to bottom, it is the product's story: a company signs up, sets up, buys, stores, sells, delivers and collects, while the platform watches from outside.`, '',
  '**How to read it**', '',
  '- **Endpoints** leave out the `/api/v1` prefix. `none — gap` means a flow or an existing page needs the screen and the contract has nothing behind it. A `⚠` note means it is only partly backed.',
  '- **Existing route** is the matching folder under `src/app/`. `new` means no page exists yet. Every screen is drafted as a redesign, also when the page exists.',
  '- **Mobile? yes** means the person is on their feet, so the folder also holds `sheet-mobile.png`.',
  '- Flows F1–F19 are the P0 flows. `2.20` marks a flow the business document plans after the demo (P1 or P2); its page already exists in the app, so it is drafted too.',
  '- Groups follow the actor, so a flow can cross groups. `coverage.md` lists each flow in step order.', '');
for (const g of groups) {
  const rows = rowsOf(g);
  L.push(`## ${g.dir} — ${g.name} (${rows.length})`, '', `${g.story} Flows: ${g.flows}.`, '',
    '| ID | Screen | Group | Role | Flow | Endpoints | Existing route | Mobile? |', '|---|---|---|---|---|---|---|---|');
  for (const s of rows) L.push(`| ${link(s)} | ${s.name} | ${g.dir} | ${s.role} | ${s.flow} | ${s.eps.length ? s.eps.map(code).join('<br>') : 'none — gap'}${s.note ? `<br>⚠ ${s.note}` : ''} | ${s.route === 'new' ? 'new' : code(short(s.route))} | ${s.mobile ? 'yes' : 'no'} |`);
  L.push('');
}
// route reconciliation, read from the real tree (folder names only)
const pages = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) walk(path.join(d, e.name)); else if (e.name === 'page.tsx') pages.push(path.relative(repo, d).split(path.sep).join('/')); } })(path.join(repo, 'src/app'));
pages.sort();
const why = {
  'src/app/(public)': 'website home; its hero is the one locked design, and the website is a separate design track',
  'src/app/(public)/contact': 'website page, no flow step and no endpoint',
  'src/app/(public)/features': 'website page, no flow step and no endpoint',
  'src/app/(public)/pricing': 'website page; choosing a plan inside the product is CO-16',
};
const n = (g) => pages.filter((p) => p.includes(`/(${g})`)).length;
L.push('## Reconciliation with the pages that exist today', '',
  `${pages.length} pages: ${n('company')} under (company), ${n('platform')} under (platform), ${n('portal')} under (portal), ${n('public')} under (public), ${n('setup')} under (setup).`, '',
  '| Existing page | Drafted as |', '|---|---|');
const missing = [];
for (const p of pages) { const hit = screens.filter((s) => s.route === p); if (!hit.length && !why[p]) missing.push(p); L.push(`| ${code(short(p))} | ${hit.length ? hit.map((s) => `${link(s)} ${s.name}`).join('<br>') : `not drafted: ${why[p] || '???'}`} |`); }
if (missing.length) throw new Error('pages without a screen or a reason: ' + missing.join(', '));
const bad = screens.filter((s) => s.route !== 'new' && !pages.includes(s.route));
if (bad.length) throw new Error('routes that do not exist: ' + bad.map((s) => s.id + ' ' + s.route).join(', '));
L.push('', `Screens with no page yet: ${screens.filter((s) => s.route === 'new').map((s) => `${link(s)} ${s.name}`).join(', ')}.`, '');
fs.writeFileSync(path.join(draft, 'manifest.md'), L.join('\n'));

// ---------- coverage ----------
const C = [];
const M = ['get', 'post', 'put', 'patch', 'delete'];
const paths = Object.entries(spec.paths);
const ops = paths.flatMap(([p, o]) => M.filter((m) => o[m]).map((m) => `${m.toUpperCase()} ${p.replace('/api/v1', '')}`));
const uses = (op) => screens.filter((s) => s.eps.includes(op));
const unknown = [...new Set(screens.flatMap((s) => s.eps))].filter((e) => !ops.includes(e));
if (unknown.length) throw new Error('endpoints not in the contract: ' + unknown.join(', '));
const noScreen = [];
C.push('# Coverage — every endpoint and every flow, mapped', '', 'Generated from the contract and `_tools/manifest-data.mjs`. Paths leave out the `/api/v1` prefix.', '');
const T = [];
paths.forEach(([p, o], i) => {
  const methods = M.filter((m) => o[m]);
  const cell = methods.map((m) => { const u = uses(`${m.toUpperCase()} ${p.replace('/api/v1', '')}`); return `${code(m.toUpperCase())} ${u.length ? u.map(link).join(', ') : '—'}`; }).join('<br>');
  if (!methods.some((m) => uses(`${m.toUpperCase()} ${p.replace('/api/v1', '')}`).length)) noScreen.push(p);
  T.push(`| ${i + 1} | ${code(p.replace('/api/v1', ''))} | ${o[methods[0]].tags?.[0] || ''} | ${cell} |`);
});
C.push(`## 1. Every path → the screens that use it (${paths.length - noScreen.length} of ${paths.length} paths, ${ops.filter((x) => uses(x).length).length} of ${ops.length} operations)`, '', '| # | Path | Tag | Screens |', '|---|---|---|---|', ...T, '',
  '### Intentionally no screen', '', noScreen.length ? noScreen.map((p) => `- ${code(p)}`).join('\n') : 'None. Every path is used by at least one screen. Two are thin on purpose: `/health/live` and `/health/ready` exist for hosting probes, and PA-08 shows them to the Platform Admin. `/auth/sign-out` is an item in the account menu of the app shell and the way out on CO-09.', '');
C.push(`## 2. Every flow → its screens, in step order (${flows.length} of 19)`, '', '| Flow | Name | Screens in step order | Note |', '|---|---|---|---|');
for (const [id, name, list, note] of flows) C.push(`| ${id} | ${name} | ${list.map(([s, w]) => `${link(byId[s])} ${w}`).join('<br>')} | ${note} |`);
const inFlow = new Set(flows.flatMap((f) => f[2].map((x) => x[0])));
C.push('', '### Screens outside F1–F19', '', 'These belong to section 2.20 of the business document (after the demo) or to a rule that applies to every flow. Their pages already exist in the app.', '',
  ...screens.filter((s) => !inFlow.has(s.id)).map((s) => `- ${link(s)} ${s.name} — ${s.flow}`), '');
const gap = screens.filter((s) => !s.eps.length), part = screens.filter((s) => s.eps.length && s.note);
C.push('## 3. Screens the contract does not fully back', '', `**No endpoint at all (${gap.length}):** ${gap.map((s) => `${link(s)} ${s.name}`).join(', ')}.`, '', `**Partly backed (${part.length}):**`, '', ...part.map((s) => `- ${link(s)} ${s.name} — ${s.note}`), '');
fs.writeFileSync(path.join(draft, 'coverage.md'), C.join('\n'));

// ---------- group READMEs ----------
if (process.argv.includes('--readmes')) for (const g of groups) {
  const R = [`# ${g.dir} — ${g.name}`, '', g.story, '', `**Flows:** ${g.flows}`, '', 'Open a sheet to see its four variations. `screen.md` says what the screen is for, which endpoints feed it and what differs between the four.', '', '| # | Screen | Flow | Role | Review |', '|---|---|---|---|---|'];
  for (const s of rowsOf(g)) R.push(`| ${s.id} | [${s.name}](${s.folder}/) | ${s.flow} | ${s.role} | [sheet](${s.folder}/sheet.png)${s.mobile ? ` · [phone](${s.folder}/sheet-mobile.png)` : ''} · [notes](${s.folder}/screen.md) |`);
  R.push('', '[All groups](../README.md) · [Manifest](../manifest.md) · [Open questions](../OPEN-QUESTIONS.md)', '');
  fs.mkdirSync(path.join(draft, g.dir), { recursive: true });
  fs.writeFileSync(path.join(draft, g.dir, 'README.md'), R.join('\n'));
}
console.log(`${screens.length} screens, ${paths.length - noScreen.length}/${paths.length} paths, ${ops.filter((x) => uses(x).length).length}/${ops.length} operations, ${flows.length}/19 flows`);
