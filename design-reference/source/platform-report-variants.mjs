import { avatar, base, btn, card, depot, fonts, INK, PINK, pill, reports, road, screen, shell, SOFT } from './platform-kit.mjs';

const r = reports[0];
const top = { active: 'Problem reports', title: r.title, line: `${r.company}, reported by ${r.by}`, actions: btn('All reports') };
const facts = [['Reported by', r.by], ['Company', r.company], ['Page', r.page], ['Sent', '27 December 2026'], ['Plan', 'Free trial']].map(([k, v]) => `<div class="row sb line" style="padding:11px 0"><span class="mu">${k}</span><b>${v}</b></div>`).join('');
const box = `<div style="height:92px;border:1px solid #ddd;border-radius:14px;padding:14px 16px;color:#929292">e.g. Press Print again after choosing your printer</div>
<div class="row" style="justify-content:flex-end;margin-top:14px">${btn('Start working')}${btn('Mark as solved')}${btn('Send answer', 'p')}</div>`;
const bubble = `<div class="row" style="align-items:flex-start;gap:12px">${avatar('NR')}<div style="background:#f7f7f7;border-radius:4px 16px 16px 16px;padding:12px 16px;max-width:420px"><p class="mu">${r.by}, 27 December, 12:15 pm</p><p>${r.text}</p></div></div>`;

// A: the screen on pink across the top, the talk and the facts below.
const stage = shell({
  ...top,
  body: `<section class="banner"><div class="row sb" style="padding:20px 32px 0;align-items:flex-end;gap:32px"><div style="padding-bottom:28px">${pill('Open')}<p style="margin-top:14px;font-size:22px;font-weight:600;max-width:330px">${r.text}</p><p style="margin-top:10px">Waiting since this morning</p></div><div style="margin-bottom:16px">${screen(r.page, 520, 240)}</div></div>${road(24)}</section>
<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:16px;flex:1;min-height:0">${card('Your answer', `${bubble}<div style="margin-top:18px">${box}</div>`)}${card('About this report', facts)}</div>`,
});

// B: a talk on the left, the screen and facts on the right.
const chat = shell({
  ...top,
  body: `<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:16px;flex:1;min-height:0">
<section class="card col">${`<header class="ch"><h2>The talk so far</h2>${pill('Open', 'pink')}</header>`}${bubble}<div style="margin-top:auto">${box}</div></section>
<div class="col" style="gap:16px"><section class="card" style="padding:0;overflow:hidden"><div style="background:${PINK};padding:18px 18px 0;display:flex;justify-content:center">${screen(r.page, 390, 220)}</div>${road(18)}<p class="mu" style="padding:12px 20px">A drawing of the page, not their screen.</p></section>${card('About this report', facts)}</div></div>`,
});

export default {
  section: 'platform-report', title: 'Screen 7: one problem report', fonts, base, cols: 2,
  variants: [{ name: 'Their screen on top', html: stage }, { name: 'Talk on the left', html: chat }],
};
