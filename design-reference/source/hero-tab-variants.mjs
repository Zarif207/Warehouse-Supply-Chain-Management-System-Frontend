// StockFlow website hero — round 6. Built on round 5 variant 10 ("Scene centred, text narrow"),
// with three corrections the owner marked on the sheet:
//   1. the eyebrow pill moves out of the text column, over to the right with the scene
//   2. the "30-day free trial" line is removed
//   3. the hard <br> after "From supplier to doorstep," is gone — it left a ragged gap on the
//      first line. The headline now wraps naturally with text-wrap:balance, so the lines even out.
//
// Asset: ../assets/hero-scene.png — still frame of scenes.ts:hero (ported 1:1, frozen at t=2),
// floor slab white instead of paint.road, zoom 5.8 instead of 6.2. Live slot is <Scene3D name="hero" />.

const t = {
  red: '#ee0000',
  redStrong: '#c50000',
  tint: '#f7d4d6',
  night: '#0f0f11',
  ink: '#222222',
  body: '#3f3f3f',
  muted: '#6a6a6a',
  mutedSoft: '#929292',
  canvas: '#ffffff',
  soft: '#f7f7f7',
  wash: '#eef2e8',
  hair: '#dddddd',
  hairSoft: '#ebebeb',
};

const copy = {
  eyebrow: 'Warehouse and supply chain, live',
  h1a: 'From supplier to doorstep,',
  h1b: 'every case',
  h1c: 'in sight.',
  lead: 'Purchase orders, receiving, shelves, picking, transfers and delivery in one system. The batch that expires first ships first, and the reorder planner warns you before shelves go empty.',
  cta1: 'Start free trial',
  cta2: 'Explore the live demo',
  meta: 'StockFlow — Inventory',
  proofs: [
    { title: '3 numbers', text: 'on hand, reserved, available' },
    { title: 'Expiry first', text: 'soonest batch always ships' },
    { title: 'Every change', text: 'logged, approved, locked' },
  ],
  chips: [
    'Dock 1 · PO-1042 unloading',
    'SF-07 · putting away to B-07-1',
    'Dock 2 · van loading parcels',
  ],
};

const underline =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'%3E%3Cpath d='M3 9C45 3 95 2 128 6s52 5 69-1' fill='none' stroke='%23EE0000' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E\") 0 100% / 100% 0.3em no-repeat";

const eyebrow = (cls = '') => `<p class="eyebrow ${cls}"><i class="dot"></i>${copy.eyebrow}</p>`;
// No <br>: the headline wraps on its own and text-wrap:balance evens the lines out.
const head = () =>
  `<h1>${copy.h1a} <span>${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>`;
// The one place a manual break still reads well: break after "every case", not after "doorstep,".
const headBroken = () =>
  `<h1 class="nb">${copy.h1a} <span>${copy.h1b}<br><span class="ul">${copy.h1c}</span></span></h1>`;
const buttons = () =>
  `<div class="btns"><a class="btn fill" href="#">${copy.cta1}</a><a class="btn ghost" href="#">${copy.cta2}</a></div>`;
const proofRow = () => copy.proofs.map((p) => `<li><b>${p.title}</b><span>${p.text}</span></li>`).join('');
const chip = (i, cls) => `<span class="chip ${cls}"><i></i>${copy.chips[i]}</span>`;
const scene = (cls = '') => `<img class="scene ${cls}" src="../assets/hero-scene.png" alt="">`;
// Text column: no eyebrow, no trial line.
const text = (extra = '', h = head) => `<div class="col l">
  ${h()}
  <p class="lead">${copy.lead}</p>
  ${buttons()}
  ${extra}
</div>`;

export default {
  section: 'hero-tab',
  title: 'Website hero — round 6, eyebrow on the right, no trial line, balanced headline',
  note: 'Three corrections from the marked-up round 5: the eyebrow pill moves to the right with the scene, the "30-day free trial" line is removed, and the hard line break after "From supplier to doorstep," is gone so the headline no longer leaves a gap — it wraps with text-wrap:balance instead. The variants differ in where exactly the pill sits and how much room the headline gets. Copy, chips and proofs are otherwise unchanged from HeroSection.tsx.',
  frame: { width: 1440, height: 820 },
  cols: 2,
  accent: t.red,
  sheetBg: '#0b0b0d',
  fonts: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap',
  base: `
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:${t.ink};background:${t.canvas}}
    h1{font-weight:700;letter-spacing:-.022em;line-height:1.06;font-size:50px;text-wrap:balance}
    h1.nb{text-wrap:initial}
    .lead{font-size:17px;line-height:1.55;max-width:32em;color:${t.body}}
    .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:500;border:1px solid ${t.hair};border-radius:999px;padding:7px 16px;background:#fff;white-space:nowrap}
    .eyebrow.dk{border-color:transparent;background:${t.night};color:#fff}
    .eyebrow.red{border-color:transparent;background:${t.red};color:#fff}
    .eyebrow.lift{box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%);border-color:transparent}
    .dot{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .eyebrow.dk .dot,.eyebrow.red .dot{background:#fff}
    .btns{display:flex;gap:12px;align-items:center}
    .btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 26px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}
    .fill{background:${t.red};color:#fff}
    .ghost{background:${t.canvas};color:${t.ink};border:1px solid ${t.hair}}
    .ul{background:${underline};padding-bottom:.14em}
    ul{list-style:none}
    .proofs{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;width:100%;border-top:1px solid ${t.hairSoft};padding-top:20px}
    .proofs b{display:block;font-size:16px;font-weight:600;margin-bottom:4px}
    .proofs span{font-size:14px;line-height:1.43;color:${t.muted}}
    .scene{display:block;width:100%;height:100%;object-fit:contain}
    .chip{display:inline-flex;align-items:center;gap:8px;background:#fff;color:${t.ink};border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .meta{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${t.mutedSoft}}
    .sec{height:820px;position:relative;overflow:hidden;background:${t.wash};display:grid;place-items:center;padding:52px 72px}
    .card{width:100%;height:100%;background:#fff;border-radius:30px;box-shadow:0 1px 2px rgb(0 0 0/4%),0 18px 48px rgb(0 0 0/8%);display:grid;grid-template-columns:.92fr 1.08fr;gap:40px;align-items:center;padding:0 56px;overflow:hidden}
    .col{display:flex;flex-direction:column;align-items:flex-start;gap:22px}
    .r{position:relative;height:560px;display:flex;align-items:center}
  `,
  variants: [
    {
      name: 'Pill at the card’s top right',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r">${eyebrow('p')}${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.p{position:absolute;right:0;top:28px;z-index:2}
        .c{position:absolute;left:6px;bottom:52px}`,
    },
    {
      name: 'Pill floating over the scene',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r">${eyebrow('p lift')}${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.p{position:absolute;right:44px;top:88px;z-index:2}
        .c{position:absolute;left:0;bottom:56px}`,
    },
    {
      name: 'Pill on the dark, as a marker',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r">${eyebrow('p dk')}${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.p{position:absolute;right:0;top:34px;z-index:2}
        .c{position:absolute;left:6px;bottom:52px}`,
    },
    {
      name: 'Pill in brand red',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r">${eyebrow('p red')}${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.p{position:absolute;right:0;top:34px;z-index:2}
        .c{position:absolute;left:6px;bottom:52px}`,
    },
    {
      name: 'Pill above, scene below it',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r stack">${eyebrow('p')}${scene()}</div>
      </div></section>`,
      css: `.stack{flex-direction:column;align-items:flex-end;gap:10px;padding-top:30px}
        .p{flex:none}
        .scene{flex:1;min-height:0;width:100%}`,
    },
    {
      name: 'Pill right, proofs kept',
      html: `<section class="sec"><div class="card">${text(`<ul class="proofs">${proofRow()}</ul>`)}
        <div class="r">${eyebrow('p')}${scene()}</div>
      </div></section>`,
      css: `.l{gap:19px}h1{font-size:45px}.lead{font-size:16px}
        .r{height:460px}
        .p{position:absolute;right:0;top:12px;z-index:2}`,
    },
    {
      name: 'Pill right, all three chips',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r">${eyebrow('p')}${scene()}${chip(0, 'c1')}${chip(1, 'c2')}${chip(2, 'c3')}</div>
      </div></section>`,
      css: `.p{position:absolute;right:0;top:20px;z-index:2}
        .c1{position:absolute;left:-14px;top:116px}
        .c2{position:absolute;right:30px;bottom:150px}
        .c3{position:absolute;left:30px;bottom:48px}`,
    },
    {
      name: 'Pill right, headline gets the room',
      html: `<section class="sec"><div class="card w">${text()}
        <div class="r">${eyebrow('p')}${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.w{grid-template-columns:1.06fr .94fr;gap:34px}
        h1{font-size:56px}
        .p{position:absolute;right:0;top:30px;z-index:2}
        .c{position:absolute;left:-8px;bottom:60px}`,
    },
    {
      name: 'Pill right, scene edge to edge',
      html: `<section class="sec"><div class="card e">${text()}
        <div class="r">${eyebrow('p lift')}${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.e{padding:0 0 0 56px;gap:0;grid-template-columns:.9fr 1.1fr;align-items:stretch}
        .l{justify-content:center;padding:56px 26px 56px 0}
        .r{height:auto}
        .scene{object-fit:cover}
        .p{position:absolute;right:28px;top:40px;z-index:2}
        .c{position:absolute;left:24px;bottom:40px}`,
    },
    {
      name: 'Pill right, break after “every case”',
      html: `<section class="sec"><div class="card">${text('', headBroken)}
        <div class="r">${eyebrow('p')}${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.p{position:absolute;right:0;top:30px;z-index:2}
        .c{position:absolute;left:6px;bottom:52px}`,
    },
  ],
};
