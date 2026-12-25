// StockFlow website hero — round 5. Variations within the locked family (round 4, variant 9:
// "Wash card, raised object"), now with the REAL hero animation in the object slot.
//
// Asset: ../assets/hero-scene.png — a still frame of src/modules/shared/scene3d scenes.ts:hero,
// ported 1:1 (same geometry, materials, orthographic camera and lights) and frozen at t=2, the
// frame prefers-reduced-motion users already see. In the app this slot is <Scene3D name="hero" />,
// which animates: inbound red truck, amber van, conveyor cartons, picker between racks.
//
// TWO CHANGES from the shipped scene, both requested by the owner:
//   floor slab  paint.road #2a2a30  ->  #ffffff   (the dark slab fought the white card)
//   zoom        6.2                 ->  5.8       (the scene reads bigger in its slot)
// ../assets/hero-scene-warm.png is the same frame on paint.floor #e7e3da, if pure white proves
// too weightless. Neither is applied to the app yet — see sections/01-hero-render.md.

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
  trial: '30-day free trial',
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
const head = (cls = '') =>
  `<h1>${copy.h1a}<br><span class="${cls}">${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>`;
const buttons = (fill = 'fill', ghost = 'ghost') =>
  `<div class="btns"><a class="btn ${fill}" href="#">${copy.cta1}</a><a class="btn ${ghost}" href="#">${copy.cta2}</a></div>`;
const proofRow = () => copy.proofs.map((p) => `<li><b>${p.title}</b><span>${p.text}</span></li>`).join('');
const chip = (i, cls) => `<span class="chip ${cls}"><i></i>${copy.chips[i]}</span>`;
const scene = (cls = '') => `<img class="scene ${cls}" src="../assets/hero-scene.png" alt="">`;
// The text column every variant shares.
const text = (extra = '') => `<div class="col l">
  ${eyebrow()}
  ${head()}
  <p class="lead">${copy.lead}</p>
  ${buttons()}
  <p class="trial">${copy.trial}</p>
  ${extra}
</div>`;

export default {
  section: 'hero-card',
  title: 'Website hero — round 5, the locked card with the live hero animation',
  note: 'Object slot is the existing <Scene3D name="hero"> — the running-vehicles animation already in the app, shown as a true still frame (scenes.ts ported 1:1, frozen at t=2). Two changes from the shipped scene, both asked for: the floor slab goes from paint.road #2a2a30 to white so it stops fighting the card, and the zoom goes 6.2 → 5.8 so the scene reads bigger. Copy, chips and proofs are unchanged from HeroSection.tsx.',
  frame: { width: 1440, height: 820 },
  cols: 2,
  accent: t.red,
  sheetBg: '#0b0b0d',
  fonts: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap',
  base: `
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:${t.ink};background:${t.canvas}}
    h1{font-weight:700;letter-spacing:-.022em;line-height:1.06;font-size:52px}
    .lead{font-size:17px;line-height:1.55;max-width:32em;color:${t.body}}
    .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:500;border:1px solid ${t.hair};border-radius:999px;padding:7px 16px}
    .eyebrow.dk{border-color:rgb(255 255 255/.22);background:rgb(255 255 255/.08);color:${t.tint}}
    .dot{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .btns{display:flex;gap:12px;align-items:center}
    .btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 26px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}
    .fill{background:${t.red};color:#fff}
    .ghost{background:${t.canvas};color:${t.ink};border:1px solid ${t.hair}}
    .ghost-dark{background:transparent;color:#fff;border:1px solid rgb(255 255 255/.32)}
    .ul{background:${underline};padding-bottom:.14em}
    .trial{font-size:16px;font-weight:700;color:${t.red}}
    ul{list-style:none}
    .proofs{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;width:100%;border-top:1px solid ${t.hairSoft};padding-top:20px}
    .proofs b{display:block;font-size:16px;font-weight:600;margin-bottom:4px}
    .proofs span{font-size:14px;line-height:1.43;color:${t.muted}}
    .scene{display:block;width:100%;height:100%;object-fit:contain}
    .chip{display:inline-flex;align-items:center;gap:8px;background:#fff;color:${t.ink};border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .meta{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${t.mutedSoft}}
    .sec{height:820px;position:relative;overflow:hidden;background:${t.wash};display:grid;place-items:center;padding:52px 72px}
    .card{width:100%;height:100%;background:#fff;border-radius:30px;box-shadow:0 1px 2px rgb(0 0 0/4%),0 18px 48px rgb(0 0 0/8%);display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:center;padding:0 60px;overflow:hidden}
    .col{display:flex;flex-direction:column;align-items:flex-start;gap:20px}
    .r{position:relative;height:560px}
  `,
  variants: [
    {
      name: 'As locked — scene plain',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r">${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.c{position:absolute;left:0;bottom:18px}`,
    },
    {
      name: 'Oversized, overlapping the text',
      html: `<section class="sec"><div class="card o">${text()}
        <div class="r">${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.o{grid-template-columns:1fr 1fr;gap:0}
        .r{height:640px;margin-left:-110px;z-index:2}
        .c{position:absolute;right:16px;bottom:64px}`,
    },
    {
      name: 'Scene bleeds past the card',
      html: `<section class="sec"><div class="card b">${text()}
        <div class="r">${scene()}</div>
      </div></section>`,
      css: `.b{padding:0 0 0 60px;grid-template-columns:1fr 1.15fr}
        .r{height:520px;margin-right:-110px}`,
    },
    {
      name: 'Scene on a wash panel',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r"><div class="panel">${scene()}</div>${chip(0, 'c')}</div>
      </div></section>`,
      css: `.panel{height:100%;background:${t.wash};border:1px solid rgb(34 34 34/8%);border-radius:22px;padding:18px;overflow:hidden}
        .c{position:absolute;right:-6px;top:10px}`,
    },
    {
      name: 'All three chips over the scene',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r">${scene()}${chip(0, 'c1')}${chip(1, 'c2')}${chip(2, 'c3')}</div>
      </div></section>`,
      css: `.r{height:470px}
        .c1{position:absolute;left:-10px;top:4px}
        .c2{position:absolute;right:-18px;top:112px}
        .c3{position:absolute;left:34px;bottom:10px}`,
    },
    {
      name: 'Proofs kept under the trial',
      html: `<section class="sec"><div class="card">${text(`<ul class="proofs">${proofRow()}</ul>`)}
        <div class="r">${scene()}</div>
      </div></section>`,
      css: `.l{gap:17px}h1{font-size:46px}.lead{font-size:16px}
        .r{height:380px}`,
    },
    {
      name: 'Scene fills the card, edge to edge',
      html: `<section class="sec"><div class="card s">${text()}
        <div class="r">${scene()}${chip(1, 'c')}</div>
      </div></section>`,
      css: `.s{padding:0 0 0 60px;gap:0;grid-template-columns:.92fr 1.08fr;align-items:stretch}
        .l{justify-content:center;padding:56px 30px 56px 0}
        .r{height:auto}
        .scene{object-fit:cover;object-position:center}
        .c{position:absolute;left:24px;bottom:34px}`,
    },
    {
      name: 'Red glow behind the scene',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r"><div class="glow"></div>${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.glow{position:absolute;inset:-12% -8%;background:radial-gradient(circle at 52% 50%,rgb(238 0 0/14%) 0%,rgb(238 0 0/4%) 46%,transparent 70%)}
        .scene{position:relative}
        .c{position:absolute;left:4px;bottom:20px}`,
    },
    {
      name: 'Framed, with a meta label',
      html: `<section class="sec"><div class="card">${text()}
        <div class="r"><div class="panel"><span class="meta">Live demo data</span>${scene()}</div></div>
      </div></section>`,
      css: `.panel{height:100%;border:1px solid ${t.hair};border-radius:22px;padding:16px 16px 0;display:flex;flex-direction:column;gap:6px;overflow:hidden}
        .meta{flex:none;padding-left:4px}
        .scene{flex:1;min-height:0}`,
    },
    {
      name: 'Scene centred, text narrow',
      html: `<section class="sec"><div class="card n">${text()}
        <div class="r">${scene()}${chip(2, 'c')}</div>
      </div></section>`,
      css: `.n{grid-template-columns:.84fr 1.16fr;gap:36px;padding:0 48px}
        h1{font-size:44px}.lead{font-size:16px;max-width:26em}
        .btn{height:48px;padding:0 22px;font-size:15px}
        .r{height:500px}
        .c{position:absolute;left:20px;bottom:30px}`,
    },
  ],
};
