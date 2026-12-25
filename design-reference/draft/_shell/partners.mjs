// Suppliers and the supplier portal, from mock-data/records. Fresh Foods follows the worked example.
import { i, bdt, num, av, pill, thumb, app } from './kit.mjs';
import { products } from './data.mjs';
export const sups = [
  ['Fresh Foods', 'Rahim', '01800001001', 'Dhaka', 5, 30, 4500, 0, 3, 'ACTIVE', 1], ['Padma Dairy Supply', 'Salma', '01800001002', 'Sirajganj', 3, 15, 231523, 317805, 0, 'ACTIVE', 1], ['Golden Grain Mills', 'Mizan', '01800001003', 'Naogaon', 5, 30, 296073, 106568, 1, 'ACTIVE', 1],
  ['Delta Oil and Spice', 'Farida', '01800001004', 'Narayanganj', 6, 21, 225673, 258809, 0, 'NONE', 1], ['Sunrise Snacks', 'Shahin Alam', '01800001005', 'Gazipur', 4, 15, 24180, 0, 0, 'ACTIVE', 1], ['Meghna Home Care', 'Kabir', '01800001006', 'Dhaka', 8, 30, 176327, 122028, 0, 'NONE', 1],
  ['Lotus Personal Care', 'Nargis', '01800001007', 'Dhaka', 7, 30, 356376, 317060, 0, 'INVITED', 1], ['Bengal Tea and Stationery', 'Anis', '01800001008', 'Sylhet', 10, 0, 0, 84512, 1, 'NONE', 1], ['Old Town Packaging', 'Idris', '01800001099', 'Dhaka', 7, 0, 0, 0, 0, 'NONE', 0],
].map(([name, who, phone, city, days, terms, due, paid, open, portal, active]) => ({ name, who, phone, city, days, terms, due, paid, open, portal, active, goods: products.filter((p) => p.sup === name) }));
export const portalPill = (s) => (s.active ? { ACTIVE: pill('Uses the portal', 'ok'), INVITED: pill('Invited', 'blu'), NONE: pill('By phone', '') }[s.portal] : pill('Not used now', ''));
export const goodsRow = (list, s = 34, n = 5) => `<span class="r g6" style="justify-content:flex-start">${list.slice(0, n).map((p) => thumb(s, p.sku)).join('')}${list.length > n ? `<span class="mut f13">+${list.length - n}</span>` : ''}</span>`;
export const fresh = sups[0];
// What Rahim sees for City Traders on Saturday 19 December 2026: number, status, money, pieces, wanted, promised, sent
export const orders = [
  { no: 'PO-1067', st: 'NEW', amt: 13248, pcs: 540, want: '25 December', prom: '', sent: '17 December', wd: 'Friday', lines: [['Drinking water 500 ml', 'DW-500', 216, 11], ['Orange juice 250 ml', 'OJ-250', 144, 48], ['Lychee drink 200 ml', 'LD-200', 180, 22]] },
  { no: 'PO-1066', st: 'YES', amt: 16308, pcs: 606, want: '23 December', prom: 'Today', sent: '15 December', wd: 'Today', lines: [['Drinking water 500 ml', 'DW-500', 240, 11], ['Lychee drink 200 ml', 'LD-200', 150, 22], ['Orange juice 250 ml', 'OJ-250', 216, 48]] },
  { no: 'PO-1071', st: 'PART', amt: 5000, pcs: 100, want: '20 December', prom: '19 December', sent: '14 December', wd: 'Saturday', lines: [['Mango juice 250 ml', 'MJ-250', 100, 50]] },
  { no: 'PO-1061', st: 'NO', amt: 12588, pcs: 510, want: '15 December', prom: '', sent: '7 December', wd: 'Tuesday', lines: [['Lychee drink 200 ml', 'LD-200', 150, 22], ['Drinking water 500 ml', 'DW-500', 216, 11], ['Orange juice 250 ml', 'OJ-250', 144, 48]] },
];
export const oSt = (o) => ({ NEW: pill('Needs your answer', 'pri'), YES: pill('You said yes', 'blu'), PART: pill('90 of 100 taken', 'amb'), NO: pill('You said no', '') }[o.st]);
export const oThumbs = (o, s = 38) => `<span class="r g6 no" style="justify-content:flex-start">${o.lines.map((l) => thumb(s, l[1])).join('')}</span>`;
export const oLines = (o) => o.lines.map((l) => `${l[2]} ${l[0].toLowerCase().replace(/ \d+ (ml|g)$/, '')}`).join(', ');
export const portal = (o) => app({ role: 'supplier', badges: { orders: 1 }, ...o });
// December 2026, Saturday first. o.day(d) gives {bg, c, line, t} for a day.
export const month = (h, day, o = {}) => { const c = ['', '', '', ...Array.from({ length: 31 }, (_, k) => k + 1)]; return `<div class="gr" style="grid-template-columns:repeat(7,1fr);gap:${o.gap ?? 4}px">${['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => `<span class="tc f12 mut" style="padding:4px 0">${d}</span>`).join('')}${c.map((d) => { const x = (d && day(d)) || {}; return `<span class="c ${o.tl ? '' : 'ac jc'} hid" style="height:${h}px;border-radius:${o.rad ?? 10}px;${o.tl ? `padding:8px 9px;gap:6px;${d ? 'background:#fff;border:1px solid #ebebeb;' : ''}` : ''}${x.bg ? `background:${x.bg};` : ''}${x.c ? `color:${x.c};` : ''}${x.line ? `box-shadow:inset 0 0 0 2px ${x.line};` : ''}"><span style="font-weight:${x.bg || x.line ? 700 : 500}">${d}</span>${x.t || ''}</span>`; }).join('')}</div>`; };
export const face = (s = 48) => av('Rahim', s);
export const ct = (s = 48) => `<span class="av no" style="width:${s}px;height:${s}px;border-radius:${Math.round(s * 0.26)}px;background:#222;color:#fff;font-size:${Math.round(s * 0.36)}px">CT</span>`;
