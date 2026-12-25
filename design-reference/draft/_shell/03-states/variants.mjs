import { spec, app, btn, i, table, art, ico, ban, inp, chips } from '../kit.mjs';
import { pos } from '../data.mjs';

// Every variation answers the same four moments: nothing yet, loading, failed, not allowed. Each is drawn at half width.
const sk = (w, h = 12, r = 6) => `<span style="display:block;width:${typeof w === 'number' ? w + 'px' : w};height:${h}px;border-radius:${r}px;background:#ebebeb"></span>`;
const four = (a, b, c, d) => `<div class="gr g16 grow" style="grid-template:repeat(2,minmax(0,1fr))/repeat(2,minmax(0,1fr));min-height:0">${[['Nothing here yet', a], ['Loading', b], ['Could not load', c], ['Not allowed', d]].map(([l, h]) => `<div class="c g8" style="min-height:0"><span class="f13 b6 mut">${l}</span><div class="card c grow rel" style="overflow:hidden;min-height:0">${h}</div></div>`).join('')}</div>`;
const frame = (body, over) => app({ role: 'manager', active: 'po', title: 'Purchase orders', actions: btn('New purchase order', 'p', 'plus'), body, over });
const mid = (html, st = '') => `<div class="c ac jc tc g14 grow" style="padding:24px;${st}">${html}</div>`;
const words = (t, s, w = 330) => `<div class="c g4 ac"><b class="f18 b7">${t}</b><span class="mut f14" style="max-width:${w}px">${s}</span></div>`;
const EMPTY = ['No purchase orders yet', 'Order from a supplier and follow it here until the goods are on the shelf.'];
const FAIL = ['We could not load your orders', 'Your data is safe. Check your connection and try again.'];
const DENY = ['Ask your owner for access', 'Your account can count and move stock. Purchase orders are for managers.'];
const skRows = (n) => `<div class="c">${Array.from({ length: n }, (_, k) => `<div class="r g20 ${k ? 'bt' : ''}" style="height:52px;padding:0 20px">${sk(64)}${sk(150 - (k % 3) * 24)}<span class="grow"></span>${sk(96, 22, 99)}${sk(70)}</div>`).join('')}</div>`;

const v1 = frame(four(mid(art('approvals', 'height:128px') + words(...EMPTY) + btn('New purchase order', 'p', 'plus')), skRows(6), mid(ico('refresh', '#f2f2f2', '#222', 56) + words(...FAIL) + btn('Try again', 'k')), mid(ico('lock', '#f2f2f2', '#222', 56) + words(...DENY) + btn('Go to my tasks'))));

const mini = (inner) => `<div style="padding:0">${inner}</div>`;
const v2 = frame(four(`<div class="r grow" style="padding:0 28px;gap:24px"><div class="c g14 grow"><div class="c g6"><b class="f20 b7">${EMPTY[0]}</b><span class="mut">${EMPTY[1]}</span></div>${[['Add a supplier', 1], ['Add your products', 1], ['Send the first order', 0]].map(([t, d]) => `<span class="r g10 ${d ? 'mut' : 'b6'}"><span class="av" style="width:22px;height:22px;${d ? 'background:#222;color:#fff' : 'border:1.5px solid #222'}">${d ? i('check', 13) : ''}</span>${t}</span>`).join('')}<span>${btn('New purchase order', 'p sm')}</span></div>${art('stock-check', 'height:190px')}</div>`,
  mini(`<div class="r jb bb" style="height:52px;padding:0 20px"><span class="mut">Getting 71 orders</span><span class="bar" style="width:180px"><i style="width:62%;background:#222"></i></span></div>${skRows(5)}`),
  `<div style="padding:16px">${ban('err', 'warn', '<b class="b6">These orders may be out of date.</b> Last loaded at 9:42 AM.', btn('Try again', 'xs'))}</div><div style="opacity:.45">${table(['Order', 'Supplier', 'Status'], pos.slice(0, 4).map((p) => [`<b class="b6">${p.no}</b>`, p.sup, p.st]), 'd')}</div>`,
  `<div class="r grow" style="padding:0 28px;gap:24px"><div class="c g12 grow"><b class="f20 b7">${DENY[0]}</b><span class="mut">${DENY[1]}</span><div class="soft r g10" style="padding:12px 14px"><span class="av" style="width:34px;height:34px;background:#EFE6F6;color:#460479">S</span><span class="c"><b class="b6">Shakil</b><span class="f13 mut">Owner of City Traders</span></span></div><span class="r g8">${btn('Copy a message to send', 'sm', 'copy')}</span></div></div>`));

const dark = (html) => `<div class="c ac jc tc g14 grow bgk" style="padding:24px;background:#222 radial-gradient(#3a3a3a 1px,transparent 1.3px) 0 0/16px 16px">${html}</div>`;
const dw = (t, s) => `<div class="c g4 ac"><b class="f20 b7">${t}</b><span class="f14" style="max-width:340px;color:#c9c9c9">${s}</span></div>`;
const ship = (at) => `<div class="r" style="width:300px">${['factory', 'truck', 'wh', 'shop'].map((n, k) => `<span class="ico" style="width:44px;height:44px;border-radius:12px;${k === at ? 'background:#FF385C;color:#fff' : 'background:rgb(255 255 255/12%);color:#fff'}">${i(n, 21)}</span>${k < 3 ? `<span class="grow" style="border-top:2px dashed ${k < at ? '#fff' : '#6a6a6a'}"></span>` : ''}`).join('')}</div>`;
const v3 = frame(four(dark(ship(0) + dw(...EMPTY) + btn('New purchase order', 'p', 'plus')), dark(ship(1) + dw('Bringing in your orders', 'This takes a moment on a slow connection.')), dark(ship(1).replace('#FF385C', '#fff;outline:2px solid #FF385C').replace('color:#fff">' + i('truck', 21), 'color:#222">' + i('truck', 21)) + dw(...FAIL) + `<span class="btn">Try again</span>`), dark(`<span class="ico" style="width:56px;height:56px;border-radius:16px;background:rgb(255 255 255/12%);color:#fff">${i('lock', 26)}</span>` + dw(...DENY) + `<span class="btn">Go to my tasks</span>`)));

const ghost = (inner) => `<div style="opacity:.5;filter:saturate(.3)">${table(['Order', 'Supplier', 'Status', ['Amount', 110, 'n']], pos.slice(0, 6).map((p) => [`<b class="b6">${p.no}</b>`, p.sup, p.st, p.money]), 'd')}</div><div class="abs r jc" style="inset:0;background:linear-gradient(rgb(255 255 255/35%),#fff 72%)" data-over>${inner}</div>`;
const pop = (ic, w, b, t = '#222') => `<div class="card float c g12" style="padding:20px 22px;width:340px;border-color:#ebebeb" data-over><span class="r g12">${ico(ic, t, '#fff', 40)}<b class="f16 b7 grow">${w[0]}</b></span><span class="mut f14">${w[1]}</span>${b}</div>`;
const v4 = frame(four(ghost(pop('buy', ['This is how it will look', 'Your first order appears here with its status, date and amount.'], btn('New purchase order', 'p full', 'plus'), '#FF385C')), ghost(pop('refresh', ['Loading 71 orders', 'The list stays in place while new rows arrive.'], `<span class="bar"><i style="width:48%;background:#222"></i></span>`)), ghost(pop('warn', FAIL, btn('Try again', 'k full'), '#c50000')), ghost(pop('lock', DENY, btn('Go to my tasks', 'full')))));

const tone = { a: '#fff0f3', b: '#f7f7f7', c: '#fdeceb', d: '#f3ecf8' };
const side = (bg, col, ic, w, b) => `<div class="r as grow"><div class="r jc no" style="width:38%;background:${bg};color:${col}">${i(ic, 84)}</div><div class="c jc g14 grow" style="padding:28px"><b class="f22 b7">${w[0]}</b><span class="mut f15">${w[1]}</span><span>${b}</span></div></div>`;
const v5 = frame(four(side(tone.a, '#FF385C', 'buy', EMPTY, btn('New purchase order', 'p', 'plus')), side(tone.b, '#929292', 'truck', ['Loading your orders', 'Seventy-one orders are on their way.'], `<span class="bar" style="width:260px"><i style="width:55%;background:#222"></i></span>`), side(tone.c, '#c50000', 'warn', FAIL, btn('Try again', 'k')), side(tone.d, '#460479', 'lock', DENY, btn('Go to my tasks'))));

const lineS = (ic, t, s, b, col = '#222') => `<div class="r g14 grow" style="padding:0 24px"><span style="color:${col}">${i(ic, 26)}</span><span class="c grow g2"><b class="b6 f16">${t}</b><span class="mut f14">${s}</span></span>${b}</div>`;
const headr = `<div class="r jb bb no" style="height:56px;padding:0 20px">${inp('Search order or supplier', { icon: 'search', ph: 1, cls: 'sm', style: 'width:230px' })}<span class="r g6">${chips(['All', 'Waiting', 'Coming'], 0, 'sm')}</span></div><div class="r jb f12 mut bb no" style="height:36px;padding:0 20px"><span>Order</span><span>Supplier</span><span>Status</span><span>Amount</span></div>`;
const v6 = frame(four(headr + lineS('buy', ...EMPTY, btn('New order', 'sm p')), headr + `<div class="c jc grow g16" style="padding:0 20px">${[0, 1, 2, 3].map((k) => `<span class="r jb">${sk(60)}${sk(130 - k * 14)}${sk(92, 22, 99)}${sk(64)}</span>`).join('')}</div>`, headr + lineS('refresh', FAIL[0], 'Tell us this code if it keeps happening: 7F3A-91', btn('Try again', 'sm k'), '#c50000'), headr + lineS('lock', ...DENY, btn('My tasks', 'sm'))));

export default spec('03-states', 'Empty, loading, error, not allowed', 'The same four moments of the purchase order list in six voices.', [
  ['Centred and friendly', 'One drawing or icon, one sentence and one button in the middle. Loading keeps the shape of real rows.', v1],
  ['Helpful next to the list', 'Empty shows what is already done, error keeps the last known rows with a warning, and not allowed names the person who can help.', v2],
  ['Dark scene from the home page', 'The dotted dark surface with the supply line. The pink stop shows where things stand.', v3],
  ['The page behind glass', 'The real table stays faintly visible under a small card, so people learn the page before they have data.', v4],
  ['Colour panel and message', 'A large symbol on a soft colour block with the message beside it. Pink, grey, red and purple tell the four apart at a glance.', v5],
  ['One quiet row', 'Search, filters and column names stay in place, and the state is a single row inside the table. Nothing jumps when data arrives.', v6],
]);
export const doc = {
  id: 'SHELL-3', name: 'Empty, loading, error and not allowed', route: 'every page (`loading.tsx`, `error.tsx`, empty lists)',
  purpose: 'Choose one voice for the four moments when a page has nothing to show.',
  on: ['Empty: what the page is for and the first action', 'Loading: the shape of the page, or progress', 'Error: that data is safe, one retry, and the error code from the API when there is one', 'Not allowed: who can help and where to go instead'],
  uses: 'Phase 2 sheets show the filled state. Each screen.md describes its own four states in words, to be drawn in the voice chosen here.',
  open: [['Can a person ask for access in the app? There is no endpoint for that.', 'a message to copy, or a way back to their tasks. No request button.']],
};
