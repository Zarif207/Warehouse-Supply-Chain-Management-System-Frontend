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
// A brown carton, open or closed, and a grid of single pieces
export const cartonArt = (s = 96, on = true) => `<svg width="${s}" height="${s}" viewBox="0 0 96 96" style="flex:none"><path d="M10 32 48 18l38 14v40L48 86 10 72z" fill="${on ? '#d9a566' : '#ececec'}"/><path d="M10 32l38 14v40L10 72z" fill="${on ? '#c48f50' : '#e2e2e2'}"/><path d="M10 32 48 18l38 14-38 14z" fill="${on ? '#e8bd85' : '#f3f3f3'}"/><path d="M27 25.700 65 39.700v10l-7-2.600v-7.400L20 28.300z" fill="${on ? '#f6ddb8' : '#fafafa'}"/>${on ? '' : '<path d="M10 32 48 18l38 14v40L48 86 10 72zM10 32l38 14 38-14M48 46v40" fill="none" stroke="#c9c9c9" stroke-width="1.500" stroke-dasharray="4 4"/>'}</svg>`;
export const keypad = (h = 58) => `<div class="c3 g8">${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '←'].map((k) => `<span class="r jc b6 f22" style="height:${h}px;border-radius:12px;background:${/[C←]/.test(k) ? '#e6e6e6' : '#fff'};border:1px solid #ddd">${k}</span>`).join('')}</div>`;
export const step3 = (n) => `<div class="r g8 no">${['Count', 'Check', 'Saved'].map((l, k) => `<span class="r g8"><span class="r jc b7 f12" style="width:24px;height:24px;border-radius:99px;background:${k < n ? '#0b7a3b' : k === n ? '#222' : '#e6e6e6'};color:${k <= n ? '#fff' : '#6a6a6a'}">${k < n ? i('check', 14) : k + 1}</span><span class="f13 ${k === n ? 'b7' : 'mut'}">${l}</span></span>${k < 2 ? '<span style="width:28px;height:1px;background:#ccc"></span>' : ''}`).join('')}</div>`;
