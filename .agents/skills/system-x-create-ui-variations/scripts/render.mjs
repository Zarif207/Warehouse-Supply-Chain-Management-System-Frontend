#!/usr/bin/env node
// Render a variations spec into ONE contact-sheet PNG (headless Chrome, no dev server, no deps).
//   node render.mjs <design-reference>/source/<section>-variants.mjs [--only 3,5] [--cols 3]
// Output: <root>/lab/<section>/sheet-r<N>.png (+ .html). N increments each run, so earlier rounds stay.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chrome, shoot, esc } from './lib.mjs';

const args = process.argv.slice(2);
const specPath = path.resolve(args[0] || '');
if (!args[0] || !fs.existsSync(specPath)) {
  console.error('usage: node render.mjs <root>/source/<section>-variants.mjs [--only 1,4] [--cols N]');
  process.exit(1);
}
const flag = (n) => { const i = args.indexOf(n); return i > -1 ? args[i + 1] : undefined; };
const spec = (await import(pathToFileURL(specPath).href + '?t=' + Date.now())).default;
const root = path.dirname(path.dirname(specPath));
const section = spec.section || path.basename(specPath).replace(/-variants\.mjs$/, '');
const only = flag('--only')?.split(',').map(Number);
const list = spec.variants.map((v, i) => ({ ...v, n: i + 1 })).filter((v) => !only || only.includes(v.n));
const frame = { width: 1440, height: 900, ...spec.frame };
const cols = Number(flag('--cols') || spec.cols || (list.length <= 4 ? 2 : list.length <= 9 ? 3 : 4));

// sheet geometry
const W = 1920, PAD = 48, GAP = 18, HEAD = spec.inspiration ? 150 : 96, LABEL = 34;
const cardW = Math.floor((W - PAD * 2 - GAP * (cols - 1)) / cols);
const scale = cardW / frame.width;
const cardH = Math.round(frame.height * scale);
const rows = Math.ceil(list.length / cols);
const H = PAD + HEAD + rows * (cardH + LABEL) + (rows - 1) * GAP + PAD;

const specDir = path.dirname(specPath);
const baseHref = pathToFileURL(specDir + path.sep).href;
const doc = (v) => `<!doctype html><html><head><meta charset="utf-8"><base href="${baseHref}">${spec.fonts ? `<link rel="stylesheet" href="${spec.fonts}">` : ''}<style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:${frame.width}px;height:${frame.height}px;overflow:hidden}${spec.base || ''}${v.css || ''}</style></head><body>${v.html}</body></html>`;

const insp = spec.inspiration ? pathToFileURL(path.resolve(specDir, spec.inspiration)).href : '';
const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=JetBrains+Mono&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;overflow:hidden}
body{background:${spec.sheetBg || '#0b0b0d'};color:#f4f4f5;font-family:Inter,sans-serif;padding:${PAD}px}
.hd{height:${HEAD}px;display:flex;gap:24px;align-items:flex-start}.hd h1{font-size:30px;font-weight:600;letter-spacing:-.02em}.hd p{margin-top:6px;font-size:14px;color:rgba(244,244,245,.6);max-width:1300px;line-height:1.45}
.hd img{height:${HEAD - 24}px;border-radius:10px;border:1px solid rgba(255,255,255,.15);margin-left:auto}
.g{display:grid;grid-template-columns:repeat(${cols},${cardW}px);gap:${GAP}px}
.c .f{width:${cardW}px;height:${cardH}px;overflow:hidden;border-radius:14px;border:1px solid rgba(255,255,255,.12)}
.c iframe{width:${frame.width}px;height:${frame.height}px;border:0;transform:scale(${scale});transform-origin:0 0}
.c .l{height:${LABEL}px;display:flex;align-items:center;gap:8px;font-size:13px;color:rgba(244,244,245,.85)}.c .l b{font:400 11px 'JetBrains Mono';color:${spec.accent || '#17c9f0'};letter-spacing:.12em}</style>
<div class="hd"><div><h1>${esc(spec.title || section + ': variations')}</h1>${spec.note ? `<p>${esc(spec.note)}</p>` : ''}</div>${insp ? `<img src="${insp}">` : ''}</div>
<div class="g">${list.map((v) => `<div class="c"><div class="f"><iframe srcdoc="${esc(doc(v))}"></iframe></div><div class="l"><b>${String(v.n).padStart(2, '0')}</b>${esc(v.name || '')}</div></div>`).join('')}</div>`;

const lab = path.join(root, 'lab', section);
fs.mkdirSync(lab, { recursive: true });
const round = fs.readdirSync(lab).filter((f) => /^sheet-r\d+\.png$/.test(f)).length + 1;
const htmlFile = path.join(lab, `sheet-r${round}.html`);
const png = path.join(lab, `sheet-r${round}.png`);
fs.writeFileSync(htmlFile, html);
shoot(chrome(), htmlFile, png, W, H, spec.wait || 6000);
console.log(png);
