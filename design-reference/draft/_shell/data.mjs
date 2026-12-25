// The one worked example every sheet uses (business flow section 1.4), plus supporting rows from mock-data/records.
// Fresh Foods sells Mango juice to City Traders, and Karim Store buys 20 pieces of it.
import fs from 'node:fs';
import { st, bdt, num, who, prod, av } from './kit.mjs';

export const hero = { po: 'PO-1071', so: 'SO-5531', inv: 'INV-5531', batch: 'MJ-2412', sku: 'MJ-250', exp: '30 Jun 2027' };
// number, supplier, warehouse, status, amount, promised, late note, ordered pieces, received pieces, made by
export const pos = [
  ['PO-1071', 'Fresh Foods', 'DHK', 'WAITING_FOR_APPROVAL', 5000, '—', '', 100, 0, 'Sadia'],
  ['PO-1070', 'Golden Grain Mills', 'CTG', 'DRAFT', 84792, '—', '', 688, 0, 'Imran'],
  ['PO-1069', 'Delta Oil and Spice', 'DHK', 'WAITING_FOR_APPROVAL', 38644, '—', '', 424, 0, 'Sadia'],
  ['PO-1067', 'Fresh Foods', 'DHK', 'APPROVED', 13248, '—', '', 540, 0, 'Sadia'],
  ['PO-1066', 'Fresh Foods', 'DHK', 'ACCEPTED', 16308, '19 Dec', '', 606, 0, 'Sadia'],
  ['PO-1064', 'Bengal Tea and Stationery', 'DHK', 'ACCEPTED', 67728, '17 Dec', '2 days late', 716, 0, 'Sadia'],
  ['PO-1063', 'Golden Grain Mills', 'DHK', 'PARTLY_RECEIVED', 126408, '17 Dec', '2 days late', 1208, 726, 'Sadia'],
  ['PO-1065', 'Lotus Personal Care', 'DHK', 'RECEIVED', 79200, '19 Dec', '', 936, 923, 'Sadia'],
  ['PO-1062', 'Sunrise Snacks', 'DHK', 'CANCELLED', 21224, '—', '', 740, 0, 'Sadia'],
  ['PO-1061', 'Fresh Foods', 'DHK', 'DECLINED', 12588, '—', '', 510, 0, 'Sadia'],
  ['PO-1045', 'Meghna Home Care', 'DHK', 'CLOSED', 67152, '19 Nov', '', 936, 930, 'Sadia'],
].map(([no, sup, wh, status, amt, due, late, ord, rec, by]) => ({ no, sup, wh, status, amt, due, late, ord, rec, by, st: st(status), money: bdt(amt) }));
// number, shop, area, status, amount, pieces, entered by, wanted
export const sos = [
  ['SO-5531', 'Karim Store', 'Mirpur', 'PENDING', 1400, 20, 'Jamal', '20 Dec', 1],
  ['SO-5607', 'Al-Amin Store', 'Rampura', 'PENDING', 12209, 170, 'Lima', '20 Dec', 8],
  ['SO-5605', 'Mayer Doa Store', 'Azimpur', 'PENDING', 6576, 103, 'Rafi', '20 Dec', 8],
  ['SO-5604', 'Tista Store', 'Motijheel', 'PENDING', 8499, 140, 'Lima', '20 Dec', 16],
  ['SO-5595', 'Al-Amin Store', 'Rampura', 'CONFIRMED', 12819, 209, 'Lima', '19 Dec', 13],
  ['SO-5602', 'Shuvo Departmental', 'Farmgate', 'PICKING', 16318, 303, 'Rafi', '19 Dec', 17],
  ['SO-5597', 'Bhai Bhai Store', 'Mirpur', 'PACKED', 13156, 173, 'Rafi', '19 Dec', 18],
  ['SO-5601', 'Friends Grocery', 'Malibagh', 'OUT_FOR_DELIVERY', 10984, 178, 'Lima', '19 Dec', 8],
  ['SO-5588', 'Janata Grocery', 'Badda', 'DELIVERED', 8449, 97, 'Sadia', '17 Dec', 8],
  ['SO-5586', 'Shapla General Store', 'Dhanmondi', 'PARTLY_DELIVERED', 14959, 220, 'Rafi', '16 Dec', 17],
  ['SO-5596', 'Haque Mart', 'Banani', 'CANCELLED', 16017, 214, 'Sadia', '19 Dec', 17],
].map(([no, shop, area, status, amt, pcs, by, want, lines]) => ({ no, shop, area, status, amt, pcs, by, want, lines, st: st(status), money: bdt(amt) }));
// The 50 products and their stock, from mock-data/records. Mango juice follows the worked example.
const load = (f) => { const d = JSON.parse(fs.readFileSync(new URL(`../../../mock-data/records/${f}.json`, import.meta.url), 'utf8')); return Array.isArray(d) ? d : Object.values(d).find(Array.isArray); };
const stockRows = load('inventory');
const at = (sku, wh) => { const r = stockRows.find((x) => x.product.sku === sku && x.warehouse.code === wh); return { on: r.onHand, res: r.reserved, av: r.available, qu: r.quarantined, exp: r.nextExpiryDate, soon: r.isExpiringSoon, low: r.isLow }; };
const first = ['MJ-250', 'OJ-250', 'LD-200', 'DW-500', 'TB-300', 'MR-5K', 'AF-2K', 'BS-100', 'BT-400'];
const rank = (k) => (first.indexOf(k) + 1 || 99);
const nice = (n) => n.replace(/ (\w)(?=[a-z])/g, (x) => x.toLowerCase());
export const products = load('products').sort((a, b) => rank(a.sku) - rank(b.sku)).map((p, k) => { const mj = p.sku === 'MJ-250'; const d = mj ? { on: 90, res: 20, av: 70, qu: 0, exp: '2027-06-30', soon: false, low: true } : at(p.sku, 'DHK'); const c = mj ? { on: 0, res: 0, av: 0, qu: 0 } : at(p.sku, 'CTG'); const name = mj ? 'Mango juice' : nice(p.name); return { name, sku: p.sku, cat: p.category.name, sup: p.mainSupplier.name, carton: p.cartonSize, buy: Number(p.buyingPrice), sell: Number(p.sellingPrice), reorder: p.reorderPoint, batch: p.tracksBatch, active: p.isActive, barcode: p.barcode, ...d, ctg: c, k: p.sku, cell: prod(name, p.sku, p.sku) }; });
export const cats = [...new Set(products.map((p) => p.cat))].map((c) => [c, products.filter((p) => p.cat === c).length]);
// name, contact, area, limit, days, owes, state
export const shops = [
  ['Karim Store', 'Karim', 'Mirpur', 5000, 15, 0, ''], ['Al-Amin Store', 'Alamin', 'Rampura', 60000, 15, 18390, ''], ['Shapla General Store', 'Shapla', 'Dhanmondi', 60000, 7, 21408, 'Due 23 Dec'], ['Janata Grocery', 'Janata', 'Badda', 40000, 15, 28463, 'Overdue'],
  ['Haque Mart', 'Haque', 'Banani', 50000, 7, 35841, 'Overdue'], ['Friends Grocery', 'Faruk', 'Malibagh', 30000, 15, 0, ''], ['Bismillah Enterprise', 'Bashir', 'Jatrabari', 40000, 15, 7727, ''],
].map(([name, contact, area, limit, days, owes, note]) => ({ name, contact, area, limit, days, owes, note, cell: who(name, area), left: limit - owes }));
export const shelves = { 'A-01': [1394, 402, 90, 0], 'A-02': [324, 990, 581, 450], 'A-03': [584, 705, 0, 414], 'A-04': [823, 594, 713, 808] };
export { st, bdt, num, av };
// name, role, warehouse, status, approval limit, last active, open tasks, cash to hand over, invitation
export const team = [
  ['Shakil', 'Owner', 'All warehouses', 'ACTIVE', null, '10 min ago', 3, 0], ['Sadia', 'Manager', 'Dhaka', 'ACTIVE', 3000, 'Now', 4, 0], ['Imran', 'Manager', 'Chattogram', 'ACTIVE', 50000, '1 hour ago', 2, 0], ['Jamal', 'Staff', 'Dhaka', 'ACTIVE', null, 'Now', 6, 1000],
  ['Rafi', 'Staff', 'Dhaka', 'ACTIVE', null, '20 min ago', 2, 0], ['Nasima', 'Staff', 'Dhaka', 'ACTIVE', null, '35 min ago', 5, 0], ['Lima', 'Staff', 'Dhaka', 'ACTIVE', null, 'Yesterday', 1, 0], ['Babul', 'Staff', 'Chattogram', 'ACTIVE', null, '2 hours ago', 1, 0],
  ['Mitu', 'Staff', 'Dhaka', 'INVITED', null, '', 0, 0, 'Link works until 24 Dec'], ['Kajol', 'Staff', 'Chattogram', 'EXPIRED', null, '', 0, 0, 'Link expired 14 Dec'], ['Habib', 'Staff', 'Chattogram', 'INACTIVE', null, '3 Nov', 0, 0],
].map(([name, role, wh, status, limit, seen, tasks, cash, inv]) => ({ name, role, wh, status, limit, seen, tasks, cash, inv, email: `${name.toLowerCase()}@example.com`, st: st(status), cell: who(name, `${name.toLowerCase()}@example.com`, 36) }));
// The Dhaka floor: zone, rack, grid place, then [pieces, state] for each shelf from the floor up.
const m = (s) => s.split(' ').map((x) => { const [p, k] = x.split(':'); return [Number(p), { e: 'EXPIRING', b: 'BLOCKED', z: 'EMPTY' }[k] || 'IN_USE']; });
export const floor = [
  ['Zone A', [['A-01', 0, 0, m('1394 402 90 0:z')], ['A-02', 1, 0, m('324 990 581 450')], ['A-03', 0, 1, m('584:e 705 0:z 414')], ['A-04', 1, 1, m('823 594 713 808:e')]]],
  ['Zone B', [['B-01', 0, 0, m('926:e 417 512:e 451')], ['B-02', 1, 0, m('436 472 673 1749')], ['B-03', 0, 1, m('711 496 926 582')], ['B-04', 1, 1, m('437 408:e 1320:e 688')]]],
  ['Zone C', [['C-01', 0, 0, m('183 288:e 897 787')], ['C-02', 1, 0, m('853 1622:e 689 88')], ['C-03', 0, 1, m('312 1397:e 764 756:e')], ['C-04', 1, 1, m('677 0:z 930 0:z')]]],
];
export const shade = { IN_USE: ['#222', '#fff', 'In use'], EXPIRING: ['#F59E0B', '#3a2400', 'Expires soon'], BLOCKED: ['#c50000', '#fff', 'Blocked'], EMPTY: ['#fff', '#6a6a6a', 'Empty'] };
export const cellOf = ([p, k], code, o = {}) => { const [bg, col] = shade[k]; return `<span class="c jc rel" style="height:${o.h || 46}px;border-radius:${o.r ?? 8}px;padding:0 9px;background:${bg};color:${col};${k === 'EMPTY' ? 'box-shadow:inset 0 0 0 1px #ddd;' : ''}${o.on ? 'outline:3px solid #FF385C;outline-offset:2px;' : ''}${o.st || ''}">${code ? `<span style="font-size:11.5px;opacity:.75">${code}</span>` : ''}<b class="b6" style="font-size:13px">${p ? num(p) : 'Empty'}</b></span>`; };
export const legend = (ks = ['IN_USE', 'EXPIRING', 'BLOCKED', 'EMPTY']) => `<div class="r g18 f13 mut">${ks.map((k) => `<span class="r g6"><span style="width:12px;height:12px;border-radius:4px;background:${shade[k][0]};${k === 'EMPTY' ? 'box-shadow:inset 0 0 0 1px #bbb' : ''}"></span>${shade[k][2]}</span>`).join('')}</div>`;
