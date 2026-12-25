import { spec, app, table, chips, tabs, btn, i, inp, pager, cb, bar, num, kv, seg, tl } from '../kit.mjs';
import { pos } from '../data.mjs';

const P = (p) => `<b class="b6">${p.no}</b>`;
const wh = (w) => (w === 'DHK' ? 'Dhaka' : 'Chattogram');
const got = (p) => (p.rec ? `<span class="c g4" style="width:120px"><span class="f12 mut">${num(p.rec)} of ${num(p.ord)}</span>${bar([[Math.round((p.rec / p.ord) * 100), '#222']], 5)}</span>` : `<span class="sof">${num(p.ord)} pieces</span>`);
const due = (p) => (p.late ? `<span class="c"><span class="b6">${p.due}</span><span class="f12 err b6">${p.late}</span></span>` : p.due);
const frame = (body, extra = {}) => app({ role: 'manager', active: 'po', badges: { po: 2 }, title: 'Purchase orders', actions: btn('Export', '', 'download') + btn('New purchase order', 'p', 'plus'), body, ...extra });
const search = (w = 300) => inp('Search order or supplier', { icon: 'search', ph: 1, cls: 'sm', style: `width:${w}px;height:40px` });
const cols = ['Order', 'Supplier', 'Warehouse', 'Status', 'Received', 'Expected', ['Amount', 120, 'n']];
const row = (p) => [P(p), p.sup, wh(p.wh), p.st, got(p), due(p), `<b class="b6">${p.money}</b>`];

const v1 = frame(`<div class="r jb">${chips(['All 71', 'Waiting for approval 2', 'Accepted 2', 'Partly received 1', 'Received 1', 'Closed 60'])}</div>
<div class="card c" style="overflow:hidden"><div class="r jb" style="padding:14px 20px">${search()}<span class="r g8">${btn('Supplier', 'sm', 'factory')}${btn('Expected date', 'sm', 'cal')}${btn('Newest first', 'sm', 'sort')}</span></div>${table(cols, pos.slice(0, 9).map(row), 'pt')}${pager('Showing 1 to 9 of 71', '1 of 8')}</div>`);

const v2 = frame(`${tabs([['All', 71], ['Waiting', 2], ['Coming', 3], ['Partly in', 1], ['Closed', 60]], 0)}<div class="r jb">${search(360)}<span class="r g8">${btn('Filters', 'sm', 'filter')}${btn('Columns', 'sm', 'columns')}</span></div>
<div class="c" style="background:#fff;margin:0 -32px -28px;border-top:1px solid #ddd;flex:1">${table(cols, pos.slice(0, 11).map(row), 'd')}<span class="grow"></span>${pager('Showing 1 to 11 of 71', '1 of 7')}</div>`);

const groups = [['Needs a decision', 'amb', pos.filter((p) => p.status === 'WAITING_FOR_APPROVAL')], ['On the way', 'blu', pos.filter((p) => ['APPROVED', 'ACCEPTED', 'PARTLY_RECEIVED'].includes(p.status))], ['Finished', '', pos.filter((p) => ['RECEIVED', 'CLOSED'].includes(p.status))]];
const v3 = frame(`<div class="r jb">${search(360)}<span class="r g10">${seg(['By status', 'By supplier', 'By date'])}</span></div>${groups.map(([t, tone, l]) => `<section class="c g8"><div class="r g10"><b class="b7 f15">${t}</b><span class="tag">${l.length}</span><span class="grow"></span><span class="f13 mut">BDT ${num(l.reduce((a, p) => a + p.amt, 0))}</span></div><div class="card" style="overflow:hidden">${l.map((p, k) => `<div class="r g16 ${k ? 'bt' : ''}" style="height:54px;padding:0 20px"><span style="width:86px">${P(p)}</span><span style="width:230px">${p.sup}</span><span class="mut" style="width:120px">${wh(p.wh)}</span><span style="width:180px">${p.st}</span><span class="grow">${due(p)}</span><b class="b6">${p.money}</b>${i('right', 16, 'color:#929292')}</div>`).join('')}</div></section>`).join('')}`);

const v4 = frame(`<div class="r jb">${chips(['All', 'Waiting', 'Coming', 'Received', 'Closed'])}${search(280)}</div><div class="r as g20 grow" style="min-height:0"><div class="card c" style="width:420px;overflow:hidden">${pos.slice(0, 9).map((p, k) => `<div class="c g4 ${k ? 'bt' : ''}" style="padding:12px 18px;height:72px;${k === 0 ? 'background:#fff6f8;box-shadow:inset 3px 0 #FF385C' : ''}"><span class="r jb"><b class="b6">${p.no}</b><b class="b6">${p.money}</b></span><span class="r jb"><span class="mut f13">${p.sup}</span>${p.st}</span></div>`).join('')}</div>
<div class="card c grow" style="padding:24px;gap:20px"><div class="r jb"><div class="c g4"><span class="r g10"><b class="f22 b7">PO-1071</b>${pos[0].st}</span><span class="mut">Fresh Foods to Dhaka, made by Sadia</span></div>${btn('Open order', 'k')}</div><div class="c3 g12">${[['Amount', 'BDT 5,000'], ['Pieces', '100'], ['Usual delivery', '5 days']].map(([a, b]) => `<div class="soft c g2" style="padding:13px 15px"><span class="f13 mut">${a}</span><b class="f18 b7">${b}</b></div>`).join('')}</div><div class="line" style="padding:14px 16px">${kv('Mango juice, 100 × BDT 50', 'BDT 5,000')}</div><b class="b7 f15">What happened</b>${tl([['Sadia made the order', '19 Dec, 9:10 AM'], ['Sent to Shakil for approval', 'Above the BDT 3,000 limit', 'now'], ['Fresh Foods answers', 'Yes, with a date, or no with a reason', 'next'], ['Goods arrive at Dhaka', '', 'next']])}</div></div>`);

const sel = (k) => k === 0 || k === 2;
const v5 = frame(`<div class="card c" style="overflow:hidden;border-radius:14px"><div class="r jb" style="padding:12px 20px;background:#222;color:#fff"><span class="r g14"><span class="cb on" style="background:#fff;color:#222;border-color:#fff">${i('minus', 13)}</span><b class="b6">2 orders selected</b><span style="color:#bdbdbd">BDT 43,644</span></span><span class="r g8">${btn('Approve both', 'sm p', 'check')}<span class="btn sm" style="background:transparent;color:#fff;border-color:#6a6a6a">Print</span><span class="btn sm q" style="color:#fff">Clear</span></span></div>${table([['', 40], ...cols], pos.slice(0, 10).map((p, k) => ({ cls: sel(k) ? 'on' : '', cells: [cb(sel(k)), ...row(p)] })))}${pager('Showing 1 to 10 of 71', '1 of 8')}</div>`, { role: 'owner' });

const card = (p) => `<div class="card c g12" style="padding:16px 18px"><span class="r jb"><b class="b7 f16">${p.no}</b>${p.st}</span><span class="c"><span class="b6">${p.sup}</span><span class="f13 mut">${wh(p.wh)}, by ${p.by}</span></span>${bar([[Math.round((p.rec / p.ord) * 100), '#222']], 6)}<span class="r jb f13"><span class="mut">${num(p.rec)} of ${num(p.ord)} received</span><span class="${p.late ? 'err b6' : 'mut'}">${p.late || (p.due === '—' ? 'No date yet' : 'Due ' + p.due)}</span></span><span class="r jb bt" style="padding-top:12px"><b class="b7 f18">${p.money}</b><span class="r g4 f13 b6">Open ${i('right', 15)}</span></span></div>`;
const v6 = frame(`<div class="r jb">${chips(['All 71', 'Waiting 2', 'Coming 3', 'Partly in 1', 'Closed 60'])}<span class="r g8">${search(260)}${seg([i('grid', 16), i('list', 16)])}</span></div><div class="c3 g16">${pos.slice(0, 9).map(card).join('')}</div>`);

export default spec('01-data-table', 'Data table · Purchase orders at City Traders', 'The same eleven orders in six list patterns.', [
  ['Card table with chips', 'Status chips above, search and filters inside the card, 56 px rows with a small progress bar for goods received.', v1],
  ['Full-width dense table', 'Tabs instead of chips and no card: the table touches both edges with 46 px rows, so eleven orders fit without scrolling.', v2],
  ['Grouped by what happens next', 'Orders sit under Needs a decision, On the way and Finished, each with its own total. No status filter is needed.', v3],
  ['List with a preview', 'A narrow list on the left and the chosen order open on the right. Moving down the list never leaves the page.', v4],
  ['Select and act together', 'Tick boxes and a dark action bar that appears on selection, for people who approve or print several orders at once.', v5],
  ['Order cards', 'Each order is a card with supplier, progress and date. Fewer on screen, easier to read from a distance or on a tablet.', v6],
]);
export const doc = {
  id: 'SHELL-1', name: 'Data table', route: 'every list page',
  purpose: 'Choose how lists look across the product. Orders, invoices, stock, shops and people all use the same pattern.',
  on: ['Search, status filter, sort and page controls', 'A status pill, a two-line date with a late warning, a progress bar and a right-aligned amount', 'Row actions, open on click, and selection'],
  uses: 'Phase 2 mixes these on purpose, because different lists have different jobs. The table styles come from variation 1; the grouped, preview and card patterns appear where they fit the task.',
  open: [['Lists in the contract are paged with `page` and `limit`. Endless scrolling would need the same endpoint used differently.', 'page controls.']],
};
