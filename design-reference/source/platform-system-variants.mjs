import { base, btn, card, depot, fonts, INK, PINK, pill, road, services, shell, SOFT, truck } from './platform-kit.mjs';

const top = { active: 'System', title: 'System', line: 'The services StockFlow runs on and the settings for every company.' };
const field = (label, value, hint) => `<p style="margin:14px 0 6px"><b>${label}</b></p><div style="height:44px;border:1px solid #ddd;border-radius:22px;padding:0 18px;display:flex;align-items:center">${value}</div><p class="mu" style="margin-top:6px">${hint}</p>`;
const settings = `${field('Trial length in days', '30', 'Applies to new companies')}${field('Typed questions per company each day', '10', 'The assistant stops at this number')}<div class="row" style="justify-content:flex-end;margin-top:18px">${btn('Save', 'p')}</div>`;

// The three services drawn: a counter, shelves of records, an envelope.
const art = {
  API: `<svg width="130" height="90" viewBox="0 0 130 90"><rect x="10" y="10" width="110" height="70" rx="10" fill="#fff"/><path d="M10 28h110" stroke="#ebebeb" stroke-width="2"/><circle cx="22" cy="19" r="3.500" fill="${PINK}"/><path d="M42 44L30 55l12 11M88 44l12 11-12 11M72 40L58 70" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  Database: `<svg width="130" height="90" viewBox="0 0 130 90">${[8, 34, 60].map((y) => `<rect x="20" y="${y}" width="90" height="22" rx="6" fill="#fff"/><circle cx="34" cy="${y + 11}" r="4" fill="${PINK}"/><path d="M48 ${y + 11}h48" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('')}</svg>`,
  Email: `<svg width="130" height="90" viewBox="0 0 130 90"><rect x="14" y="14" width="102" height="66" rx="9" fill="#fff"/><path d="M18 20l47 34 47-34" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="108" cy="18" r="11" fill="${INK}"/></svg>`,
};
const about = { API: 'Every screen reads and saves through it', Database: 'Where every company keeps its records', Email: 'Invites, orders, invoices and delivery codes' };

// A: all well across the top with the three drawn, settings below.
const across = shell({
  ...top,
  actions: btn('Check again'),
  body: `<section class="banner"><div style="padding:22px 32px 0"><p style="font-weight:600">StockFlow works</p><p style="margin-top:6px"><span class="big">3</span> <b style="font-size:18px">of 3 services answering</b></p><p style="font-size:13px">Checked at 4:16 pm</p>
<div style="display:grid;grid-template-columns:repeat(3,1fr);justify-items:center;margin-top:10px;padding-bottom:10px">${services.map((s) => `<div class="col" style="align-items:center;gap:6px">${art[s]}<b>${s}</b></div>`).join('')}</div></div>${road(24)}</section>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0">${card('Settings for all companies', settings)}${card('What each one does', services.map((s) => `<div class="row sb line" style="padding:16px 0"><div><b>${s}</b><p class="mu">${about[s]}</p></div>${pill('Working', 'ok')}</div>`).join(''))}</div>`,
});

// B: one card for each service, settings beside them.
const stack = shell({
  ...top,
  body: `<div style="display:grid;grid-template-columns:1.4fr 1fr;gap:16px;align-items:start"><div class="col" style="gap:16px">
${services.map((s) => `<section class="card row" style="padding:0;overflow:hidden;gap:0"><div style="background:${PINK};width:200px;height:140px;display:flex;flex-direction:column;justify-content:flex-end"><div style="display:flex;justify-content:center;margin-bottom:12px">${art[s]}</div>${road(16)}</div><div class="row sb" style="flex:1;padding:0 24px"><div><h3>${s}</h3><p class="mu">${about[s]}</p><p class="mu">Checked at 4:16 pm</p></div>${pill('Working', 'ok')}</div></section>`).join('')}
<div class="row" style="justify-content:flex-end">${btn('Check again')}</div></div>${card('Settings for all companies', settings)}</div>`,
});

export default {
  section: 'platform-system', title: 'Screen 8: system', fonts, base, cols: 2,
  variants: [{ name: 'All well across the top', html: across }, { name: 'One card for each service', html: stack }],
};
