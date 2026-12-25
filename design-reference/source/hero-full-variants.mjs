// StockFlow website hero — round 8. The whole section, built from everything settled so far:
//   round 5 → white floor slab, zoom 5.8
//   round 6 variant 1 → eyebrow pill at the card's top right, no "30-day free trial" line
//   round 7 → headline locked to two lines, breaking after "doorstep,"
//
// The layout is held CONSTANT across all ten. The only thing that changes is the headline
// treatment, so the choice is about type in context and nothing else.
//
// The text column is widened to 1.1fr (653px at 1440) so line 1 fits on one line at 46px without
// needing white-space:nowrap — that is what keeps the break honest instead of forced.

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
  wash: '#eef2e8',
  hair: '#dddddd',
  hairSoft: '#ebebeb',
};

const copy = {
  eyebrow: 'Warehouse and supply chain, live',
  a: 'From supplier to doorstep,',
  b: 'every case',
  c: 'in sight.',
  lead: 'Purchase orders, receiving, shelves, picking, transfers and delivery in one system. The batch that expires first ships first, and the reorder planner warns you before shelves go empty.',
  cta1: 'Start free trial',
  cta2: 'Explore the live demo',
  chip: 'Dock 2 · van loading parcels',
};

const underline =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'%3E%3Cpath d='M3 9C45 3 95 2 128 6s52 5 69-1' fill='none' stroke='%23EE0000' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E\") 0 100% / 100% 0.3em no-repeat";

// One section shell; `h` is the headline markup, `extra` the per-variant CSS hook on <h1>.
const section = (h, cls = '') => `<section class="sec"><div class="card">
  <div class="col l">
    ${h}
    <p class="lead">${copy.lead}</p>
    <div class="btns">
      <a class="btn fill" href="#">${copy.cta1}</a>
      <a class="btn ghost" href="#">${copy.cta2}</a>
    </div>
  </div>
  <div class="r">
    <p class="eyebrow ${cls}"><i class="dot"></i>${copy.eyebrow}</p>
    <img class="scene" src="../assets/hero-scene.png" alt="">
    <span class="chip"><i></i>${copy.chip}</span>
  </div>
</div></section>`;

export default {
  section: 'hero-full',
  title: 'Website hero — round 8, the full section with each headline treatment',
  note: 'Everything settled so far, assembled: white floor slab at zoom 5.8, eyebrow pill at the card’s top right, no trial line, headline on exactly two lines breaking after "doorstep,". The layout is identical in all ten — only the headline treatment changes, so the type can be judged in context. The object slot is the live <Scene3D name="hero"> in the app; shown here as a still frame.',
  frame: { width: 1440, height: 820 },
  cols: 2,
  accent: t.red,
  sheetBg: '#0b0b0d',
  fonts: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap',
  base: `
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:${t.ink};background:${t.canvas}}
    h1{font-size:46px;font-weight:700;line-height:1.06;letter-spacing:-.026em}
    .lead{font-size:17px;line-height:1.55;max-width:33em;color:${t.body}}
    .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:500;border:1px solid ${t.hair};border-radius:999px;padding:7px 16px;background:#fff;white-space:nowrap;position:absolute;right:0;top:26px;z-index:2}
    .eyebrow.dk{border-color:transparent;background:${t.night};color:#fff}
    .dot{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .eyebrow.dk .dot{background:#fff}
    .btns{display:flex;gap:12px;align-items:center}
    .btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 26px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}
    .fill{background:${t.red};color:#fff}
    .ghost{background:${t.canvas};color:${t.ink};border:1px solid ${t.hair}}
    .ul{background:${underline};padding-bottom:.14em}
    .scene{display:block;width:100%;height:100%;object-fit:contain}
    .chip{position:absolute;left:0;bottom:58px;display:inline-flex;align-items:center;gap:8px;background:#fff;color:${t.ink};border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .sec{height:820px;position:relative;overflow:hidden;background:${t.wash};display:grid;place-items:center;padding:52px 56px}
    .card{width:100%;height:100%;background:#fff;border-radius:30px;box-shadow:0 1px 2px rgb(0 0 0/4%),0 18px 48px rgb(0 0 0/8%);display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:center;padding:0 52px;overflow:hidden}
    .col{display:flex;flex-direction:column;align-items:flex-start;gap:24px}
    .r{position:relative;height:560px;display:flex;align-items:center}
  `,
  variants: [
    {
      name: 'Tight and large',
      html: section(`<h1>${copy.a}<br>${copy.b} <span class="ul">${copy.c}</span></h1>`),
      css: `h1{font-size:50px;letter-spacing:-.034em;line-height:.99}`,
    },
    {
      name: 'Weight split — light in, heavy out',
      html: section(`<h1>${copy.a}<br><b>${copy.b} <span class="ul">${copy.c}</span></b></h1>`),
      css: `h1{font-weight:500;color:${t.body}}
        b{font-weight:800;color:${t.ink};letter-spacing:-.032em}`,
    },
    {
      name: 'Second line in brand red',
      html: section(`<h1>${copy.a}<br><span class="r2">${copy.b} ${copy.c}</span></h1>`),
      css: `h1{font-size:48px}
        .r2{color:${t.red}}`,
    },
    {
      name: 'Muted lead-in',
      html: section(`<h1><span class="m">${copy.a}</span><br>${copy.b} <span class="ul">${copy.c}</span></h1>`),
      css: `h1{font-size:48px;font-weight:800;letter-spacing:-.032em}
        .m{color:${t.mutedSoft};font-weight:600;letter-spacing:-.022em}`,
    },
    {
      name: 'Marker fill on “in sight.”',
      html: section(`<h1>${copy.a}<br>${copy.b} <span class="mk">${copy.c}</span></h1>`),
      css: `.mk{background:${t.red};color:#fff;border-radius:11px;padding:.02em .24em .1em;margin-left:.05em}`,
    },
    {
      name: 'Oversized red stop',
      html: section(`<h1>${copy.a}<br>${copy.b} in sight<span class="st">.</span></h1>`),
      css: `h1{font-size:50px;font-weight:800;letter-spacing:-.034em}
        .st{color:${t.red};font-size:1.1em;line-height:0}`,
    },
    {
      name: 'Rule between the lines',
      html: section(`<h1 class="stack"><span class="t1">${copy.a}</span><span class="rule"></span><span class="t2">${copy.b} <span class="ul">${copy.c}</span></span></h1>`),
      css: `.stack{display:flex;flex-direction:column;align-items:flex-start;gap:11px}
        .t2{font-weight:800;letter-spacing:-.032em}
        .rule{display:block;width:104px;height:5px;border-radius:99px;background:${t.red}}`,
    },
    {
      name: 'Second line steps out',
      html: section(`<h1>${copy.a}<br><span class="step">${copy.b} <span class="ul">${copy.c}</span></span></h1>`),
      css: `h1{font-size:48px}
        .step{display:inline-block;margin-left:.8em;font-weight:800;letter-spacing:-.032em}`,
    },
    {
      name: 'Tint behind “every case”',
      html: section(`<h1><span class="hl2">${copy.a}</span><br><span class="hl">${copy.b}</span> <span class="ul">${copy.c}</span></h1>`),
      css: `h1{font-size:48px;font-weight:800;letter-spacing:-.032em}
        .hl{background:${t.tint};border-radius:10px;padding:.02em .16em .08em}`,
    },
    {
      name: 'Red stop, dark pill',
      html: section(`<h1>${copy.a}<br>${copy.b} in sight<span class="st">.</span></h1>`, 'dk'),
      css: `h1{font-size:50px;font-weight:800;letter-spacing:-.034em}
        .st{color:${t.red};font-size:1.1em;line-height:0}`,
    },
  ],
};
