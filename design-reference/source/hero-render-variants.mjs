// StockFlow website hero — round 4, built around the three.js studio render.
// Asset: ../assets/container-render.png — our own geometry, lit with a CC0 Poly Haven HDRI and
// CC0 scanned painted-metal normal/roughness/AO maps. Transparent, with a baked contact shadow.
// Source of the render: F:/Temp/claude/s/562379458128/scratchpad/container-pbr.html
// Copy, chips and proofs come from HeroSection.tsx. No invented numbers.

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
// 'container-render' carries the baked contact shadow; '-dark' is the object alone, for dark panels.
const can = (cls = '', file = 'container-render') =>
  `<img class="can ${cls}" src="../assets/${file}.png" alt="">`;
const canDark = (cls = '') => can(cls, 'container-render-dark');

export default {
  section: 'hero-render',
  title: 'Website hero — round 4, built on the three.js studio render',
  note: 'The container is our own render (design-reference/assets/container-render.png): geometry generated in three.js, lit with a CC0 Poly Haven HDRI, surface detail from CC0 scanned PBR maps, brand red kept as the albedo. Nothing is taken from another studio’s artwork. The PNG carries a baked contact shadow, so it reads best on light surfaces; on the dark variants the shadow all but disappears, which is why those stage the object differently.',
  frame: { width: 1440, height: 820 },
  cols: 3,
  accent: t.red,
  sheetBg: '#0b0b0d',
  fonts: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap',
  base: `
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:${t.ink};background:${t.canvas}}
    h1{font-weight:700;letter-spacing:-.022em;line-height:1.06;font-size:58px}
    .lead{font-size:18px;line-height:1.55;max-width:34em}
    .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:500;border:1px solid ${t.hair};border-radius:999px;padding:7px 16px}
    .eyebrow.dk{border-color:rgb(255 255 255/.22);background:rgb(255 255 255/.08);color:${t.tint}}
    .dot{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .btns{display:flex;gap:12px;align-items:center}
    .btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 28px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}
    .fill{background:${t.red};color:#fff}
    .ghost{background:${t.canvas};color:${t.ink};border:1px solid ${t.hair}}
    .white{background:#fff;color:${t.ink}}
    .ghost-dark{background:transparent;color:#fff;border:1px solid rgb(255 255 255/.32)}
    .ul{background:${underline};padding-bottom:.14em}
    .trial{font-size:16px;font-weight:700;color:${t.red}}
    ul{list-style:none}
    .proofs{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
    .proofs b{display:block;font-size:16px;font-weight:600;margin-bottom:4px}
    .proofs span{font-size:14px;line-height:1.43;color:${t.muted}}
    .can{display:block;width:100%;height:100%;object-fit:contain}
    .chip{display:inline-flex;align-items:center;gap:8px;background:#fff;color:${t.ink};border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .meta{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${t.mutedSoft}}
    .dots{background-image:radial-gradient(rgb(248 113 113/16%) 1px,transparent 1px);background-size:26px 26px}
    .tint{color:${t.tint}}
    .sec{height:820px;position:relative;overflow:hidden}
    .col{display:flex;flex-direction:column;align-items:flex-start}
  `,
  variants: [
    {
      name: 'Studio split, white',
      html: `<section class="sec h">
        <div class="col l">
          ${eyebrow()}
          ${head()}
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <p class="trial">${copy.trial}</p>
          <ul class="proofs">${proofRow()}</ul>
        </div>
        <div class="r">${can()}</div>
      </section>`,
      css: `.h{background:${t.canvas};display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center;padding:0 88px}
        .l{gap:22px}
        .lead{color:${t.body}}
        .proofs{border-top:1px solid ${t.hairSoft};padding-top:22px;width:100%}
        .r{height:460px}`,
    },
    {
      name: 'Red field, object on top',
      html: `<section class="sec h">
        <div class="field"></div>
        <div class="col l">
          ${eyebrow('dk')}
          ${head('tint')}
          <p class="lead">${copy.lead}</p>
          ${buttons('white', 'ghost-dark')}
          <p class="trial tint">${copy.trial}</p>
        </div>
        <div class="r">${canDark()}${chip(0, 'c1')}</div>
      </section>`,
      css: `.h{background:${t.night};display:grid;grid-template-columns:1fr 1.08fr;gap:40px;align-items:center;padding:0 88px}
        .field{position:absolute;inset:0 0 0 46%;background:linear-gradient(140deg,${t.red},${t.redStrong});clip-path:polygon(14% 0,100% 0,100% 100%,0 100%)}
        .l{gap:22px;position:relative;z-index:2}
        h1{color:#fff}.lead{color:rgb(255 255 255/.72)}
        .r{position:relative;z-index:2;height:470px}
        .c1{position:absolute;left:0;bottom:56px}`,
    },
    {
      name: 'Ghost type behind',
      html: `<section class="sec h">
        <span class="gt">STOCKFLOW</span>
        <div class="col l">
          ${eyebrow()}
          ${head()}
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <p class="trial">${copy.trial}</p>
          <ul class="proofs">${proofRow()}</ul>
        </div>
        <div class="r">${can()}</div>
      </section>`,
      css: `.h{background:${t.soft};display:grid;grid-template-columns:1.05fr 1fr;gap:48px;align-items:center;padding:0 88px}
        .gt{position:absolute;right:56px;top:104px;font-size:150px;font-weight:900;letter-spacing:-.05em;color:rgb(34 34 34/5%);line-height:1;pointer-events:none}
        .l{gap:22px;position:relative;z-index:2}
        .lead{color:${t.body}}
        .proofs{border-top:1px solid ${t.hair};padding-top:22px;width:100%}
        .r{position:relative;z-index:2;height:470px}`,
    },
    {
      name: 'Centre stage, chips around',
      html: `<section class="sec h">
        <div class="col l">
          ${eyebrow()}
          ${head()}
          <p class="lead">${copy.lead}</p>
          ${buttons()}
        </div>
        <div class="stage">${can()}${chip(0, 'c1')}${chip(1, 'c2')}${chip(2, 'c3')}</div>
      </section>`,
      css: `.h{background:#fff;display:flex;flex-direction:column;align-items:center;padding:56px 88px 0;gap:26px}
        .l{gap:18px;align-items:center;text-align:center}
        h1{font-size:54px}.lead{color:${t.body};max-width:30em}
        .stage{position:relative;width:100%;flex:1;min-height:0}
        .can{height:100%}
        .c1{position:absolute;left:150px;top:26px}
        .c2{position:absolute;right:150px;top:92px}
        .c3{position:absolute;left:250px;bottom:86px}`,
    },
    {
      name: 'Bleed off the right edge',
      html: `<section class="sec h">
        <div class="col l">
          ${eyebrow()}
          ${head()}
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <p class="trial">${copy.trial}</p>
          <ul class="proofs">${proofRow()}</ul>
        </div>
        <div class="r">${can()}</div>
      </section>`,
      css: `.h{background:${t.wash};display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:0 0 0 88px}
        .l{gap:22px;padding-right:32px}
        .lead{color:${t.body}}
        .proofs{border-top:1px solid rgb(34 34 34/12%);padding-top:22px;width:100%}
        .r{height:540px;margin-right:-150px}`,
    },
    {
      name: 'Bento, object tile',
      html: `<section class="sec h">
        <div class="grid">
          <div class="cell head col">
            ${eyebrow()}
            ${head()}
            <p class="lead">${copy.lead}</p>
            ${buttons()}
          </div>
          <div class="cell obj">${can()}</div>
          ${copy.proofs.map((p) => `<div class="cell pf"><b>${p.title}</b><span>${p.text}</span></div>`).join('')}
          <div class="cell tr"><b class="trial">${copy.trial}</b><span>${copy.meta}</span></div>
        </div>
      </section>`,
      css: `.h{background:${t.soft};padding:52px 72px}
        .grid{height:100%;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:1.55fr 1fr;gap:16px}
        .cell{background:#fff;border:1px solid ${t.hairSoft};border-radius:22px;padding:34px}
        .head{grid-column:span 2;gap:18px;justify-content:center}
        h1{font-size:44px}.lead{font-size:16px;color:${t.body}}
        .btn{height:48px;padding:0 22px;font-size:15px}
        .obj{grid-column:span 2;padding:20px;display:grid;place-items:center}
        .pf,.tr{display:flex;flex-direction:column;justify-content:flex-end;gap:5px}
        .pf b,.tr b{font-size:19px;font-weight:600}
        .pf span,.tr span{font-size:14px;color:${t.muted}}`,
    },
    {
      name: 'Night stage, spotlight',
      html: `<section class="sec h">
        <div class="glow"></div>
        <div class="col l">
          ${eyebrow('dk')}
          ${head('tint')}
          <p class="lead">${copy.lead}</p>
          ${buttons('fill', 'ghost-dark')}
          <p class="trial">${copy.trial}</p>
        </div>
        <div class="r">${canDark()}${chip(1, 'c2')}</div>
      </section>`,
      css: `.h{background:${t.night};display:grid;grid-template-columns:1fr 1.06fr;gap:48px;align-items:center;padding:0 88px}
        .glow{position:absolute;right:-6%;top:50%;transform:translateY(-50%);width:820px;height:820px;border-radius:999px;background:radial-gradient(circle,rgb(238 0 0/26%) 0%,rgb(238 0 0/6%) 42%,transparent 68%)}
        .l{gap:22px;position:relative;z-index:2}
        h1{color:#fff}.lead{color:rgb(255 255 255/.7)}
        .r{position:relative;z-index:2;height:470px}
        .c2{position:absolute;right:10px;top:40px}`,
    },
    {
      name: 'Editorial rules',
      html: `<section class="sec h">
        <div class="top"><span class="meta">${copy.meta}</span><span class="meta">01 — Hero</span></div>
        <div class="body">
          <div class="col l">
            ${head()}
            <p class="lead">${copy.lead}</p>
            ${buttons()}
          </div>
          <div class="r">${can()}</div>
        </div>
        <ul class="proofs">${proofRow()}</ul>
      </section>`,
      css: `.h{background:#fff;display:flex;flex-direction:column;padding:44px 88px 48px}
        .top{display:flex;justify-content:space-between;border-bottom:1px solid ${t.ink};padding-bottom:14px}
        .body{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
        .l{gap:24px}
        h1{font-size:60px}.lead{color:${t.body}}
        .r{height:100%;max-height:430px}
        .proofs{border-top:1px solid ${t.hairSoft};padding-top:22px}`,
    },
    {
      name: 'Wash card, raised object',
      html: `<section class="sec h">
        <div class="card">
          <div class="col l">
            ${eyebrow()}
            ${head()}
            <p class="lead">${copy.lead}</p>
            ${buttons()}
            <p class="trial">${copy.trial}</p>
          </div>
          <div class="r">${can()}${chip(2, 'c3')}</div>
        </div>
      </section>`,
      css: `.h{background:${t.wash};display:grid;place-items:center;padding:52px 72px}
        .card{width:100%;height:100%;background:#fff;border-radius:30px;box-shadow:0 1px 2px rgb(0 0 0/4%),0 18px 48px rgb(0 0 0/8%);display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:center;padding:0 64px}
        .l{gap:20px}
        h1{font-size:52px}.lead{font-size:17px;color:${t.body}}
        .r{position:relative;height:420px}
        .c3{position:absolute;left:10px;bottom:30px}`,
    },
    {
      name: 'Red wedge, text over',
      html: `<section class="sec h">
        <div class="wedge"></div>
        <div class="col l">
          ${eyebrow()}
          ${head()}
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <ul class="proofs">${proofRow()}</ul>
        </div>
        <div class="r">${can()}</div>
      </section>`,
      css: `.h{background:#fff;display:grid;grid-template-columns:1.02fr 1fr;gap:48px;align-items:center;padding:0 88px}
        .wedge{position:absolute;right:0;top:0;bottom:0;width:58%;background:${t.wash};clip-path:polygon(22% 0,100% 0,100% 100%,0 100%)}
        .l{gap:22px;position:relative;z-index:2}
        .lead{color:${t.body}}
        .proofs{border-top:1px solid ${t.hairSoft};padding-top:22px;width:100%}
        .r{position:relative;z-index:2;height:450px}`,
    },
  ],
};
