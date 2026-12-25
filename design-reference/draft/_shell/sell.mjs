// Shops, sales orders and invoices, from mock-data/records. Karim Store follows the worked example.
import fs from 'node:fs';
import { i, bdt, num, av, pill, thumb, st } from './kit.mjs';
import { products } from './data.mjs';
const load = (f) => { const d = JSON.parse(fs.readFileSync(new URL(`../../../mock-data/records/${f}.json`, import.meta.url), 'utf8')); return Array.isArray(d) ? d : Object.values(d).find(Array.isArray); };
export const day = (d, y) => { const x = new Date(d); return `${x.getUTCDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][x.getUTCMonth()]}${y ? ` ${x.getUTCFullYear()}` : ''}`; };
const title = (n) => n.replace(/ (\w)(?=[a-z])/g, (x) => x.toLowerCase());
const TODAY = Date.UTC(2026, 11, 19);
export const daysLate = (d) => Math.round((TODAY - new Date(d).getTime()) / 864e5);
// every bill a shop still has to pay or has paid, newest first
const led = load('shops.ledgers');
export const ledger = (name) => { const l = led.find((x) => x.shop.name === name); return { bills: l.bills.map((b) => ({ no: b.soNumber, on: b.deliveredAt, due: b.dueDate, amt: +b.totalAmount, paid: +b.amountPaid, left: +b.totalAmount - +b.amountPaid, late: b.isOverdue })), pays: l.payments.map((p) => ({ amt: +p.amount, how: p.method, on: p.paidOn, ref: p.reference, by: p.receivedBy.name, hand: p.collectionStatus, for: p.allocations.map((a) => [a.salesOrder.soNumber, +a.amount]) })), returns: l.returns }; };
export const how = { CASH: ['Cash', 'cash'], BKASH: ['bKash', 'phone'], NAGAD: ['Nagad', 'phone'], BANK_TRANSFER: ['Bank transfer', 'box'] };
export const shops = load('shops').map((s) => { const k = s.name === 'Karim Store'; const l = ledger(s.name); const lateAmt = k ? 0 : l.bills.filter((b) => b.late).reduce((a, b) => a + b.left, 0); return { name: s.name, who: s.contactPerson, phone: s.phone, area: s.area, addr: s.address, wh: s.homeWarehouse.code, by: k ? 'Jamal' : s.assignedSr?.name || null, limit: k ? 5000 : +s.creditLimit, days: s.paymentTermsDays, due: k ? 0 : +s.due, extra: +s.balance, lateAmt, late: lateAmt > 0 && (+s.due > 0), old: s.oldestUnpaidDays, active: s.isActive, open: k ? [] : l.bills.filter((b) => b.left > 0) }; }).sort((a, b) => (b.name === 'Karim Store') - (a.name === 'Karim Store'));
export const shop = (n) => shops.find((s) => s.name === n);
export const dhk = shops.filter((s) => s.wh === 'DHK');
export const orders = [{ no: 'SO-5531', shop: 'Karim Store', area: 'Mirpur', wh: 'DHK', status: 'PENDING', amt: 1400, paid: 0, pcs: 20, lines: 1, by: 'Jamal', want: '2026-12-20', at: '2026-12-19T03:30:00Z', pay: 'UNPAID', due: null, done: null, late: false },
  ...load('sales-orders').filter((o) => o.soNumber !== 'SO-5531').map((o) => ({ no: o.soNumber, shop: o.shop.name, area: o.area, wh: o.warehouse.code, status: o.soNumber === 'SO-5603' ? 'CONFIRMED' : o.status, amt: +o.totalAmount, paid: +o.amountPaid, pcs: o.pieces, lines: o.lineCount, by: o.enteredBy.name, want: o.requestedDeliveryDate, at: o.createdAt, pay: o.paymentStatus, due: o.dueDate, done: o.deliveredAt, late: o.isOverdue }))];
export const order = (n) => orders.find((o) => o.no === n);
const det = load('sales-orders.details');
export const items = (n) => (n === 'SO-5531' ? [{ name: 'Mango juice 250 ml', sku: 'MJ-250', qty: 20, price: 70, av: 90 }] : det.find((o) => o.soNumber === n).items.map((x) => ({ name: title(x.product.name), sku: x.product.sku, qty: x.quantityOrdered, price: +x.unitSellingPrice, av: x.available })));
export const invoices = [{ no: 'INV-5531', shop: 'Karim Store', amt: 1400, paid: 1000, left: 400, at: '2026-12-19T10:15:00Z', by: 'Jamal', drove: 'Jamal', lines: 1, rev: 1, days: 15 },
  ...load('invoices').filter((v) => v.invoiceNumber !== 'INV-5531').map((v) => { const o = order(v.salesOrder.soNumber); return { no: v.invoiceNumber, shop: v.shopName, amt: +v.totalAmount, paid: o ? o.paid : +v.paidAmount, left: o ? +v.totalAmount - o.paid : +v.dueAmount, at: v.createdAt, by: v.enteredBy.name, drove: v.deliveredBy?.name, lines: v.lineCount, rev: v.revisionNo, days: v.paymentTermsDays, due: o?.due, late: o?.late, done: o?.done, wh: o?.wh, status: o?.status }; })];
// how much of the credit limit a shop uses
export const used = (s, add = 0) => (s.limit ? Math.min(100, Math.round(((s.due + add) / s.limit) * 100)) : 100);
export const owePill = (s) => (!s.active ? pill('Not used now') : s.late ? pill('Late', 'err') : s.due ? pill('To pay', 'amb') : pill('Paid', 'ok'));
export const p = (sku) => products.find((x) => x.sku === sku);
// A small shop front with the shop's name on the sign. o.goods: SKUs in the window, o.sub: small text on the sign
export const front = (name, w = 460, o = {}) => { const n = 9; const s = 460 / n; const g = o.goods || ['MJ-250', 'OJ-250', 'BS-100', 'TB-300', 'DW-500', 'LD-200']; return `<span class="rel no" style="display:block;width:${w}px;height:${w * 0.8}px"><svg viewBox="0 0 460 368" width="${w}" height="${w * 0.8}" style="display:block">
<rect x="22" y="70" width="416" height="284" rx="6" fill="#fff" stroke="#222" stroke-width="3"/>
<rect x="46" y="176" width="236" height="118" rx="6" fill="#eaf4fb" stroke="#222" stroke-width="3"/><path d="M46 235h236" stroke="#222" stroke-width="3"/>
<rect x="314" y="164" width="92" height="190" rx="6" fill="#ffe3e9" stroke="#222" stroke-width="3"/><rect x="328" y="180" width="64" height="84" rx="4" fill="#fff" stroke="#222" stroke-width="2.500"/><circle cx="392" cy="286" r="5" fill="#222"/>
<rect x="8" y="350" width="444" height="12" rx="6" fill="#222"/>
${Array.from({ length: n }, (_, k) => `<path d="M${k * s} 96h${s}v30a${s / 2} ${s / 2} 0 0 1-${s} 0z" fill="${k % 2 ? '#fff' : '#FF385C'}" stroke="#222" stroke-width="3" stroke-linejoin="round"/>`).join('')}
<rect x="30" y="8" width="400" height="80" rx="12" fill="#222"/></svg>
<span class="abs c ac jc" style="left:${w * 0.07}px;right:${w * 0.07}px;top:${w * 0.02}px;height:${w * 0.17}px;color:#fff"><b class="b7 nw" style="font-size:${w * 0.066}px;line-height:1.1">${name}</b>${o.sub ? `<span style="font-size:${w * 0.03}px;opacity:.8">${o.sub}</span>` : ''}</span>
<span class="abs gr" style="left:${w * 0.115}px;top:${w * 0.392}px;width:${w * 0.485}px;grid-template-columns:repeat(3,1fr);row-gap:${w * 0.018}px;justify-items:center">${g.map((k) => thumb(w * 0.105, k)).join('')}</span></span>`; };
