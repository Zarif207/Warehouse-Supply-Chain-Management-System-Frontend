// Charts for the drafts. Received is blue, shipped is pink; the pair was checked for colour-blind readers.
import { num } from './kit.mjs';
export const RECV = '#2F6FB5', SHIP = '#FF385C';
export const week = [['Sun', 13, 0, 416], ['Mon', 14, 0, 94], ['Tue', 15, 0, 686], ['Wed', 16, 0, 489], ['Thu', 17, 726, 331], ['Fri', 18, 0, 538], ['Sat', 19, 936, 0]];
export const dhk = week.map((d) => (d[1] === 15 ? ['Tue', 15, 0, 279] : d));
export const flowLegend = `<span class="r g18 f13 mut">${[[RECV, 'Received'], [SHIP, 'Shipped']].map(([c, l]) => `<span class="r g6"><span style="width:12px;height:12px;border-radius:4px;background:${c}"></span>${l}</span>`).join('')}</span>`;
const col = (x, y, w, h, c) => (h < 1 ? '' : `<path d="M${x} ${y + h}V${y + 4}a4 4 0 0 1 4-4h${w - 8}a4 4 0 0 1 4 4V${y + h}z" fill="${c}"/>`);
export const flow = (W, H, { rows = week, tip = 4, dark = 0, today = 6 } = {}) => {
  const L = 46, B = 30, T = 14, max = 1350, y = (v) => T + (H - T - B) * (1 - v / max), slot = (W - L - 6) / rows.length, bw = Math.min(22, slot * 0.26);
  const ink = dark ? '#fff' : '#222', mut = dark ? '#a8a8a8' : '#6a6a6a', grid = dark ? '#3a3a3a' : '#ebebeb';
  let s = [0, 500, 1000].map((v) => `<path d="M${L} ${y(v)}H${W}" stroke="${grid}"/><text x="${L - 10}" y="${y(v) + 4}" font-size="12" fill="${mut}" text-anchor="end">${num(v)}</text>`).join('');
  rows.forEach(([d, n, r, h], k) => { const c = L + slot * (k + 0.5); if (k === tip) s += `<rect x="${c - slot / 2 + 4}" y="${T - 6}" width="${slot - 8}" height="${H - B - T + 6}" rx="8" fill="${dark ? '#2f2f2f' : '#f4f4f4'}"/>`; s += col(c - bw - 1, y(r), bw, y(0) - y(r), RECV) + col(c + 1, y(h), bw, y(0) - y(h), SHIP) + `<text x="${c}" y="${H - 9}" font-size="12.5" font-weight="${k === today ? 700 : 500}" fill="${k === today ? ink : mut}" text-anchor="middle">${k === today ? 'Today' : `${d} ${n}`}</text>`; });
  if (tip >= 0) { const [d, n, r, h] = rows[tip], c = L + slot * (tip + 0.5), tw = 138, tx = Math.max(L, c - tw - bw - 14); s += `<g transform="translate(${tx} ${T + 2})"><rect width="${tw}" height="70" rx="10" fill="${dark ? '#fff' : '#222'}"/><text x="13" y="21" font-size="12" font-weight="700" fill="${dark ? '#222' : '#fff'}">${d}, ${n} December</text>${[[RECV, 'Received', r], [SHIP, 'Shipped', h]].map(([cl, l, v], j) => `<rect x="13" y="${31 + j * 18}" width="9" height="9" rx="3" fill="${cl}"/><text x="28" y="${40 + j * 18}" font-size="12" fill="${dark ? '#3f3f3f' : '#ddd'}">${l}</text><text x="${tw - 13}" y="${40 + j * 18}" font-size="12" font-weight="700" fill="${dark ? '#222' : '#fff'}" text-anchor="end">${num(v)}</text>`).join('')}</g>`; }
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" font-family="Figtree" style="display:block" role="img" aria-label="Pieces received and shipped in seven days">${s}</svg>`;
};
// Sales delivered to shops in the last 30 days, both warehouses. The days add up to BDT 725,529.75.
export const sales = [27543, 30460, 27493, 11547, 23990.75, 14598, 31041, 32002, 24174.7, 31388, 26060, 26695, 18053, 9854.35, 20832, 30337, 14609, 34407, 30245.5, 36741, 30404, 15464, 42751, 24215.45, 6110, 46402, 35408, 22704, 0, 0];
export const salesDay = (k) => { const d = new Date(Date.UTC(2026, 10, 20 + k)); return `${d.getUTCDate()} ${['Nov', 'Dec'][d.getUTCMonth() - 10]}`; };
export const topShops = [['Shapla General Store', 59089], ['Oxygen Corner Shop', 51797], ['Foy’s Lake Store', 46430], ['Batighar Store', 42485], ['Janata Grocery', 41543], ['New Madina Store', 38903], ['Halda Traders', 37255]];
export const topProducts = [['Flattened rice 1 kg', 'FR-1K', 480, 36000], ['Condensed milk 390 g', 'CM-390', 366, 34675], ['Miniket rice 5 kg', 'MR-5K', 83, 31955], ['Milk powder 500 g', 'MP-500', 73, 30295], ['Toothpaste 100 g', 'TH-100', 300, 27600], ['Laundry powder 500 g', 'LP-500', 324, 27540]];
export const salesLine = (W, H, { tip = 25, color = '#FF385C', axis = 1 } = {}) => {
  const L = axis ? 52 : 4, B = axis ? 30 : 4, T = 16, mx = 50000, n = sales.length - 2, X = (k) => L + ((W - L - 14) * k) / (n - 1), Y = (v) => T + (H - T - B) * (1 - v / mx);
  const p = sales.slice(0, n).map((v, k) => `${k ? 'L' : 'M'}${X(k).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
  let s = axis ? [0, 25000, 50000].map((v) => `<path d="M${L} ${Y(v)}H${W}" stroke="#ebebeb"/><text x="${L - 10}" y="${Y(v) + 4}" font-size="12" fill="#6a6a6a" text-anchor="end">${v ? `${v / 1000}K` : 0}</text>`).join('') + [0, 7, 14, 21, 27].map((k) => `<text x="${X(k)}" y="${H - 8}" font-size="12" fill="#6a6a6a" text-anchor="${k === 27 ? 'end' : k ? 'middle' : 'start'}">${salesDay(k)}</text>`).join('') : '';
  s += `<path d="${p}L${X(n - 1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="${color}" opacity=".1"/><path d="${p}" fill="none" stroke="${color}" stroke-width="${axis ? 2 : 1.6}" stroke-linejoin="round"/>`;
  if (axis && tip >= 0) s += `<path d="M${X(tip)} ${T}V${Y(0)}" stroke="#222"/><circle cx="${X(tip)}" cy="${Y(sales[tip])}" r="5.500" fill="${color}" stroke="#fff" stroke-width="2"/><g transform="translate(${X(tip) - 140} ${T})"><rect width="128" height="46" rx="10" fill="#222"/><text x="12" y="19" font-size="12" fill="#cfcfcf">${salesDay(tip)}</text><text x="12" y="36" font-size="13" font-weight="700" fill="#fff">BDT ${num(sales[tip])}</text></g>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" font-family="Figtree" style="display:block" role="img" aria-label="Sales in 30 days">${s}</svg>`;
};
