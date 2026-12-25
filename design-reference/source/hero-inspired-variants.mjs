// StockFlow website hero — round 2, traits borrowed from logistics/warehouse work on Behance.
// Borrowed traits (re-expressed in StockFlow tokens, never copied): oversized ghost wordmark bleeding off the
// frame (Obra, S CARGO), saturated brand-colour field with the product floating on it (Syntrex), browser/device
// frame around the product (Logistics Automation Platform), outlined wordmark overlapping the screen (VAYAX),
// thin grid lines with small corner meta labels (Obra), diagonal colour split (Brava), trust row under the CTAs.
// Copy, chips, stats and routes all come from HeroSection.tsx.

const t = {
  red: '#ee0000',
  redStrong: '#c50000',
  tint: '#f7d4d6',
  amber: '#fbbf24',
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
  borderStrong: '#c1c1c1',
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

const buttons = (fill = 'fill', ghost = 'ghost') =>
  `<div class="btns"><a class="btn ${fill}" href="#">${copy.cta1}</a><a class="btn ${ghost}" href="#">${copy.cta2}</a></div>`;

const proofRow = () =>
  copy.proofs.map((p) => `<li><b>${p.title}</b><span>${p.text}</span></li>`).join('');

const checkRow = () =>
  copy.proofs.map((p) => `<li><i class="tick">✓</i><b>${p.title}</b> <span>${p.text}</span></li>`).join('');

const scene = (cls = '') => `<img class="scene ${cls}" src="../assets/overview.svg" alt="">`;

// A small, honest slice of the product: the dock activity the hero already names, plus the three stats.
const panel = (tone = 'light') => `<div class="panel ${tone}">
  <div class="ptop"><i></i><i></i><i></i><b>${copy.meta}</b></div>
  <ul class="feed">${copy.chips.map((c) => `<li><span class="pdot"></span>${c}</li>`).join('')}</ul>
  <ul class="pstats">${copy.proofs.map((p) => `<li><b>${p.title}</b><span>${p.text}</span></li>`).join('')}</ul>
</div>`;

export default {
  section: 'hero-inspired',
  title: 'Website hero — round 2, borrowed from the best logistics work on Behance',
  note: 'Traits taken from Obra, Syntrex, VAYAX, S CARGO, Brava and the Logistics Automation Platform landing page — ghost wordmarks, colour fields, device frames, grid lines, diagonal splits — all re-expressed in StockFlow’s own red, Figtree and copy. Nothing cloned, no invented numbers.',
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
    .checks{display:flex;gap:26px;flex-wrap:wrap}
    .checks li{display:flex;align-items:center;gap:8px;font-size:14px}
    .checks b{font-weight:600}
    .tick{display:grid;place-items:center;width:20px;height:20px;border-radius:999px;background:${t.red};color:#fff;font-size:11px;font-style:normal;flex:none}
    .scene{display:block;width:100%;height:100%;object-fit:contain}
    .chip{display:inline-flex;align-items:center;gap:8px;background:#fff;color:${t.ink};border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:${t.red}}
    .ghosttype{position:absolute;font-weight:800;letter-spacing:-.05em;white-space:nowrap;pointer-events:none;line-height:1}
    .panel{border-radius:20px;overflow:hidden;display:flex;flex-direction:column}
    .panel.light{background:#fff;color:${t.ink};box-shadow:0 30px 70px rgb(0 0 0/22%)}
    .panel.light .feed li,.panel.light .pstats b{color:${t.ink}}
    .panel.light .pstats span{color:${t.muted}}
    .panel.dark{background:#17171a;border:1px solid rgb(255 255 255/.1)}
    .ptop{display:flex;align-items:center;gap:7px;padding:14px 18px;border-bottom:1px solid ${t.hairSoft}}
    .panel.dark .ptop{border-color:rgb(255 255 255/.1)}
    .ptop i{width:10px;height:10px;border-radius:999px;background:${t.hair}}
    .panel.dark .ptop i{background:rgb(255 255 255/.18)}
    .ptop b{margin-left:10px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${t.mutedSoft}}
    .feed{padding:16px 18px;display:flex;flex-direction:column;gap:10px}
    .feed li{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:500;padding:11px 14px;border-radius:12px;background:${t.soft}}
    .panel.dark .feed li{background:rgb(255 255 255/.05);color:#fff}
    .pdot{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .pstats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:4px 18px 18px}
    .pstats li{padding:12px 14px;border-radius:12px;border:1px solid ${t.hairSoft}}
    .panel.dark .pstats li{border-color:rgb(255 255 255/.1)}
    .pstats b{display:block;font-size:14px;font-weight:600}
    .pstats span{font-size:12px;color:${t.muted};line-height:1.33}
    .panel.dark .pstats b{color:#fff}
    .panel.dark .pstats span{color:${t.borderStrong}}
    .meta{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${t.mutedSoft}}
  `,
  variants: [
    {
      name: 'Ghost wordmark, night',
      html: `<section class="h">
        <span class="ghosttype gw">STOCKFLOW</span>
        <div class="l">
          ${eyebrow('dk')}
          <h1>${copy.h1a}<br><span class="tt">${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('fill', 'ghost-dark')}
          <p class="trial">${copy.trial}</p>
          <ul class="proofs">${proofRow()}</ul>
        </div>
        <div class="r">${scene()}</div>
      </section>`,
      css: `.h{height:820px;background:${t.night};color:#fff;position:relative;display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center;padding:0 88px;overflow:hidden}
        .gw{top:-26px;left:-40px;font-size:250px;color:rgb(255 255 255/.045)}
        .l{position:relative;display:flex;flex-direction:column;gap:22px;align-items:flex-start}
        .eyebrow.dk{border-color:rgb(255 255 255/.22);color:${t.tint}}
        .tt{color:${t.tint}}
        .lead{color:${t.borderStrong}}
        .proofs{border-top:1px solid rgb(255 255 255/.15);padding-top:22px;width:100%}
        .proofs span{color:${t.borderStrong}}
        .r{position:relative;height:420px}`,
    },
    {
      name: 'Red field, floating screen',
      html: `<section class="h">
        <span class="ghosttype gw">IN SIGHT</span>
        <div class="l">
          ${eyebrow('on')}
          <h1>${copy.h1a}<br>${copy.h1b} <span class="uw">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('white', 'ghost-dark')}
          <p class="trial on">${copy.trial}</p>
        </div>
        <div class="r">${panel('light')}</div>
      </section>`,
      css: `.h{height:820px;background:${t.red};color:#fff;position:relative;display:grid;grid-template-columns:1fr 560px;gap:60px;align-items:center;padding:0 88px;overflow:hidden}
        .gw{bottom:-50px;left:-20px;font-size:200px;color:rgb(255 255 255/.1)}
        .l{position:relative;display:flex;flex-direction:column;gap:22px;align-items:flex-start}
        .eyebrow.on{border-color:rgb(255 255 255/.4);color:#fff}
        .eyebrow.on .dot{background:#fff}
        .uw{border-bottom:5px solid rgb(255 255 255/.9);padding-bottom:.05em}
        .lead{color:rgb(255 255 255/.88)}
        .trial.on{color:#fff}
        .r{position:relative}`,
    },
    {
      name: 'Browser frame, centered',
      html: `<section class="h">
        ${eyebrow()}
        <h1>${copy.h1a} ${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
        <p class="lead">${copy.lead}</p>
        ${buttons()}
        <ul class="checks">${checkRow()}</ul>
        <div class="frame"><div class="ptop"><i></i><i></i><i></i><b>${copy.meta}</b></div><div class="stage">${scene()}</div></div>
      </section>`,
      css: `.h{height:820px;background:${t.soft};display:flex;flex-direction:column;align-items:center;text-align:center;padding:52px 120px 0;gap:18px;overflow:hidden}
        h1{font-size:54px;max-width:18ch}
        .lead{color:${t.body};max-width:58ch;font-size:17px}
        .checks{justify-content:center;color:${t.muted}}
        .frame{width:1080px;margin-top:20px;background:#fff;border-radius:18px 18px 0 0;box-shadow:0 -4px 60px rgb(0 0 0/12%);overflow:hidden}
        .stage{height:250px;padding:14px 40px;background:${t.wash}}`,
    },
    {
      name: 'Outlined mark over panel',
      html: `<section class="h">
        <span class="ghosttype gw">STOCKFLOW</span>
        <div class="box">${scene()}<span class="chip c"><i></i>${copy.chips[1]}</span></div>
        <div class="l">
          ${eyebrow('dk')}
          <h1>${copy.h1a}<br><span class="tt">${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('fill', 'ghost-dark')}
          <p class="trial">${copy.trial}</p>
        </div>
      </section>`,
      css: `.h{height:820px;background:${t.night};color:#fff;position:relative;overflow:hidden}
        .gw{top:40px;left:50%;transform:translateX(-50%);font-size:188px;color:transparent;-webkit-text-stroke:2px rgb(255 255 255/.2)}
        .box{position:absolute;right:64px;top:170px;width:680px;height:400px;background:${t.wash};border-radius:28px;padding:26px 36px;display:flex;align-items:center}
        .c{position:absolute;left:-30px;top:40px}
        .l{position:absolute;left:88px;bottom:72px;width:590px;display:flex;flex-direction:column;gap:20px;align-items:flex-start}
        .eyebrow.dk{border-color:rgb(255 255 255/.22);color:${t.tint}}
        .tt{color:${t.tint}}
        h1{font-size:52px}
        .lead{color:${t.borderStrong};font-size:17px;max-width:30em}
        .tr{position:absolute;right:88px;bottom:46px}`,
    },
    {
      name: 'Grid lines, corner meta',
      html: `<section class="h">
        <span class="meta m1">${copy.meta}</span>
        <span class="meta m2">01 / 06</span>
        ${eyebrow()}
        <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
        <p class="lead">${copy.lead}</p>
        ${buttons()}
        <p class="trial">${copy.trial}</p>
        <div class="stage">${scene()}</div>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:64px 120px 0;gap:16px;overflow:hidden;
          background-image:repeating-linear-gradient(90deg,${t.hairSoft} 0 1px,transparent 1px 180px),repeating-linear-gradient(0deg,${t.hairSoft} 0 1px,transparent 1px 180px)}
        .m1{position:absolute;left:34px;top:30px}
        .m2{position:absolute;right:34px;top:30px}
        h1{font-size:56px;max-width:17ch}
        .lead{color:${t.body};max-width:56ch;font-size:17px}
        .stage{width:900px;height:280px;margin-top:10px}`,
    },
    {
      name: 'Diagonal red split',
      html: `<section class="h">
        <div class="wedge"></div>
        <div class="l">
          ${eyebrow('on')}
          <h1>${copy.h1a}<br>${copy.h1b} <span class="uw">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('white', 'ghost-dark')}
          <p class="trial on">${copy.trial}</p>
        </div>
        <div class="r">${scene()}<ul class="proofs">${proofRow()}</ul></div>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};position:relative;display:grid;grid-template-columns:620px 1fr;align-items:center;gap:40px;padding:0 72px 0 88px;overflow:hidden}
        .wedge{position:absolute;inset:0;background:${t.red};clip-path:polygon(0 0,52% 0,40% 100%,0 100%)}
        .l{position:relative;color:#fff;display:flex;flex-direction:column;gap:20px;align-items:flex-start;padding-right:90px}
        h1{font-size:52px}
        .eyebrow.on{border-color:rgb(255 255 255/.4);color:#fff}
        .eyebrow.on .dot{background:#fff}
        .uw{border-bottom:5px solid rgb(255 255 255/.9);padding-bottom:.05em}
        .lead{color:rgb(255 255 255/.88);font-size:17px}
        .trial.on{color:#fff}
        .r{position:relative;display:flex;flex-direction:column;gap:22px}
        .r .scene{height:360px}
        .proofs{border-top:1px solid ${t.hairSoft};padding-top:20px;gap:18px}`,
    },
    {
      name: 'Night, trust row, device',
      html: `<section class="h">
        <div class="l">
          ${eyebrow('dk')}
          <h1>${copy.h1a}<br><span class="tt">${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('fill', 'ghost-dark')}
          <p class="trial">${copy.trial}</p>
          <ul class="checks dk">${checkRow()}</ul>
        </div>
        <div class="r">${panel('dark')}</div>
      </section>`,
      css: `.h{height:820px;background:${t.night};color:#fff;display:grid;grid-template-columns:1fr 540px;gap:64px;align-items:center;padding:0 88px}
        .l{display:flex;flex-direction:column;gap:22px;align-items:flex-start}
        .eyebrow.dk{border-color:rgb(255 255 255/.22);color:${t.tint}}
        .tt{color:${t.tint}}
        .lead{color:${t.borderStrong}}
        .checks.dk{flex-direction:column;gap:12px;border-top:1px solid rgb(255 255 255/.15);padding-top:20px;width:100%}
        .checks.dk span{color:${t.borderStrong}}`,
    },
    {
      name: 'Stat band below',
      html: `<section class="h">
        <div class="top">
          <div class="l">
            ${eyebrow()}
            <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
            <p class="lead">${copy.lead}</p>
            ${buttons()}
            <p class="trial">${copy.trial}</p>
          </div>
          <div class="r">${scene()}</div>
        </div>
        <ul class="band">${copy.proofs.map((p) => `<li><b>${p.title}</b><span>${p.text}</span></li>`).join('')}</ul>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};display:flex;flex-direction:column}
        .top{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;padding:0 88px}
        .l{display:flex;flex-direction:column;gap:20px;align-items:flex-start}
        h1{font-size:54px}
        .lead{color:${t.body};font-size:17px;max-width:30em}
        .r{height:380px}
        .band{background:${t.night};color:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:40px;padding:38px 88px}
        .band li{display:flex;flex-direction:column;gap:6px;border-left:3px solid ${t.red};padding-left:18px}
        .band b{font-size:30px;font-weight:700;letter-spacing:-.02em}
        .band span{font-size:15px;color:${t.borderStrong}}`,
    },
    {
      name: 'Full-bleed scene, scrim',
      html: `<section class="h">
        <div class="bg">${scene()}</div>
        <div class="scrim"></div>
        <div class="l">
          ${eyebrow('dk')}
          <h1>${copy.h1a}<br><span class="tt">${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('fill', 'ghost-dark')}
          <p class="trial">${copy.trial}</p>
        </div>
        <ul class="chips">${copy.chips.map((c) => `<li class="chip"><i></i>${c}</li>`).join('')}</ul>
      </section>`,
      css: `.h{height:820px;background:${t.night};color:#fff;position:relative;display:flex;align-items:center;padding:0 88px;overflow:hidden}
        .bg{position:absolute;inset:-6% -4% 6% 18%;opacity:.92}
        .scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgb(15 15 17/.97) 33%,rgb(15 15 17/.42) 58%,rgb(15 15 17/.5))}
        .l{position:relative;width:620px;display:flex;flex-direction:column;gap:22px;align-items:flex-start}
        .eyebrow.dk{border-color:rgb(255 255 255/.22);color:${t.tint}}
        .tt{color:${t.tint}}
        .lead{color:${t.borderStrong};font-size:17px}
        .chips{position:absolute;left:88px;right:88px;bottom:48px;display:flex;gap:12px}`,
    },
    {
      name: 'Two-tone card stack',
      html: `<section class="h">
        <div class="card wash">
          ${eyebrow()}
          <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <p class="trial">${copy.trial}</p>
        </div>
        <div class="card dark">${panel('dark')}<span class="meta mm">${copy.meta}</span></div>
      </section>`,
      css: `.h{height:820px;background:${t.soft};display:grid;grid-template-columns:1.08fr 1fr;gap:20px;padding:40px;align-items:stretch}
        .card{border-radius:32px;padding:56px 52px;display:flex;flex-direction:column;gap:20px;align-items:flex-start;justify-content:center}
        .wash{background:${t.wash}}
        h1{font-size:52px}
        .lead{color:${t.body};font-size:17px}
        .dark{background:${t.night};padding:40px;justify-content:center;position:relative}
        .dark .panel{width:100%}
        .mm{position:absolute;left:40px;bottom:28px;color:rgb(255 255 255/.45)}`,
    },
  ],
};
