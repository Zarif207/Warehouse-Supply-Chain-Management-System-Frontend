// Builds one screen folder: sheet.png, sheet-mobile.png (when the spec has a `mobile` export) and screen.md.
//   node design-reference/draft/_tools/build.mjs <screen-folder> [--no-check]
// Rendering goes through the committed skill renderer; the sheet it lays out is then shot again at 2x,
// so the owner can zoom in on a phone. The check needs Playwright and is skipped when it is missing.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { screens } from './manifest-data.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const draft = path.dirname(here);
const repo = path.dirname(path.dirname(draft));
const skill = path.join(repo, '.claude/skills/system-x-create-ui-variations/scripts');
const { chrome } = await import(pathToFileURL(path.join(skill, 'lib.mjs')).href);
const dir = path.resolve(process.argv[2]);
const file = path.join(dir, 'variants.mjs');
const mod = await import(pathToFileURL(file).href);
const problems = [];

async function sheet(spec, exportName, out) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'draft-'));
  fs.mkdirSync(path.join(tmp, 'source'));
  const entry = path.join(tmp, 'source', `${spec.section}-variants.mjs`);
  fs.writeFileSync(entry, `export { ${exportName} as default } from ${JSON.stringify(pathToFileURL(file).href)};`);
  const png = execFileSync(process.execPath, [path.join(skill, 'render.mjs'), entry], { encoding: 'utf8' }).trim().split('\n').pop();
  const buf = fs.readFileSync(png); const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  const big = path.join(tmp, 'big.png');
  execFileSync(chrome(), ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', `--user-data-dir=${path.join(tmp, 'p')}`, '--allow-file-access-from-files', `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${big}`, pathToFileURL(png.replace(/png$/, 'html')).href], { stdio: 'ignore', timeout: 120000 });
  // 256 colours keep flat UI crisp at a third of the size; without Pillow the full-colour PNG is kept
  try { execFileSync('python3', ['-I', '-c', 'import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert("RGB");im.quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).save(sys.argv[2],optimize=True)', big, out], { stdio: 'ignore' }); } catch { fs.copyFileSync(big, out); }
  fs.rmSync(tmp, { recursive: true, force: true });
  return `${path.basename(out)} ${w * 2}x${h * 2} ${Math.round(fs.statSync(out).size / 1024)}KB`;
}

async function check(spec) {
  let pw; try { const r = createRequire(import.meta.url); try { pw = r('playwright'); } catch { pw = r('/opt/node-tools/node_modules/playwright'); } } catch { console.log('check skipped: no Playwright'); return; }
  const b = await pw.chromium.launch(); const f = { width: 1440, height: 900, ...spec.frame };
  const p = await b.newPage({ viewport: f });
  for (const [n, v] of spec.variants.entries()) {
    await p.setContent(`<!doctype html><style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:${f.width}px;height:${f.height}px;overflow:hidden}${spec.base}${v.css}</style><body>${v.html}</body>`);
    await p.evaluate(() => document.fonts.ready);
    const found = await p.evaluate(({ width, height }) => {
      const out = [], T = [];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const clipOk = (e) => e.closest('[data-clip]');
      while (w.nextNode()) {
        const t = w.currentNode, s = t.textContent.trim(); if (!s) continue;
        const e = t.parentElement; if (e.closest('svg,style')) continue;
        const r = document.createRange(); r.selectNodeContents(t); const b = r.getBoundingClientRect(); if (!b.width) continue;
        const name = s.slice(0, 40);
        if (!clipOk(e)) {
          if (b.right > width + 1 || b.left < -1) out.push(`off side: "${name}"`);
          if (b.bottom > height + 1) { out.push(`below the fold by ${Math.round(b.bottom - height)}px: "${name}"`); continue; }
          // clipped or poking out of the nearest box that has an edge
          let a = e; while (a && a !== document.body) { const c = getComputedStyle(a); const q = a.getBoundingClientRect(); if (c.overflowX !== 'visible' || c.borderTopWidth !== '0px' || c.backgroundColor !== 'rgba(0, 0, 0, 0)') { if (b.right > q.right + 1 || b.left < q.left - 1) out.push(`${c.textOverflow === 'ellipsis' ? 'truncated' : 'spills'}: "${name}" by ${Math.round(Math.max(b.right - q.right, q.left - b.left))}px`); else if (b.bottom > q.bottom + 2 || b.top < q.top - 2) out.push(`spills vertically: "${name}"`); break; } a = a.parentElement; }
        }
        if (b.bottom <= height) { const top = document.elementFromPoint(Math.min(b.left + b.width / 2, width - 1), Math.max(0, b.top + b.height / 2)); if (top && (top === e || e.contains(top) || top.contains(e))) T.push([b, name, e]); }
      }
      for (let x = 0; x < T.length; x++) for (let y = x + 1; y < T.length; y++) { const [a, an, ae] = T[x], [c, cn, ce] = T[y]; if (ae.contains(ce) || ce.contains(ae) || ae.closest('[data-over]') || ce.closest('[data-over]')) continue; const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (ox > 3 && oy > 5) out.push(`overlap: "${an}" / "${cn}"`); }
      for (const e of document.querySelectorAll('body *')) { if (e.closest('svg') || clipOk(e)) continue; const q = e.getBoundingClientRect(); const c = getComputedStyle(e); if ((c.borderBottomWidth !== '0px' || c.backgroundColor !== 'rgba(0, 0, 0, 0)') && q.height > 20 && q.bottom > height + 2 && q.top < height && !e.closest('.scrim')) { out.push(`box cut at the fold by ${Math.round(q.bottom - height)}px: ${e.className || e.tagName}`); break; } }
      const edge = (e) => { const c = getComputedStyle(e); return c.borderRightWidth !== '0px' || c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.boxShadow !== 'none'; };
      for (const e of document.querySelectorAll('body *')) { if (e.closest('svg,[data-over]') || clipOk(e) || !edge(e) || getComputedStyle(e).position === 'absolute') continue; const q = e.getBoundingClientRect(); if (q.width < 12) continue; let a = e.parentElement; while (a && a !== document.body && !edge(a)) { if (getComputedStyle(a).position === 'absolute') { a = null; break; } a = a.parentElement; } if (a && a !== document.body) { const p = a.getBoundingClientRect(); const o = Math.max(q.right - p.right, p.left - q.left, q.bottom - p.bottom); if (o > 3) out.push(`box pokes out by ${Math.round(o)}px: ${e.className || e.tagName}`); } if (q.right > width + 2) out.push(`box off the side: ${e.className || e.tagName}`); }
      for (const e of document.querySelectorAll('body *')) { if (e.closest('svg') || clipOk(e)) continue; const c = getComputedStyle(e); if (c.overflowY === 'hidden' && c.textOverflow !== 'ellipsis' && e.scrollHeight > e.clientHeight + 2 && e.clientHeight > 0) out.push(`card clips ${e.scrollHeight - e.clientHeight}px: ${e.className || e.tagName}`); }
      return [...new Set(out)].slice(0, 9);
    }, f);
    found.forEach((x) => problems.push(`${spec.frame ? 'phone ' : ''}#${n + 1} ${v.name}: ${x}`));
  }
  await b.close();
}

// ---------- screen.md ----------
const s = screens.find((x) => path.join(draft, x.group.dir, x.folder) === dir);
const want = s ? 4 : mod.default.variants.length;
const d = mod.doc;
const all = [mod.default, mod.mobile].filter(Boolean);
for (const sp of all) {
  if (sp.variants.length !== want) problems.push(`${sp.variants.length} variations, expected ${want}`);
  if (new Set(sp.variants.map((v) => v.name)).size !== sp.variants.length) problems.push('two variations share a name');
  if (/recommended/i.test(JSON.stringify(sp.variants) + sp.note + sp.title)) problems.push('the word "recommended" is on the sheet');
}
if (s && s.mobile !== !!mod.mobile) problems.push(`mobile export: manifest says ${s.mobile}`);
const code = (x) => '`' + x + '`';
const list = (xs) => xs.map((x) => `- ${x}`).join('\n');
const open = (d.open || []).map(([q, a]) => `${q} **Taken:** ${a}`);
const vars = (sp) => sp.variants.map((v, k) => `${k + 1}. **${v.name}** — ${v.about}`).join('\n');
if (s) {
  const missing = s.eps.filter((e) => !d.feeds?.[e]); if (missing.length) problems.push('no "feeds" for ' + missing.join(', '));
  for (const k of ['empty', 'loading', 'error', 'denied', 'roles']) if (!d.states?.[k]) problems.push('no state: ' + k);
  const shellNote = d.shell || 'Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.';
  fs.writeFileSync(path.join(dir, 'screen.md'), `# ${s.id} — ${s.name}
**Group:** ${s.group.dir} · **Role:** ${s.role} · **Flow:** ${s.flow}
**Existing route:** ${s.route === 'new' ? 'new, no page exists yet' : s.route}

![The four variations](sheet.png)
${s.mobile ? '\n![The same four on a phone](sheet-mobile.png)\n' : ''}
${shellNote}

## Purpose
${d.purpose}

## Endpoints
${s.eps.length ? `| Method | Path | Feeds |\n|---|---|---|\n${s.eps.map((e) => { const [m, p] = e.split(' '); return `| ${m} | ${code((p.startsWith('/health') ? '' : '/api/v1') + p)} | ${d.feeds[e]} |`; }).join('\n')}` : 'none — gap. Everything on this screen is marked ⚠ below.'}
${s.note ? `\n⚠ ${s.note}\n` : ''}
## On this screen
${list(d.on)}

## States
- **Empty:** ${d.states.empty}
- **Loading:** ${d.states.loading}
- **Error:** ${d.states.error}
- **Permission denied:** ${d.states.denied}
- **Role difference:** ${d.states.roles}

## The four variations
${vars(mod.default)}
${mod.mobile ? `\n**On the phone** (\`sheet-mobile.png\`, 390x844)\n\n${vars(mod.mobile)}\n` : ''}
## Open questions
${open.length ? list(open) : 'None. The flows and the contract answer everything on this screen.'}
`);
} else {
  fs.writeFileSync(path.join(dir, 'screen.md'), `# ${d.id} — ${d.name}
**Group:** _shell · **Role:** every role · **Flow:** none, this is the frame every flow is drawn in
**Existing route:** ${d.route}

![The variations](sheet.png)

## Purpose
${d.purpose}

## On this sheet
${list(d.on)}

## The ${want} variations
${vars(mod.default)}

## What Phase 2 uses
${d.uses}

## Open questions
${open.length ? list(open) : 'None.'}
`);
}
const done = [await sheet(mod.default, 'default', path.join(dir, 'sheet.png'))];
if (mod.mobile) done.push(await sheet(mod.mobile, 'mobile', path.join(dir, 'sheet-mobile.png')));
if (!process.argv.includes('--no-check')) for (const sp of all) await check(sp);
console.log(done.join(' · '));
console.log(problems.length ? 'PROBLEMS\n  ' + problems.join('\n  ') : 'check: clean');
