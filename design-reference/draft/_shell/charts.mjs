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
