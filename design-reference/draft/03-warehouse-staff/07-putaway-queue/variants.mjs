import { btn, i, num, phone, spec, table, thumb } from '../../_shell/kit.mjs';
import { plan, sign, staff, waiting } from '../../_shell/staff.mjs';

const W = waiting;
const frame = (o) => staff({ active: 'putaway', title: 'Put on shelf', ...o });
const P = (body, o = {}) => phone({ title: 'Put on shelf', sub: '1,013 pieces wait', body, tab: 1, ...o });

const v1 = frame({ sub: '1,013 pieces wait in the receiving area. Shops cannot buy them yet.', body: `<div class="card" style="overflow:hidden">${table(['Product', ['Batch', 150], ['Pieces', 90, 'n'], ['Goes to', 130], ['Waits since', 180], ['', 110, 'n']], W.map((w, k) => [`<span class="r g14" style="justify-content:flex-start">${thumb(44, w.s)}<b class="b6">${w.n}</b></span>`, `<span class="c"><span>${w.b}</span><span class="mut f12">${w.e}</span></span>`, `<b class="b7 f16">${w.q}</b>`, sign(w.to, 0.72), `<span class="c"><span>${w.t}</span><span class="mut f12">${w.g}</span></span>`, btn('Put away', k ? 'sm' : 'sm p')]))}</div><div class="r g14 soft" style="padding:16px 20px;justify-content:flex-start"><span class="mut">${i('info', 20)}</span><span>The shelf is a suggestion. You can choose another one with more room when you put it away.</span></div>` });

const sc = (w, k, m) => `<div class="card c hid ${m ? '' : 'g0'}" style="border-radius:20px"><div class="c ac jc" style="background:${k ? '#222' : '#FF385C'};color:#fff;height:${m ? 84 : 120}px"><b class="b7" style="font-size:${m ? 34 : 38}px;line-height:1;letter-spacing:.01em">${w.to}</b></div><div class="c g14 grow" style="padding:${m ? 14 : 20}px"><div class="r g12" style="justify-content:flex-start">${thumb(m ? 44 : 52, w.s)}<span class="c"><b class="b7 ${m ? '' : 'f16'}">${w.n}</b><span class="mut f13">${w.b}</span></span></div><div class="r jb ae" style="margin-top:auto"><span><b class="b7 f28">${w.q}</b> <span class="mut">pieces</span></span>${btn('Put away', k ? 'sm' : 'sm p')}</div></div></div>`;
const v2 = frame({ body: `<div class="c3 g18" style="grid-auto-rows:1fr">${W.map((w, k) => sc(w, k)).join('')}<div class="c ac jc g10 mut tc" style="border:2px dashed #ccc;border-radius:20px;padding:20px">${i('scan', 34)}<b class="b6 ink f16">Scan a product</b><span class="f13">StockFlow shows the shelf for it</span>${btn('Scan', 'sm')}</div></div>` });

const route = [[W[0], W[1]], [W[2]], [W[3]], [W[4]]];
const rs = [['A-01', 1, 'on'], ['B-02', 2, ''], ['C-02', 3, ''], ['C-04', 4, '']];
const rl = (m) => route.map((g, k) => `<div class="r g14 as ${k ? 'bt' : ''}" style="padding:${m ? 12 : 14}px 0"><span class="r jc no b7" style="width:32px;height:32px;border-radius:99px;background:${k ? '#222' : '#FF385C'};color:#fff">${k + 1}</span><div class="c g8 grow">${g.map((w) => `<div class="r g10">${thumb(34, w.s)}<span class="c grow" style="min-width:0"><b class="b6 el nw">${w.n}</b><span class="mut f13">${w.to}</span></span><b class="b7">${w.q}</b></div>`).join('')}</div></div>`).join('');
const v3 = frame({ sub: 'One walk, four stops. Start at the gate.', actions: btn('Start the walk', 'p'), body: `<div class="card r jc" style="padding:18px"><div style="width:1000px">${plan(rs)}</div></div><div class="c4 g14">${route.map((g, k) => `<div class="card c g10" style="padding:16px 18px;${k ? '' : 'border:2px solid #222'}"><div class="r jb"><span class="r g10"><span class="r jc no b7" style="width:30px;height:30px;border-radius:99px;background:${k ? '#222' : '#FF385C'};color:#fff">${k + 1}</span><b class="b7">Rack ${g[0].to.slice(0, 4)}</b></span><span class="mut f13">${g.reduce((a, w) => a + w.q, 0)}</span></div>${g.map((w) => `<div class="r g10">${thumb(36, w.s)}<span class="c grow" style="min-width:0"><b class="b6 f13 el nw">${w.n}</b><span class="mut f12">${w.to}, ${w.q} pieces</span></span></div>`).join('')}</div>`).join('')}</div>` });

const zones = [['Zone A', [W[0], W[1]]], ['Zone B', [W[2]]], ['Zone C', [W[3], W[4]]]];
const zc = (w, k, m) => `<div class="card r g12" style="padding:14px 16px;${k ? '' : 'border:2px solid #222'}">${thumb(44, w.s)}<span class="c grow" style="min-width:0"><b class="b6 el nw">${w.n}</b><span class="mut f13">Shelf ${w.to}</span></span><span class="tr"><b class="b7 f20">${w.q}</b></span></div>`;
const v4 = frame({ body: `<div class="c3 g18 grow">${zones.map(([z, l], k) => `<div class="c g12" style="padding:18px;border-radius:22px;background:#ededed"><div class="r jb" style="padding:4px 4px 8px"><span class="c"><b class="b7 f22">${z}</b><span class="mut">${num(l.reduce((a, w) => a + w.q, 0))} pieces</span></span><span class="r jc b7 f20" style="width:46px;height:46px;border-radius:14px;background:#fff">${l.length}</span></div>${l.map((w, n) => zc(w, k + n)).join('')}<div style="margin-top:auto;padding-top:14px">${btn(`Take ${z} to the shelves`, k ? 'full' : 'p full')}</div></div>`).join('')}</div>` });

const m1 = P(`<div class="card" style="padding:0 16px">${W.map((w, k) => `<div class="r g12 ${k ? 'bt' : ''}" style="height:88px">${thumb(48, w.s)}<span class="c grow" style="min-width:0"><b class="b6 el nw">${w.n}</b><span class="mut f13">${w.b}, since ${w.t}</span></span><span class="c ae g4"><b class="b7 f18">${w.q}</b>${sign(w.to, 0.55)}</span></div>`).join('')}</div>`);
const m2 = P(`${W.slice(0, 3).map((w, k) => sc(w, k, 1)).join('')}`);
const m3 = P(`<div class="card" style="padding:10px">${plan(rs, { k: 1.4 })}</div><div class="card" style="padding:2px 16px">${rl(1)}</div>`, { tab: undefined, foot: btn('Start the walk', 'p xl full') });
const m4 = P(zones.map(([z, l], k) => `<div class="c g10"><div class="r jb"><b class="b7 f18">${z}</b><span class="mut">${num(l.reduce((a, w) => a + w.q, 0))} pieces</span></div>${l.map((w, n) => zc(w, k + n, 1)).join('')}</div>`).join(''));

export default spec('ws-07-putaway-queue', 'WS-07 Goods waiting for a shelf', '5 products, 1,013 pieces in the receiving area at 11:20.', [
  ['Table', 'Product, batch, pieces and the suggested shelf, with the delivery you just counted on top.', v1],
  ['Shelf signs', 'Each card starts with the shelf code, painted as large as on the rack.', v2],
  ['One walk', 'The warehouse from above with four numbered stops and the route from the gate.', v3],
  ['By zone', 'Fill a trolley for one zone and take it there.', v4],
]);
export const mobile = spec('ws-07-putaway-queue-mobile', 'WS-07 Goods waiting for a shelf · phone', 'The same four ideas on a phone.', [
  ['Table', 'Five rows with pieces and shelf.', m1], ['Shelf signs', 'Three signs on one screen.', m2], ['One walk', 'Map on top, stops below.', m3], ['By zone', 'Three zones below each other.', m4],
], { mobile: true });
export const doc = {
  purpose: 'See what still lies in the receiving area and where it should go.',
  feeds: { 'GET /putaways': 'Waiting lines: `product`, `batch`, `onHand` as the pieces, the `shelf` where they stand and `suggestedShelf`.' },
  on: ['Put away → WS-08', 'Start the walk opens WS-08 for the first stop', 'Scan → WS-09'],
  states: { empty: '“The receiving area is empty.”', loading: 'Grey rows.', error: 'Message and Try again.', denied: 'A supplier cannot open it.', roles: 'Same for staff and manager.' },
  open: [['“Waits since” and the receipt number (variation 1).', '⚠ not in the answer of `GET /putaways`. They can be found in `GET /stock-movements`: the RECEIVE line of the batch has `createdAt` and `referenceNumber`. Or leave them out.'], ['Order of the walk.', '⚠ no endpoint. It is drawn by zone and rack, from A to C.'], ['What is the suggested shelf based on?', 'the shelf that already holds the product, else an empty one.']],
};
