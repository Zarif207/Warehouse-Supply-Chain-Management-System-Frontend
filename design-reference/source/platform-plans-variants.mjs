import { base, btn, card, depot, fonts, INK, people, PINK, pill, plans, road, shell, SOFT } from './platform-kit.mjs';

const top = { active: 'Plans', title: 'Plans', line: 'What a company pays each month and how far it can grow.' };
// The plan drawn: as many warehouses as it allows.
const houses = (n, w) => `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">${Array.from({ length: n }, () => depot(1, 1, w)).join('')}</div>`;

const tall = (p, hot) => `<section class="card" style="padding:0;overflow:hidden">
<div class="banner" style="border-radius:0;padding:24px 28px 0;${hot ? '' : `background:${SOFT};color:${INK}`}"><div class="row sb"><h2 style="font-size:22px">${p.name}</h2>${pill(`${p.used} companies`)}</div>
<p style="margin-top:10px"><span class="big">BDT ${p.price}</span> <b>a month</b></p>
<div style="height:120px;display:flex;align-items:flex-end;justify-content:center">${hot ? houses(5, 86).replaceAll(PINK, INK).replaceAll(SOFT, '#fff') : depot(1, 1, 150)}</div></div>${road(22)}
<div style="padding:20px 28px 24px">
<div class="row sb"><b>Warehouses</b><span class="fact">${p.houses}</span></div>
<div class="row sb line" style="margin-top:12px;padding-top:12px"><b>People</b><span class="fact">${p.people}</span></div><div style="margin-top:10px;height:36px">${people(p.people, p.people, 15)}</div>
<p class="mu line" style="margin-top:12px;padding-top:12px">Suppliers do not count as people.</p>
<div class="row" style="justify-content:flex-end;margin-top:14px">${btn(`Change ${p.name}`, hot ? 'p' : '')}</div></div></section>`;
const trial = card('Free trial', `<div class="row sb"><p>Every new company starts with <b>30 days</b> free. <span class="mu">3 companies are on it now.</span></p>${btn('Change trial length')}</div>`, { style: 'padding:18px 28px' });

const side = shell({ ...top, body: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">${tall(plans[0], false)}${tall(plans[1], true)}</div>${trial}` });

const line = (label, a, b) => `<tr><td><b>${label}</b></td><td>${a}</td><td>${b}</td></tr>`;
const compare = shell({
  ...top,
  body: `<section class="card" style="padding:0;overflow:hidden"><div class="banner" style="border-radius:0;padding:22px 28px 0"><div style="display:grid;grid-template-columns:240px 1fr 1fr;align-items:end"><div style="padding-bottom:16px"><p style="font-weight:600">Companies paying</p><p class="big" style="margin-top:6px">0</p><p style="font-size:13px">3 are on the free trial</p></div>
${plans.map((p) => `<div class="col" style="align-items:center;gap:8px"><p style="font-size:22px;font-weight:600">${p.name}</p><p><span class="big" style="font-size:34px">BDT ${p.price}</span> a month</p><div style="height:70px;display:flex;align-items:flex-end">${p.houses === 1 ? depot(1, 1, 110).replaceAll(PINK, INK).replaceAll(SOFT, '#fff') : houses(5, 62).replaceAll(PINK, INK).replaceAll(SOFT, '#fff')}</div></div>`).join('')}</div></div>${road(22)}
<div style="padding:8px 28px 20px"><table><colgroup><col style="width:240px"><col><col></colgroup><style>td+td{text-align:center}</style>
${line('Warehouses', '<span class="fact">1</span>', '<span class="fact">5</span>')}
${line('People', `<div style="display:flex;justify-content:center">${people(5, 5, 18)}</div><p class="mu">5</p>`, `<div style="max-width:330px;margin:0 auto">${people(30, 30, 16)}</div><p class="mu">30</p>`)}
${line('Companies on it now', '0', '0')}
<tr><td></td><td>${btn('Change Starter')}</td><td>${btn('Change Business', 'p')}</td></tr></table></div></section>${trial}`,
});

export default {
  section: 'platform-plans', title: 'Screen 4: plans', fonts, base, cols: 2,
  variants: [{ name: 'Two plans side by side', html: side }, { name: 'One card that compares them', html: compare }],
};
