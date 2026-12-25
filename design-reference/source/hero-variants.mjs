// StockFlow website hero — 10 variations. Tokens and copy come from design-reference/brand.md.
// Rendered as static HTML/CSS; the live hero's three.js scene is stood in by assets/overview.svg or flat CSS.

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
  strong: '#f2f2f2',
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

const proofRow = (cls = '') =>
  copy.proofs
    .map((p) => `<li class="${cls}"><b>${p.title}</b><span>${p.text}</span></li>`)
    .join('');

const eyebrow = (cls = '') =>
  `<p class="eyebrow ${cls}"><i class="dot"></i>${copy.eyebrow}</p>`;

const buttons = (ghostCls = 'ghost') =>
  `<div class="btns"><a class="btn fill" href="#">${copy.cta1}</a><a class="btn ${ghostCls}" href="#">${copy.cta2}</a></div>`;

const scene = (extra = '') => `<img class="scene ${extra}" src="../assets/overview.svg" alt="">`;

export default {
  section: 'hero',
  title: 'Website hero — 10 clean variations',
  note: 'Same copy, same tokens (site red #ee0000, Figtree, hand-drawn underline, dotted texture) in every one. They differ in layout, surface, density and how the warehouse visual is used. The 3D scene is stood in by the project’s own overview.svg.',
  frame: { width: 1440, height: 820 },
  cols: 3,
  accent: t.red,
  sheetBg: '#0b0b0d',
  fonts: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap',
  base: `
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:${t.ink};background:${t.canvas}}
    h1{font-weight:700;letter-spacing:-.022em;line-height:1.06;font-size:62px}
    .lead{font-size:19px;line-height:1.55;max-width:34em}
    .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:500}
    .dot{width:8px;height:8px;border-radius:999px;background:${t.red};flex:none}
    .btns{display:flex;gap:12px;align-items:center}
    .btn{display:inline-flex;align-items:center;justify-content:center;height:54px;padding:0 28px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap}
    .fill{background:${t.red};color:#fff}
    .ghost{background:${t.canvas};color:${t.ink};border:1px solid ${t.hair}}
    .ghost-dark{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.3)}
    .ul{background:${underline};padding-bottom:.14em}
    .trial{font-size:16px;font-weight:700;color:${t.red}}
    ul{list-style:none}
    .proofs{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
    .proofs b{display:block;font-size:16px;font-weight:600;margin-bottom:4px}
    .proofs span{font-size:14px;line-height:1.43;color:${t.muted}}
    .scene{display:block;width:100%;height:100%;object-fit:contain}
    .chip{display:inline-flex;align-items:center;gap:8px;background:#fff;color:${t.ink};border-radius:999px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}
    .chip i{width:8px;height:8px;border-radius:999px;background:${t.red}}
    .dots{background-image:radial-gradient(rgb(248 113 113/16%) 1px,transparent 1px);background-size:26px 26px}
  `,
  variants: [
    {
      name: 'Night split, calmed',
      html: `<section class="h dots">
        <div class="l">
          ${eyebrow()}
          <h1>${copy.h1a}<br><span class="t">${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('ghost-dark')}
          <p class="trial">${copy.trial}</p>
          <ul class="proofs">${proofRow()}</ul>
        </div>
        <div class="r">${scene()}</div>
      </section>`,
      css: `.h{height:820px;background:${t.night};color:#fff;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;padding:0 96px}
        .l{display:flex;flex-direction:column;gap:26px;align-items:flex-start}
        .t{color:${t.tint}}
        .lead{color:${t.borderStrong}}
        .proofs{border-top:1px solid rgb(255 255 255/15%);padding-top:26px;width:100%}
        .proofs span{color:${t.borderStrong}}
        .r{height:460px}`,
    },
    {
      name: 'Editorial light, bleed right',
      html: `<section class="h">
        <div class="l">
          ${eyebrow()}
          <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <p class="trial">${copy.trial}</p>
        </div>
        <div class="r">${scene()}</div>
        <ul class="proofs">${proofRow()}</ul>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};display:grid;grid-template-columns:minmax(0,560px) 1fr;grid-template-rows:1fr auto;column-gap:48px;align-items:center;padding:72px 0 0 96px}
        .l{display:flex;flex-direction:column;gap:24px;align-items:flex-start}
        h1{font-size:66px}
        .lead{color:${t.body};max-width:30em}
        .r{height:430px;background:${t.wash};border-radius:28px 0 0 28px;padding:40px 56px;display:flex;align-items:center}
        .proofs{grid-column:1/-1;border-top:1px solid ${t.hairSoft};margin-top:56px;padding:30px 96px;background:${t.soft}}`,
    },
    {
      name: 'Centered statement',
      html: `<section class="h dots">
        ${eyebrow()}
        <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
        <p class="lead">${copy.lead}</p>
        ${buttons()}
        <p class="trial">${copy.trial}</p>
        <div class="band">${scene()}<span class="chip c1"><i></i>${copy.chips[0]}</span><span class="chip c2"><i></i>${copy.chips[2]}</span></div>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};display:flex;flex-direction:column;align-items:center;text-align:center;padding:54px 120px 0;gap:18px;overflow:hidden}
        h1{font-size:56px;max-width:16ch}
        .lead{color:${t.body};max-width:58ch;font-size:17px}
        .btns{margin-top:4px}
        .band{position:relative;width:1020px;height:286px;margin-top:14px;background:${t.wash};border-radius:28px 28px 0 0;padding:20px 60px 0}
        .c1{position:absolute;top:30px;left:-34px}
        .c2{position:absolute;bottom:60px;right:-28px}`,
    },
    {
      name: 'Bento, four panels',
      html: `<section class="h">
        <div class="l">
          ${eyebrow()}
          <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <p class="trial">${copy.trial}</p>
        </div>
        <div class="grid">
          <div class="cell wide">${scene()}</div>
          ${copy.proofs.map((p) => `<div class="cell"><b>${p.title}</b><span>${p.text}</span></div>`).join('')}
        </div>
      </section>`,
      css: `.h{height:820px;background:${t.soft};display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding:0 88px}
        .l{display:flex;flex-direction:column;gap:22px;align-items:flex-start}
        h1{font-size:58px}
        .lead{color:${t.body};font-size:18px;max-width:28em}
        .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
        .cell{background:${t.canvas};border:1px solid ${t.hairSoft};border-radius:20px;padding:22px;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;min-height:150px}
        .cell b{font-size:17px;font-weight:600}
        .cell span{font-size:14px;color:${t.muted};line-height:1.43}
        .wide{grid-column:1/-1;min-height:330px;padding:26px 36px;justify-content:center;background:${t.wash};border-color:transparent}`,
    },
    {
      name: 'Floating card on night',
      html: `<section class="h">
        <div class="bg">${scene()}</div>
        <div class="card">
          ${eyebrow()}
          <h1>${copy.h1a} ${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <p class="trial">${copy.trial}</p>
          <ul class="proofs">${proofRow()}</ul>
        </div>
      </section>`,
      css: `.h{height:820px;background:${t.night};position:relative;display:flex;align-items:center;padding:0 96px;overflow:hidden}
        .bg{position:absolute;inset:0 -80px 0 46%;display:flex;align-items:center;opacity:.95}
        .card{position:relative;width:660px;background:${t.canvas};border-radius:32px;padding:48px 52px;display:flex;flex-direction:column;gap:22px;align-items:flex-start;box-shadow:0 30px 70px rgb(0 0 0/35%)}
        h1{font-size:52px}
        .lead{color:${t.body};font-size:17px}
        .proofs{border-top:1px solid ${t.hairSoft};padding-top:22px;width:100%;gap:18px}`,
    },
    {
      name: 'Swiss rules, type only',
      html: `<section class="h">
        <div class="top">${eyebrow()}<span class="idx">01 / Warehouse OS</span></div>
        <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
        <div class="mid">
          <p class="lead">${copy.lead}</p>
          <div class="act">${buttons()}<p class="trial">${copy.trial}</p></div>
        </div>
        <ul class="proofs">${proofRow()}</ul>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};display:flex;flex-direction:column;padding:56px 96px 64px;gap:0}
        .top{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${t.ink};padding-bottom:18px}
        .idx{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${t.muted}}
        h1{font-size:86px;line-height:1.02;margin:54px 0 auto;max-width:17ch}
        .mid{display:grid;grid-template-columns:1fr auto;gap:60px;align-items:end;padding-bottom:40px}
        .lead{color:${t.body};max-width:46ch}
        .act{display:flex;flex-direction:column;gap:14px;align-items:flex-end}
        .proofs{border-top:1px solid ${t.hair};padding-top:26px}`,
    },
    {
      name: 'Wash panel, side label',
      html: `<section class="h">
        <span class="rail">Live inventory · StockFlow</span>
        <div class="l">
          ${eyebrow()}
          <h1>${copy.h1a}<br>${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons()}
          <ul class="proofs">${proofRow()}</ul>
        </div>
        <div class="r"><span class="chip"><i></i>${copy.chips[1]}</span>${scene()}<p class="trial">${copy.trial}</p></div>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};display:grid;grid-template-columns:64px 1fr 600px;align-items:center;padding:40px 40px 40px 0;gap:48px}
        .rail{writing-mode:vertical-rl;transform:rotate(180deg);justify-self:center;font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${t.mutedSoft}}
        .l{display:flex;flex-direction:column;gap:24px;align-items:flex-start}
        h1{font-size:58px}
        .lead{color:${t.body};font-size:18px;max-width:30em}
        .proofs{border-top:1px solid ${t.hairSoft};padding-top:22px;width:100%;margin-top:6px}
        .r{height:740px;background:${t.wash};border-radius:32px;padding:36px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between}
        .r .scene{height:520px}`,
    },
    {
      name: 'Red block, white type',
      html: `<section class="h">
        <div class="block"></div>
        <div class="l">
          ${eyebrow('on-red')}
          <h1>${copy.h1a}<br>${copy.h1b} <span class="uw">${copy.h1c}</span></h1>
          <p class="lead">${copy.lead}</p>
          <div class="btns"><a class="btn white" href="#">${copy.cta1}</a><a class="btn ghost-dark" href="#">${copy.cta2}</a></div>
          <p class="trial white-t">${copy.trial}</p>
        </div>
        <div class="r">${scene()}<ul class="proofs">${proofRow()}</ul></div>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};position:relative;display:grid;grid-template-columns:680px 1fr;align-items:center;padding:0 0 0 88px;gap:72px;overflow:hidden}
        .block{position:absolute;inset:0 46% 0 0;background:${t.red};border-radius:0 160px 0 0}
        .l{position:relative;display:flex;flex-direction:column;gap:22px;align-items:flex-start;color:#fff;padding:0 84px 0 0}
        h1{font-size:56px}
        .uw{border-bottom:5px solid rgb(255 255 255/.85);padding-bottom:.06em}
        .lead{color:rgb(255 255 255/.86);font-size:18px}
        .white{background:#fff;color:${t.ink}}
        .white-t{color:#fff}
        .eyebrow.on-red{color:#fff}
        .eyebrow.on-red .dot{background:#fff}
        .r{position:relative;display:flex;flex-direction:column;gap:26px;padding-right:72px}
        .r .scene{height:340px}
        .proofs{border-top:1px solid ${t.hairSoft};padding-top:22px;gap:18px}`,
    },
    {
      name: 'Stacked over wide dock',
      html: `<section class="h">
        <div class="l">
          ${eyebrow()}
          <h1>${copy.h1a} ${copy.h1b} <span class="ul">${copy.h1c}</span></h1>
          <div class="row"><p class="lead">${copy.lead}</p><div class="act">${buttons()}<p class="trial">${copy.trial}</p></div></div>
        </div>
        <div class="dock dots">
          <ul class="chips">${copy.chips.map((c) => `<li class="chip"><i></i>${c}</li>`).join('')}</ul>
          <div class="stage">${scene()}</div>
        </div>
      </section>`,
      css: `.h{height:820px;background:${t.canvas};display:flex;flex-direction:column;overflow:hidden}
        .l{padding:60px 96px 36px;display:flex;flex-direction:column;gap:24px}
        h1{font-size:60px;max-width:18ch}
        .row{display:grid;grid-template-columns:1fr auto;gap:60px;align-items:end}
        .lead{color:${t.body};max-width:52ch}
        .act{display:flex;flex-direction:column;gap:12px;align-items:flex-end}
        .dock{position:relative;flex:1;background:${t.night};padding:36px 96px;display:flex;align-items:center;overflow:hidden}
        .chips{display:flex;flex-direction:column;gap:12px;align-items:flex-start;position:relative;z-index:1}
        .stage{position:absolute;right:60px;top:0;bottom:0;width:860px;display:flex;align-items:center}`,
    },
    {
      name: 'Spotlight glass panel',
      html: `<section class="h">
        <div class="glow"></div>
        <div class="l">
          ${eyebrow()}
          <h1>${copy.h1a}<br><span class="t">${copy.h1b} <span class="ul">${copy.h1c}</span></span></h1>
          <p class="lead">${copy.lead}</p>
          ${buttons('ghost-dark')}
          <p class="trial">${copy.trial}</p>
        </div>
        <div class="glass">
          <div class="bar"><i></i><i></i><i></i></div>
          ${scene()}
          <ul class="proofs">${proofRow()}</ul>
        </div>
      </section>`,
      css: `.h{height:820px;background:${t.night};color:#fff;position:relative;display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding:0 88px;overflow:hidden}
        .glow{position:absolute;width:900px;height:900px;left:-240px;top:-300px;background:radial-gradient(circle,rgb(238 0 0/.22),transparent 62%)}
        .l{position:relative;display:flex;flex-direction:column;gap:24px;align-items:flex-start}
        .t{color:${t.tint}}
        .lead{color:${t.borderStrong};font-size:18px}
        .glass{position:relative;background:rgb(255 255 255/.06);border:1px solid rgb(255 255 255/.14);border-radius:28px;padding:22px 26px 26px;display:flex;flex-direction:column;gap:18px;backdrop-filter:blur(8px)}
        .bar{display:flex;gap:7px}
        .bar i{width:11px;height:11px;border-radius:999px;background:rgb(255 255 255/.22)}
        .glass .scene{height:360px;background:rgb(255 255 255/.92);border-radius:16px;padding:18px}
        .proofs{border-top:1px solid rgb(255 255 255/.14);padding-top:18px;gap:16px}
        .proofs span{color:${t.borderStrong}}`,
    },
  ],
};
