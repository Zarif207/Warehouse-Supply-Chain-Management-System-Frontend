import { avatar, base, btn, card, fonts, INK, PINK, pill, reports, road, screen, shell, SOFT, stateTone } from './platform-kit.mjs';

const top = { active: 'Problem reports', title: 'Problem reports', line: 'Reports from every company. You see what is in the report, never their stock or orders.' };
const tabs = card('', `<div class="row" style="gap:8px">${['All 3', 'Open 1', 'In progress 1', 'Answered 1', 'Solved 0'].map((t, i) => `<span class="btn sm" style="${i ? '' : `background:${SOFT};border-color:${SOFT};color:#c01240;font-weight:600`}">${t}</span>`).join('')}</div>`, { style: 'padding:14px 20px' });
const answer = `<p style="margin:14px 0 8px"><b>Your answer</b></p><div style="height:96px;border:1px solid #ddd;border-radius:14px;padding:14px 16px;color:#929292">e.g. Press Print again after choosing your printer</div>
<div class="row" style="justify-content:flex-end;margin-top:14px">${btn('Start working')}${btn('Send answer', 'p')}</div>`;
const [first, ...rest] = reports;

// A: the oldest open one stands large with its screen, the others follow.
const big = shell({
  ...top,
  body: `${tabs}<section class="card" style="padding:0;overflow:hidden;display:grid;grid-template-columns:480px 1fr">
<div class="banner" style="border-radius:0;display:flex;flex-direction:column;justify-content:space-between"><div style="padding:24px 28px"><p style="font-weight:600">Waiting for you</p><p style="margin-top:6px"><span class="big">1</span> <b style="font-size:18px">report, sent today</b></p><div style="margin-top:20px">${screen(first.page, 424, 240)}</div></div>${road(24)}</div>
<div style="padding:24px 28px"><div class="row sb"><h2 style="font-size:22px">${first.title}</h2>${pill(first.state, 'pink')}</div><p class="mu">${first.by}, ${first.company}, ${first.day}</p>
<p style="background:#f7f7f7;border-radius:12px;padding:14px 16px;margin-top:14px">${first.text}</p>${answer}</div></section>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">${rest.map((r) => card('', `<div class="row sb"><h3>${r.title}</h3>${pill(r.state, stateTone[r.state])}</div><p class="mu">${r.by}, ${r.company}, ${r.day}</p><p style="margin-top:10px">${r.text}</p><div class="row" style="justify-content:flex-end;margin-top:12px">${btn('Open report', 'sm')}</div>`)).join('')}</div>`,
});

// B: three columns, one for each state.
const column = (state, label, list) => `<section class="card" style="background:#fff;display:flex;flex-direction:column;gap:14px"><div class="row sb"><h2>${label}</h2><span class="mu">${list.length}</span></div>
${list.map((r) => `<div style="border-radius:12px;box-shadow:0 1px 8px rgba(0,0,0,.08);overflow:hidden"><div style="background:${state === 'Open' ? PINK : SOFT};padding:14px 14px 0;display:flex;justify-content:center">${screen(r.page, 300, 150)}</div>${road(14)}<div style="padding:14px 16px 16px"><h3>${r.title}</h3><p class="mu">${r.by}, ${r.company}, ${r.day}</p><p style="margin-top:8px">${r.text}</p><div class="row" style="justify-content:flex-end;margin-top:12px">${btn(state === 'Open' ? 'Answer' : 'Open report', state === 'Open' ? 'p sm' : 'sm')}</div></div></div>`).join('')}</section>`;
const board = shell({
  ...top,
  body: `${tabs}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;flex:1;min-height:0">${column('Open', 'Waiting for you', [reports[0]])}${column('In progress', 'In progress', [reports[1]])}${column('Answered', 'Answered', [reports[2]])}</div>`,
});

export default {
  section: 'platform-reports', title: 'Screen 6: problem reports', fonts, base, cols: 2,
  variants: [{ name: 'The waiting one first', html: big }, { name: 'One column for each state', html: board }],
};
