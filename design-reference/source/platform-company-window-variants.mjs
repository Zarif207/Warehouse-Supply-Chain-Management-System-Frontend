import { avatar, base, btn, card, companies, depot, fonts, INK, MUTED, people, PINK, pill, road, shell, SOFT } from './platform-kit.mjs';

const top = { active: 'Companies', title: 'Companies', line: '3 companies, all active.' };
const behind = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${companies.map((c) => card('', `<div class="row">${avatar(c.short)}<div><h3>${c.name}</h3><p class="mu">${c.owner}</p></div></div><div style="display:flex;justify-content:center;margin-top:18px">${depot(c.houses)}</div>`, { style: 'height:240px' })).join('')}</div>`;
const facts = (rows) => rows.map(([k, v]) => `<div class="row sb line" style="padding:10px 0"><span class="mu">${k}</span><b>${v}</b></div>`).join('');
const dim = (inner, style) => `<div style="position:absolute;inset:0;background:rgba(0,0,0,.35);${style}">${inner}</div>`;

// A: a window in the middle, the company drawn on pink at the top.
const windowA = `<div style="width:560px;background:#fff;border-radius:20px;overflow:hidden">
<div class="banner" style="border-radius:0;padding:22px 28px 0"><div class="row sb"><div><h2 style="font-size:22px">City Traders</h2><p>Karim Ahmed, owner@example.com</p></div>${pill('Active')}</div>
<div style="display:flex;justify-content:center;margin-top:12px">${depot(2, 5, 230).replaceAll(PINK, INK).replaceAll(SOFT, '#fff')}</div></div>${road(22)}
<div style="padding:18px 28px 24px"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">${[['Plan', 'Free trial', '29 days left'], ['Warehouses', '2 of 5', '3 more allowed'], ['People', '6 of 30', '24 more allowed']].map(([k, v, s]) => `<div style="background:#f7f7f7;border-radius:12px;padding:12px"><p class="mu">${k}</p><p class="fact">${v}</p><p class="mu">${s}</p></div>`).join('')}</div>
<div style="margin-top:14px">${people(6, 30, 15)}</div>
<div class="row" style="justify-content:flex-end;margin-top:20px">${btn('Close')}${btn('Suspend company', 'p')}</div></div></div>`;

// B: a panel from the right, what suspending does said in plain words above the button.
const panel = `<aside style="position:absolute;right:0;top:0;bottom:0;width:460px;background:#fff;padding:24px 28px;display:flex;flex-direction:column">
<div class="row">${avatar('CT', 52)}<div style="flex:1"><h2 style="font-size:22px">City Traders</h2><p class="mu">On StockFlow since December 2026</p></div>${btn('Close', 'sm')}</div>
<div style="display:flex;justify-content:center;margin:24px 0 8px">${depot(2, 5, 280)}</div><p class="mu" style="text-align:center">2 of 5 warehouses in use</p>
<div style="margin:18px 0 6px">${people(6, 30, 18)}</div><p class="mu">6 of 30 people</p>
<div style="margin-top:16px">${facts([['Owner', 'Karim Ahmed'], ['Email', 'owner@example.com'], ['Plan', 'Free trial'], ['Trial ends', '25 January 2027'], ['Status', 'Active']])}</div>
<div style="margin-top:auto;background:${SOFT};border-radius:14px;padding:16px"><b>Suspending stops their sign-in</b><p class="mu">Their records are kept. You can let them in again any time.</p><div class="row" style="justify-content:flex-end;margin-top:12px">${btn('Suspend company', 'p')}</div></div></aside>`;

export default {
  section: 'platform-company-window', title: 'Screen 3: one company, open', fonts, base, cols: 2,
  variants: [
    { name: 'Window in the middle', html: shell({ ...top, body: behind, overlay: dim(windowA, 'display:flex;align-items:center;justify-content:center') }) },
    { name: 'Panel from the right', html: shell({ ...top, body: behind, overlay: dim(panel, '') }) },
  ],
};
