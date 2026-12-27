import { avatar, base, btn, card, companies, depot, fonts, INK, MUTED, people, PINK, pill, plans, reports, road, screen, services, shell, TONE, truck } from './platform-kit.mjs';

const top = { active: 'Dashboard', title: 'Good afternoon, Platform', line: 'Sunday 27 December' };
const tree = `<div style="width:30px;height:66px;position:relative"><i style="position:absolute;bottom:0;left:13px;width:4px;height:30px;background:${INK}"></i><i style="position:absolute;top:0;left:0;width:30px;height:42px;border-radius:15px;background:${TONE}"></i></div>`;
// A company's building on the street: white, so it reads on the pink.
const building = (c) => `<div class="col" style="align-items:center;gap:6px"><span style="background:#fff;color:${INK};border-radius:6px;padding:4px 12px;font-weight:600;font-size:13px">${c.name}</span>
<svg width="190" height="92" viewBox="0 0 190 92"><path d="M0 34L95 0l95 34v10H0z" fill="${INK}"/><rect x="12" y="42" width="166" height="50" fill="#fff"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${22 + i * 31}" y="54" width="22" height="38" rx="2" fill="${i < c.houses ? PINK : '#e4e4e4'}"/>`).join('')}</svg></div>`;

const figure = (label, value, sub) => `<div><p style="font-weight:600">${label}</p><p class="big" style="margin-top:6px">${value}</p><p style="font-size:13px;margin-top:4px">${sub}</p></div>`;
const need = (title, value, sub, hot) => `<div class="row" style="flex:1;padding:14px 20px"><i style="width:10px;height:44px;border-radius:5px;background:${hot ? PINK : '#e4e4e4'}"></i><div><p class="mu">${title}</p><p class="fact">${value}</p><p class="mu">${sub}</p></div></div>`;

const street = shell({
  ...top,
  body: `<section class="card" style="padding:0;overflow:hidden">
<div class="banner" style="border-radius:0;padding:22px 28px 0"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px">${figure('Companies', 3, '0 suspended')}${figure('On free trial', 3, 'First ends 25 Jan')}${figure('Paying', 0, 'Starter 0, Business 0')}${figure('Problems waiting', 1, 'Sent today')}</div>
<div class="row sb" style="align-items:flex-end;margin-top:18px">${tree}${building(companies[0])}${truck(120, { a: '#fff', b: INK, wheel: INK })}${building(companies[1])}${tree}${building(companies[2])}${tree}</div></div>${road(28)}
<div style="display:flex">${need('To answer', '1 report', 'Invoice does not print', true)}${need('Trials ending first', '29 days left', '3 companies on 25 Jan')}${need('Services', 'All working', 'API, database, email')}</div></section>
<div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;flex:1;min-height:0">
${card('Companies', `<table><tr><th>Company</th><th>Warehouses</th><th>People</th><th>Plan</th></tr>${companies.map((c) => `<tr><td><div class="row">${avatar(c.short)}<div><b>${c.name}</b><p class="mu">${c.owner}</p></div></div></td><td>${c.houses} of 5</td><td>${c.people} of 30</td><td>${pill('Free trial', 'pink')}</td></tr>`).join('')}</table>`, { right: btn('View all', 'sm') })}
${card('Waiting for you', `<p><b>${reports[0].title}</b></p><p class="mu">${reports[0].by}, ${reports[0].company}</p><p style="margin:10px 0 0">${reports[0].text}</p><div class="row" style="justify-content:flex-end;margin-top:16px">${btn('Answer', 'p')}</div>`)}
</div>`,
});

const planRow = (p) => `<div class="row sb line" style="padding:12px 0"><div><b>${p.name}</b><p class="mu">BDT ${p.price} a month</p></div><div style="text-align:right"><p class="fact">${p.used}</p><p class="mu">companies</p></div></div>`;
const first = shell({
  ...top,
  body: `<div style="display:grid;grid-template-columns:1.55fr 1fr;gap:16px">
<section class="banner"><div class="row sb" style="padding:24px 28px 16px;gap:24px"><div class="col" style="gap:10px"><p style="font-weight:600">Waiting for you</p><p><span class="big">1</span> <b style="font-size:18px">problem report</b></p><p style="max-width:230px">${reports[0].title}, from ${reports[0].by} at ${reports[0].company}</p><div style="margin-top:8px">${btn('Answer it', 'w')}</div></div>${screen('/invoices', 330, 190)}</div>${road(24)}</section>
${card('Trials', `${companies.map((c) => `<div style="padding:9px 0" class="line"><div class="row sb"><b>${c.name}</b><span class="mu">29 days left</span></div><div style="height:8px;border-radius:4px;background:#f0f0f0;margin-top:7px"><i style="display:block;width:4%;height:8px;border-radius:4px;background:${PINK}"></i></div></div>`).join('')}`, { line: 'All end on 25 January' })}</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${companies.map((c) => card('', `<div class="row sb"><div><h3>${c.name}</h3><p class="mu">${c.owner}</p></div>${pill('Active', 'ok')}</div><div style="display:flex;justify-content:center;margin:14px 0 10px">${depot(c.houses)}</div><div class="row sb"><span class="mu">${c.houses} of 5 warehouses</span><span class="mu">${c.people} of 30 people</span></div><div style="margin-top:10px">${people(c.people, 30, 11)}</div>`)).join('')}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0">${card('Plans', plans.map(planRow).join(''), { right: btn('Change plans', 'sm') })}
${card('Services', services.map((s) => `<div class="row sb line" style="padding:12px 0"><b>${s}</b>${pill('Working', 'ok')}</div>`).join(''))}</div>`,
});

export default {
  section: 'platform-dashboard', title: 'Screen 1: platform owner dashboard', fonts, base, cols: 2,
  note: 'Same frame as the company dashboard. Figures are from the demo database today.',
  variants: [{ name: 'The company street', html: street }, { name: 'What waits for you first', html: first }],
};
