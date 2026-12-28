import { avatar, base, btn, card, companies, depot, fonts, INK, PINK, pill, road, shell, SOFT, truck } from './platform-kit.mjs';

const top = { active: 'Subscriptions', title: 'Subscriptions and trials', line: 'Who is on the free trial, who pays, and when each trial ends.' };

// A: the trial as a road. The truck stands on today, day 1 of 30.
const lane = (c) => `<div class="row line" style="gap:20px;padding:18px 0"><div class="row" style="width:250px">${avatar(c.short, 40)}<div><b>${c.name}</b><p class="mu">${c.owner}</p></div></div>
<div style="flex:1;position:relative;height:66px"><div style="position:absolute;left:0;right:0;bottom:0">${road(20)}</div><div style="position:absolute;left:1%;bottom:8px">${truck(78, { a: PINK, b: INK, wheel: INK })}</div></div>
<div style="width:120px;text-align:right"><p class="fact">29 days</p><p class="mu">ends 25 Jan</p></div></div>`;
const roadView = shell({
  ...top,
  body: `<section class="banner" style="padding:22px 28px"><div style="display:grid;grid-template-columns:repeat(3,1fr)">${[['On free trial', 3, 'All end on 25 January'], ['Paying', 0, 'Starter 0, Business 0'], ['Cancelled or suspended', 0, 'None']].map(([k, v, s]) => `<div><p style="font-weight:600">${k}</p><p class="big" style="margin-top:6px">${v}</p><p style="font-size:13px;margin-top:4px">${s}</p></div>`).join('')}</div></section>
${card('Trials running', `<div class="row mu" style="gap:20px"><span style="width:250px"></span><div class="row sb" style="flex:1"><span>26 December, started</span><span>25 January, ends</span></div><span style="width:120px"></span></div>${companies.map(lane).join('')}`)}`,
});

// B: a calendar of the end day, with the list of who it is for.
const days = Array.from({ length: 35 }, (_, i) => i - 3); // January 2027 starts on a Friday
const month = `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<b class="mu">${d}</b>`).join('')}${days.map((d) => d < 1 || d > 31 ? '<span></span>' : `<span style="height:62px;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:${d === 25 ? PINK : '#f7f7f7'};color:${d === 25 ? '#fff' : INK}"><b>${d}</b>${d === 25 ? '<span style="font-size:12px">3 trials end</span>' : ''}</span>`).join('')}</div>`;
const calendar = shell({
  ...top,
  body: `<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:16px;align-items:start">${card('January 2027', month, { right: `<div class="row">${btn('Earlier', 'sm')}${btn('Later', 'sm')}</div>` })}
<div class="col" style="gap:12px">${card('Ending on 25 January', companies.map((c) => `<div class="row line" style="padding:14px 0">${depot(c.houses, 5, 74)}<div style="flex:1"><b>${c.name}</b><p class="mu">${c.owner}</p></div>${pill('Free trial', 'pink')}</div>`).join(''), { line: '29 days from today' })}
${card('Paying companies', `<p><span class="big">0</span> <span class="mu">Starter 0, Business 0</span></p><div class="row" style="justify-content:flex-end;margin-top:12px">${btn('See plans')}</div>`)}</div></div>`,
});

export default {
  section: 'platform-subscriptions', title: 'Screen 5: subscriptions and trials', fonts, base, cols: 2,
  variants: [{ name: 'The road to the end of the trial', html: roadView }, { name: 'Calendar with the end day', html: calendar }],
};
