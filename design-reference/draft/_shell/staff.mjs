// What Jamal has to do on Saturday 19 December, shared by the staff screens.
import { app, i, thumb, phone, pill } from './kit.mjs';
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
  { no: 'SO-5602', shop: 'Shuvo Departmental', area: 'Farmgate', pcs: 303, n: 17, done: 8, amt: 16318, wh: 'Zones A, B and C' },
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
