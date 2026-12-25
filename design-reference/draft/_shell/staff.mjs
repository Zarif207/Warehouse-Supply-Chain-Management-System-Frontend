// What Jamal has to do on Saturday 19 December, shared by the staff screens.
import { app, i, thumb, phone, pill, num } from './kit.mjs';
export const staff = (o) => app({ role: 'staff', badges: { tasks: 10 }, ...o });
export const arrivals = [
  { po: 'PO-1071', sup: 'Fresh Foods', due: 'Today', late: 0, st: 'Expected', pcs: 100, lines: [['Mango juice', 'MJ-250', 100, 'A-01-03']] },
  { po: 'PO-1066', sup: 'Fresh Foods', due: 'Today', late: 0, st: 'Expected', pcs: 606, lines: [['Drinking water 500 ml', 'DW-500', 240, 'B-02-03'], ['Lychee drink 200 ml', 'LD-200', 150, 'A-04-04'], ['Orange juice 250 ml', 'OJ-250', 216, 'A-03-01']] },
  { po: 'PO-1063', sup: 'Golden Grain Mills', due: '17 Dec', late: 2, st: 'Partly here', pcs: 482, lines: [['Atta flour 2 kg', 'AF-2K', 57, 'A-02-03'], ['Flattened rice 1 kg', 'FR-1K', 104, 'B-03-04'], ['Maida flour 1 kg', 'MF-1K', 96, 'A-04-02'], ['Miniket rice 5 kg', 'MR-5K', 73, 'C-01-04'], ['Chinigura rice 1 kg', 'CR-1K', 48, 'C-03-03'], ['Semolina 500 g', 'SM-500', 104, 'B-02-01']] },
  { po: 'PO-1064', sup: 'Bengal Tea and Stationery', due: '17 Dec', late: 2, st: 'Expected', pcs: 716, lines: [['Black tea 400 g', 'BT-400', 120, 'A-04-04'], ['Ball pen, box of 12', 'BP-12', 200, 'C-02-01'], ['Exercise book 120 pages', 'EB-120', 180, 'B-04-02'], ['Green tea 40 bags', 'GT-40', 216, 'B-02-03']] },
];
export const lateTag = (a) => (a.late ? pill(`${a.late} days late`, 'err') : pill('Today', 'ok'));
// number, shop, area, pieces, products, picked, amount
export const picks = [
  { no: 'SO-5531', shop: 'Karim Store', area: 'Mirpur', pcs: 20, n: 1, done: 0, amt: 1400, wh: 'Zone A' },
  { no: 'SO-5602', shop: 'Shuvo Departmental', area: 'Farmgate', pcs: 303, n: 17, done: 9, amt: 16318, wh: 'Zones A, B and C' },
  { no: 'SO-5592', shop: 'Bhorer Alo Store', area: 'Savar', pcs: 228, n: 13, done: 7, amt: 10962, wh: 'Zones A, B and C' },
  { no: 'SO-5591', shop: 'Bismillah Enterprise', area: 'Jatrabari', pcs: 119, n: 8, done: 4, amt: 7727, wh: 'Zones A, B and C' },
];
export const drops = [
  { no: 'SO-5601', shop: 'Friends Grocery', area: 'Malibagh', pcs: 178, amt: 10984, st: 'OUT', phone: '01700002014', by: 'Jamal' },
  { no: 'SO-5599', shop: 'Asha Super Shop', area: 'Bashundhara', pcs: 152, amt: 10261, st: 'OUT', phone: '01700002020', by: 'Jamal' },
  { no: 'SO-5594', shop: 'Janata Grocery', area: 'Badda', pcs: 72, amt: 7803, st: 'OUT', phone: '01700002005', by: 'Jamal' },
];
export const thumbs = (lines, s = 34) => `<span class="r">${lines.slice(0, 4).map((l, k) => `<span style="margin-left:${k ? -9 : 0}px;border:2px solid #fff;border-radius:11px;display:flex">${thumb(s, l[1])}</span>`).join('')}${lines.length > 4 ? `<span class="r jc b6 f12 mut" style="margin-left:-9px;width:${s + 4}px;height:${s + 4}px;border-radius:11px;background:#f2f2f2;border:2px solid #fff">+${lines.length - 4}</span>` : ''}</span>`;
// A shelf code the way it is painted on the rack
export const sign = (code, s = 1, bg = '#222', c = '#fff') => `<span class="r jc b7 nw" style="background:${bg};color:${c};border-radius:${Math.round(12 * s)}px;padding:${Math.round(9 * s)}px ${Math.round(16 * s)}px;font-size:${Math.round(20 * s)}px;letter-spacing:.01em;line-height:1.1">${code}</span>`;
export const go = (t = '') => `<span class="r g6 mut nw">${t}${i('right', 17)}</span>`;
export const ring = (p, s = 48, w = 5, txt = '') => { const r = (s - w) / 2, c = 2 * Math.PI * r; return `<span class="rel no" style="width:${s}px;height:${s}px;display:flex"><svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke="#ebebeb" stroke-width="${w}"/>${p ? `<circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke="#FF385C" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 ${s / 2} ${s / 2})"/>` : ''}</svg><b class="abs r jc b7" style="inset:0;font-size:${Math.round(s * 0.27)}px">${txt}</b></span>`; };
export { phone };
// A brown carton, open or closed, and a grid of single pieces
export const cartonArt = (s = 96, on = true) => `<svg width="${s}" height="${s}" viewBox="0 0 96 96" style="flex:none"><path d="M10 32 48 18l38 14v40L48 86 10 72z" fill="${on ? '#d9a566' : '#ececec'}"/><path d="M10 32l38 14v40L10 72z" fill="${on ? '#c48f50' : '#e2e2e2'}"/><path d="M10 32 48 18l38 14-38 14z" fill="${on ? '#e8bd85' : '#f3f3f3'}"/><path d="M27 25.700 65 39.700v10l-7-2.600v-7.400L20 28.300z" fill="${on ? '#f6ddb8' : '#fafafa'}"/>${on ? '' : '<path d="M10 32 48 18l38 14v40L48 86 10 72zM10 32l38 14 38-14M48 46v40" fill="none" stroke="#c9c9c9" stroke-width="1.500" stroke-dasharray="4 4"/>'}</svg>`;
export const keypad = (h = 58) => `<div class="c3 g8">${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '←'].map((k) => `<span class="r jc b6 f22" style="height:${h}px;border-radius:12px;background:${/[C←]/.test(k) ? '#e6e6e6' : '#fff'};border:1px solid #ddd">${k}</span>`).join('')}</div>`;
export const step3 = (n) => `<div class="r g8 no">${['Count', 'Check', 'Saved'].map((l, k) => `<span class="r g8"><span class="r jc b7 f12" style="width:24px;height:24px;border-radius:99px;background:${k < n ? '#0b7a3b' : k === n ? '#222' : '#e6e6e6'};color:${k <= n ? '#fff' : '#6a6a6a'}">${k < n ? i('check', 14) : k + 1}</span><span class="f13 ${k === n ? 'b7' : 'mut'}">${l}</span></span>${k < 2 ? '<span style="width:28px;height:1px;background:#ccc"></span>' : ''}`).join('')}</div>`;
// Goods that wait in the receiving area: name, sku, pieces, shelf, batch, expiry, since, receipt
export const waiting = [
  { n: 'Mango juice 250 ml', s: 'MJ-250', q: 90, to: 'A-01-03', b: 'MJ-2412', e: '30 Jun 2027', t: '11:20 AM', g: 'GRN-236', now: 0 },
  { n: 'Hand wash 200 ml', s: 'HW-200', q: 240, to: 'A-01-01', b: 'HW-2712A', e: '29 Dec 2027', t: '10:21 AM', g: 'GRN-235', now: 1394 },
  { n: 'Shampoo 180 ml', s: 'SH-180', q: 192, to: 'B-02-04', b: 'SH-2707H', e: '30 Jul 2027', t: '10:21 AM', g: 'GRN-235', now: 1749 },
  { n: 'Coconut hair oil 200 ml', s: 'HO-200', q: 203, to: 'C-02-02', b: 'HO-2712E', e: '28 Dec 2027', t: '10:21 AM', g: 'GRN-235', now: 1622 },
  { n: 'Beauty soap 100 g', s: 'BS-100', q: 288, to: 'C-04-03', b: 'BS-2801H', e: '28 Jan 2028', t: '10:21 AM', g: 'GRN-235', now: 930 },
];
// Floor seen from above. stops = [[rack, number, state]], state: on | done | ''
const RX = { A: 150, B: 390, C: 630 };
export const rackAt = (r) => [RX[r[0]] + (Number(r[3]) % 2 ? 0 : 92), Number(r[3]) < 3 ? 40 : 178];
export const plan = (stops, o = {}) => {
  const W = 850, H = 350, S = o.k || 1; const at = Object.fromEntries(stops.map(([r, n, st]) => [r, [n, st]]));
  const pts = stops.map(([r]) => { const [x, y] = rackAt(r); return [x + 36, y < 100 ? 152 : 152]; });
  const path = `M70 ${H - 84}V152${pts.map(([x]) => `H${x}`).join('')}`;
  const legs = stops.map(([r]) => { const [x, y] = rackAt(r); return `M${x + 36} 152V${y < 100 ? 130 : 178}`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;${o.style || ''}"><rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="18" fill="#fff" stroke="#ddd" stroke-width="2"/>${['A', 'B', 'C'].map((z) => `<rect x="${RX[z] - 14}" y="22" width="192" height="262" rx="14" fill="#f7f7f7"/><text x="${RX[z] + 82}" y="${H - 38}" text-anchor="middle" font-size="${17 * S}" font-weight="700" fill="#6a6a6a">Zone ${z}</text>`).join('')}<rect x="24" y="${H - 74}" width="92" height="48" rx="10" fill="#222"/><text x="70" y="${H - 44}" text-anchor="middle" font-size="${15 * S}" font-weight="700" fill="#fff">${o.from || 'Gate'}</text>${o.route === false ? '' : `<path d="${path}${legs}" fill="none" stroke="#FF385C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 11"/>`}${['A', 'B', 'C'].flatMap((z) => [1, 2, 3, 4].map((n) => { const r = `${z}-0${n}`; const [x, y] = rackAt(r); const a = at[r]; return `<rect x="${x}" y="${y}" width="72" height="90" rx="10" fill="${a ? (a[1] === 'done' ? '#0b7a3b' : a[1] === 'on' ? '#FF385C' : '#222') : '#e2e2e2'}"/>${a ? `<text x="${x + 36}" y="${y + 47}" text-anchor="middle" font-size="${30 * S}" font-weight="700" fill="#fff">${a[0]}</text><text x="${x + 36}" y="${y + 74}" text-anchor="middle" font-size="${14 * S}" font-weight="600" fill="#fff">${r}</text>` : `<text x="${x + 36}" y="${y + 51}" text-anchor="middle" font-size="${14 * S}" font-weight="600" fill="#8a8a8a">${r}</text>`}`; })).join('')}</svg>`;
};
// A rack seen from the front, floor level at the bottom. lv = [[code, pieces, state, sku]]
export const rack = (lv, o = {}) => { const h = o.h || 104; return `<div class="c" style="border:${o.b || 10}px solid #3b4250;border-bottom:0;border-radius:8px 8px 0 0;background:#f3f4f6;${o.style || ''}">${lv.map(([code, p, stt, sku], k) => `<div class="r rel" style="height:${h}px;padding:0 16px;border-bottom:${o.b || 10}px solid ${stt === 'on' ? '#FF385C' : '#3b4250'};background:${stt === 'on' ? '#fff0f3' : 'transparent'}">${o.right ? '' : ''}<span class="r jc b7 no" style="background:${stt === 'on' ? '#FF385C' : '#fff'};color:${stt === 'on' ? '#fff' : '#222'};border-radius:8px;padding:6px 10px;border:1px solid ${stt === 'on' ? '#FF385C' : '#ccc'}">${code}</span><span class="r grow jc ae h100" style="gap:3px;padding-bottom:2px">${p ? Array.from({ length: Math.min(o.max || 5, Math.max(1, Math.round(p / 280) + 1)) }, () => cartonArt(o.box || 58)).join('') : stt === 'on' ? (o.drop || '') : ''}</span><span class="${stt === 'on' ? 'b7' : 'mut'} f13 nw no">${p ? num(p) : stt === 'on' ? (o.dropT || 'Empty') : 'Empty'}</span></div>`).join('')}</div>`; };
// The 17 products of SO-5602 for Shuvo Departmental, in walking order: shelf, sku, name, pieces, picked
export const shuvo = [
  ['A-02-01', 'PC-25', 'Potato chips 25 g', 12, 1], ['A-02-03', 'AF-2K', 'Atta flour 2 kg', 5, 0], ['A-02-04', 'SY-100', 'Sweet yogurt cup 100 g', 12, 0], ['A-03-02', 'SS-01', 'Steel scrubber', 24, 1], ['A-04-03', 'BT-200', 'Butter 200 g', 7, 1],
  ['B-01-02', 'DB-300', 'Dishwash bar 300 g', 6, 1], ['B-01-03', 'IN-62', 'Instant noodles 62 g', 24, 0], ['B-02-03', 'GT-40', 'Green tea 40 bags', 4, 1], ['B-02-04', 'SH-180', 'Shampoo 180 ml', 6, 0], ['B-03-03', 'IS-1K', 'Iodised salt 1 kg', 24, 1], ['B-04-02', 'EB-120', 'Exercise book 120 pages', 48, 0], ['B-04-03', 'TH-100', 'Toothpaste 100 g', 24, 1], ['B-04-04', 'FC-1L', 'Floor cleaner 1 L', 3, 1],
  ['C-01-01', 'CK-60', 'Plain cake 60 g', 48, 0], ['C-02-01', 'BP-12', 'Ball pen blue, box of 12', 48, 0], ['C-02-03', 'TC-750', 'Toilet cleaner 750 ml', 3, 1], ['C-03-03', 'CR-1K', 'Chinigura rice 1 kg', 5, 0],
];
// Orders waiting for the picker on Saturday afternoon
export const queue = [
  { no: 'SO-5531', shop: 'Karim Store', area: 'Mirpur', pcs: 20, n: 1, done: 0, day: 'Tomorrow', st: 'new', sku: ['MJ-250'], z: 'A' },
  { no: 'SO-5602', shop: 'Shuvo Departmental', area: 'Farmgate', pcs: 303, n: 17, done: 9, day: 'Today', st: 'pick', sku: ['PC-25', 'AF-2K', 'SY-100', 'SS-01', 'BT-200'], z: 'A, B, C' },
  { no: 'SO-5592', shop: 'Bhorer Alo Store', area: 'Savar', pcs: 228, n: 13, done: 7, day: 'Today', st: 'pick', sku: ['OJ-250', 'SS-01', 'MF-1K', 'BT-200', 'LD-200'], z: 'A, B, C' },
  { no: 'SO-5591', shop: 'Bismillah Enterprise', area: 'Jatrabari', pcs: 119, n: 8, done: 4, day: 'Today', st: 'pick', sku: ['OJ-250', 'SS-01', 'MF-1K', 'IS-1K', 'FR-1K'], z: 'A, B, C' },
  { no: 'SO-5595', shop: 'Al-Amin Store', area: 'Rampura', pcs: 209, n: 13, done: 0, day: 'Today', st: 'new', sku: ['CK-60', 'IN-62', 'SH-180', 'TH-100', 'IS-1K'], z: 'A, B, C' },
  { no: 'SO-5593', shop: 'Ma Babar Doa Store', area: 'Shyamoli', pcs: 97, n: 8, done: 0, day: 'Today', st: 'new', sku: ['EB-120', 'BP-12', 'FC-1L', 'TC-750', 'DB-300'], z: 'B, C' },
  { no: 'SO-5590', shop: 'Friends Grocery', area: 'Malibagh', pcs: 130, n: 8, done: 0, day: 'Today', st: 'new', sku: ['BT-200', 'GT-40', 'SY-100', 'CR-1K', 'AF-2K'], z: 'A, B, C' },
];
// A simple map of Dhaka. pins = [{at, n, c, big, l}], route = [area, area…]; the warehouse stands in Tejgaon.
export const places = { Savar: [70, 120], Uttara: [430, 60], Mirpur: [235, 195], Bashundhara: [610, 190], Shyamoli: [205, 300], Mohammadpur: [175, 365], Farmgate: [345, 340], Tejgaon: [425, 335], Badda: [560, 300], Rampura: [555, 375], Malibagh: [500, 430], Azimpur: [290, 470], Motijheel: [455, 500], Jatrabari: [570, 560] };
export const dhaka = (pins, o = {}) => {
  const vb = o.vb || [0, 0, 760, 620]; const f = o.f || 1;
  const p = (a) => (typeof a === 'string' ? places[a] : a);
  const line = o.route ? `<path d="${o.route.map((a, k) => { const [x, y] = p(a); if (!k) return `M${x} ${y}`; const [u, v] = p(o.route[k - 1]); return `Q${(x + u) / 2 + (y - v) * 0.12} ${(y + v) / 2 - (x - u) * 0.12} ${x} ${y}`; }).join('')}" fill="none" stroke="#222" stroke-width="${5 * f}" stroke-linecap="round" stroke-dasharray="${1 * f} ${10 * f}"/>` : '';
  const used = new Set([...pins.map((q) => q.at), ...(o.route || [])]);
  const names = Object.entries(places).filter(([n]) => !used.has(n) && n !== 'Tejgaon').map(([n, [x, y]]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${15 * f}" font-weight="500" fill="#8d8a80">${n}</text>`).join('');
  const [wx, wy] = places.Tejgaon;
  return `<svg viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block;background:#efece3">
<path d="M-60 260C60 300 120 420 170 520S330 640 470 640S620 820 640 1400H-60z" fill="#cfe3ee"/><path d="M690-40C660 120 730 240 700 380S640 560 700 720H860V-40z" fill="#cfe3ee"/><path d="M300 90c40-20 90 0 95 40s-30 70-70 60-60-80-25-100zM470 400c22-10 40 6 36 26s-34 26-46 10 0-30 10-36z" fill="#d6e6cc"/><path d="M505 235c20 40-10 70 10 110s50 40 45 90" fill="none" stroke="#cfe3ee" stroke-width="16" stroke-linecap="round"/>
<g fill="none" stroke="#fff" stroke-linecap="round"><path d="M430-20C420 90 400 180 390 270s20 160 50 240 90 120 160 160" stroke-width="13"/><path d="M-20 60C90 120 180 170 260 250s80 100 170 95 160-40 260-30" stroke-width="11"/><path d="M160 430C260 400 330 420 420 430s180 0 270 20" stroke-width="9"/><path d="M620-20C590 120 580 260 560 380s-60 120-110 240" stroke-width="10"/><path d="M235 195c80-20 180-20 370-10M205 300c60 10 100 30 140 40M290 470c60 10 110 30 165 30s90 20 115 60" stroke-width="7"/></g>
${names}${line}<g transform="translate(${wx} ${wy})"><rect x="${-19 * f}" y="${-19 * f}" width="${38 * f}" height="${38 * f}" rx="${10 * f}" fill="#222" stroke="#fff" stroke-width="${3 * f}"/><path transform="scale(${f})" d="M-9 8V-3L0-9l9 6V8M-4 8V1h8v7" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>
${pins.map((q) => { const [x, y] = p(q.at); const r = (q.big ? 25 : 18) * f; return `<g transform="translate(${x + (q.dx || 0)} ${y + (q.dy || 0)})"><path d="M0 ${r * 1.42}L${-r * 0.55} ${r * 0.72}H${r * 0.55}z" fill="${q.c || '#FF385C'}"/><circle r="${r}" fill="${q.c || '#FF385C'}" stroke="#fff" stroke-width="${3 * f}"/><text y="${r * 0.36}" text-anchor="middle" font-size="${r * 1.02}" font-weight="700" fill="#fff">${q.n ?? ''}</text></g>${q.l ? `<g transform="translate(${x + (q.dx || 0)} ${y + (q.dy || 0) + r * 1.42 + 18 * f})"><rect x="${-(q.l.length * 4.4 + 10) * f}" y="${-14 * f}" width="${(q.l.length * 8.8 + 20) * f}" height="${25 * f}" rx="${8 * f}" fill="#fff"/><text y="${4 * f}" text-anchor="middle" font-size="${14.5 * f}" font-weight="600" fill="#222">${q.l}</text></g>` : ''}`; }).join('')}</svg>`;
};
// Deliveries of the day. st: OUT on the road, READY packed, WAIT not packed yet
export const runs = [
  { no: 'SO-5601', shop: 'Friends Grocery', area: 'Malibagh', pcs: 178, amt: 10984, by: 'Jamal', st: 'OUT', t: 'Left 4:20 PM', phone: '01700002014' },
  { no: 'SO-5599', shop: 'Asha Super Shop', area: 'Bashundhara', pcs: 152, amt: 10261, by: 'Jamal', st: 'OUT', t: 'Left 3:44 PM', phone: '01700002020' },
  { no: 'SO-5594', shop: 'Janata Grocery', area: 'Badda', pcs: 72, amt: 7803, by: 'Jamal', st: 'OUT', t: 'Left 2:03 PM', phone: '01700002005' },
  { no: 'SO-5531', shop: 'Karim Store', area: 'Mirpur', pcs: 20, amt: 1400, by: 'Jamal', st: 'READY', t: 'Packed 4:15 PM', phone: '01711000000' },
  { no: 'SO-5600', shop: 'Asha Super Shop', area: 'Bashundhara', pcs: 160, amt: 14187, by: 'Jamal', st: 'READY', t: 'Packed 1:30 PM', phone: '01700002020' },
  { no: 'SO-5597', shop: 'Bhai Bhai Store', area: 'Mirpur', pcs: 173, amt: 13156, by: 'Nasima', st: 'READY', t: 'Packed 8:50 AM', phone: '01700002001' },
  { no: 'SO-5598', shop: 'Al-Amin Store', area: 'Rampura', pcs: 339, amt: 18390, by: 'Nasima', st: 'READY', t: 'Packed 11:05 AM', phone: '01700002006' },
  { no: 'SO-5589', shop: 'Tista Store', area: 'Motijheel', pcs: 136, amt: 8715, by: 'Nasima', st: 'READY', t: 'Shop was closed', phone: '01700002017', again: 1 },
  { no: 'SO-5602', shop: 'Shuvo Departmental', area: 'Farmgate', pcs: 303, amt: 16318, by: 'Nasima', st: 'WAIT', t: '9 of 17 picked', phone: '01700002016' },
  { no: 'SO-5591', shop: 'Bismillah Enterprise', area: 'Jatrabari', pcs: 119, amt: 7727, by: 'Jamal', st: 'WAIT', t: '4 of 8 picked', phone: '01700002008' },
];
export const runSt = (d) => (d.st === 'OUT' ? pill('On the road', 'blu') : d.st === 'READY' ? pill(d.again ? 'Second try' : 'Ready to go', d.again ? 'amb' : 'ok') : pill('Being picked', 'grey'));
