import { avatar, base, btn, card, companies, depot, fonts, INK, MUTED, people, person, PINK, pill, road, shell, SOFT } from './platform-kit.mjs';

const top = { active: 'Companies', title: 'Companies', line: '3 companies, all active. You see their plan and access, never their stock or orders.' };
const search = `<div style="flex:1;height:42px;border:1px solid #ddd;border-radius:21px;padding:0 18px;display:flex;align-items:center;color:${MUTED}">Search by company or owner, e.g. City Traders</div>`;
const chips = `<div class="row" style="gap:8px">${['All 3', 'Active 3', 'Suspended 0'].map((t, i) => `<span class="btn" style="${i ? '' : `background:${SOFT};border-color:${SOFT};color:#c01240;font-weight:600`}">${t}</span>`).join('')}</div>`;
const filters = card('', `<div class="row">${search}${chips}<span class="btn">All plans</span></div>`, { style: 'padding:14px 20px' });

const tall = (c) => card('', `<div class="row" style="gap:12px">${avatar(c.short, 44)}<div style="flex:1;min-width:0"><h3>${c.name}</h3><p class="mu">${c.owner}</p></div>${pill('Active', 'ok')}</div>
<div style="margin:22px -20px 0;background:${PINK};padding:18px 20px 0;display:flex;justify-content:center">${depot(c.houses, 5, 250).replaceAll(PINK, INK).replaceAll(SOFT, '#fff')}</div><div style="margin:0 -20px">${road(20)}</div>
<div class="row sb" style="margin-top:16px"><b>Warehouses</b><span class="fact">${c.houses} <span class="mu">of 5</span></span></div>
<div class="row sb line" style="margin-top:12px;padding-top:12px"><b>People</b><span class="fact">${c.people} <span class="mu">of 30</span></span></div><div style="margin-top:8px">${people(c.people, 30, 15)}</div>
<div class="line" style="margin-top:14px;padding-top:12px"><p><b>Free trial</b></p><p class="mu">Ends 25 January, 29 days left</p></div>
<div class="row" style="justify-content:flex-end;margin-top:14px">${btn('Open company')}</div>`);

const cards = shell({
  ...top,
  body: `${filters}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${companies.map(tall).join('')}</div>`,
});

const row = (c, i) => `<div class="card row" style="gap:16px;padding:18px 22px;${i ? '' : `background:${SOFT}`}">
<div class="row" style="width:200px">${avatar(c.short, 44)}<div><h3>${c.name}</h3><p class="mu">${c.owner}</p></div></div>
<div class="col" style="align-items:center;gap:6px;width:130px">${depot(c.houses, 5, 120)}<span class="mu">${c.houses} of 5 warehouses</span></div>
<div class="col" style="gap:8px;flex:1">${people(c.people, 30, 14)}<span class="mu">${c.people} of 30 people</span></div>
<div style="width:88px"><b>Free trial</b><p class="mu">29 days left</p></div>${pill('Active', 'ok')}</div>`;
const list = shell({
  ...top,
  body: `${filters}<div style="display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;align-items:start"><div class="col" style="gap:12px">${companies.map(row).join('')}</div>
<aside class="card"><div class="row">${avatar('CT', 52)}<div><h2>City Traders</h2><p class="mu">Since December 2026</p></div></div>
<div style="display:flex;justify-content:center;margin:18px 0">${depot(2, 5, 220)}</div>
${[['Owner', 'Karim Ahmed'], ['Email', 'owner@example.com'], ['Plan', 'Free trial'], ['Trial ends', '25 January 2027'], ['Warehouses', '2 of 5'], ['People', '6 of 30']].map(([k, v]) => `<div class="row sb line" style="padding:10px 0"><span class="mu">${k}</span><b>${v}</b></div>`).join('')}
<div class="row" style="justify-content:flex-end;margin-top:14px">${btn('Suspend company', 'sm')}${btn('Open company', 'p sm')}</div></aside></div>`,
});

export default {
  section: 'platform-companies', title: 'Screen 2: companies', fonts, base, cols: 2,
  variants: [{ name: 'One building per company', html: cards }, { name: 'List with the chosen company beside it', html: list }],
};
