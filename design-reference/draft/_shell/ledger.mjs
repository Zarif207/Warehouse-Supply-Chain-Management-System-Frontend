// Stock movements that every stock screen shares, newest first. Times are Dhaka times.
import { i } from './kit.mjs';
export const kinds = { RECEIVE: ['receive', 'Received', '#ecfdf3', '#067647'], PUTAWAY: ['shelf', 'Put on shelf', '#eef4fd', '#2F6FB5'], RELOCATE: ['move', 'Moved', '#eef4fd', '#2F6FB5'], DISPATCH: ['truck', 'Sent to shop', '#fff0f3', '#e00b41'], RETURN_IN: ['back', 'Came back', '#f3ecf8', '#5b2a86'], RETURN_TO_SUPPLIER: ['factory', 'Sent back', '#fffaeb', '#b54708'], TRANSFER_OUT: ['wh', 'To Chattogram', '#f2f2f2', '#222'], TRANSFER_IN: ['wh', 'From Chattogram', '#f2f2f2', '#222'], DISPOSE: ['trash', 'Thrown away', '#fef3f2', '#b42318'], COUNT_ADJUSTMENT: ['count', 'Count corrected', '#f2f2f2', '#222'] };
export const kindIco = (k, s = 36) => `<span class="ico" style="width:${s}px;height:${s}px;border-radius:${Math.round(s / 3.6)}px;background:${kinds[k][2]};color:${kinds[k][3]}">${i(kinds[k][0], Math.round(s * 0.5))}</span>`;
export const kindTag = (k) => `<span class="r g8"><span style="color:${kinds[k][3]};display:flex">${i(kinds[k][0], 17)}</span><span class="b5 nw">${kinds[k][1]}</span></span>`;
const m = (day, time, kind, product, sku, shelf, batch, n, doc, by, why) => ({ day, time, kind, product, sku, shelf, batch, n, doc, by, why });
export const moves = [
  m(19, '3:10 PM', 'RETURN_TO_SUPPLIER', 'Mango juice', 'MJ-250', 'Q-01', 'MJ-2412', -10, 'GRN-236', 'Sadia', 'Damaged'),
  m(19, '11:45 AM', 'PUTAWAY', 'Mango juice', 'MJ-250', 'A-01-03', 'MJ-2412', 90, 'GRN-236', 'Jamal'),
  m(19, '11:45 AM', 'PUTAWAY', 'Mango juice', 'MJ-250', 'RCV', 'MJ-2412', -90, 'GRN-236', 'Jamal'),
  m(19, '11:20 AM', 'RECEIVE', 'Mango juice', 'MJ-250', 'Q-01', 'MJ-2412', 10, 'GRN-236', 'Jamal', 'Damaged'),
  m(19, '11:20 AM', 'RECEIVE', 'Mango juice', 'MJ-250', 'RCV', 'MJ-2412', 90, 'GRN-236', 'Jamal'),
  m(19, '10:21 AM', 'RECEIVE', 'Beauty soap 100 g', 'BS-100', 'RCV', 'BS-2801H', 288, 'GRN-235', 'Nasima'),
  m(19, '10:21 AM', 'RECEIVE', 'Hand wash 200 ml', 'HW-200', 'RCV', 'HW-2712A', 240, 'GRN-235', 'Nasima'),
  m(19, '10:21 AM', 'RECEIVE', 'Coconut hair oil 200 ml', 'HO-200', 'RCV', 'HO-2712E', 203, 'GRN-235', 'Nasima'),
  m(19, '10:21 AM', 'RECEIVE', 'Shampoo 180 ml', 'SH-180', 'RCV', 'SH-2707H', 192, 'GRN-235', 'Nasima'),
  m(19, '10:21 AM', 'RECEIVE', 'Coconut hair oil 200 ml', 'HO-200', 'Q-01', 'HO-2712E', 13, 'GRN-235', 'Nasima', 'Damaged'),
  m(18, '4:20 PM', 'DISPATCH', 'Chocolate milk 200 ml', 'CH-200', 'B-04-01', 'CH200-OP1', -48, 'SO-5601', 'Jamal'),
  m(18, '4:20 PM', 'DISPATCH', 'Beauty soap 100 g', 'BS-100', 'C-04-03', 'BS100-OP2', -48, 'SO-5601', 'Jamal'),
  m(18, '4:20 PM', 'DISPATCH', 'Ball pen, box of 12', 'BP-12', 'C-02-01', '', -24, 'SO-5601', 'Jamal'),
  m(18, '4:20 PM', 'DISPATCH', 'Cumin powder 100 g', 'CU-100', 'B-01-04', 'CU-2711C', -24, 'SO-5601', 'Jamal'),
  m(18, '12:22 PM', 'TRANSFER_OUT', 'Hand wash 200 ml', 'HW-200', 'A-01-01', 'HW-2707H', -24, 'TR-24', 'Sadia'),
  m(18, '12:22 PM', 'TRANSFER_OUT', 'Soybean oil 1 L', 'SO-1L', 'C-01-03', '', -24, 'TR-24', 'Sadia'),
  m(16, '1:37 PM', 'RETURN_IN', 'Orange juice 250 ml', 'OJ-250', 'Q-01', 'OJ250-OP1', 1, 'RET-44', 'Nasima', 'Bottle leaks'),
  m(15, '12:58 PM', 'TRANSFER_IN', 'Instant noodles 62 g', 'IN-62', 'B-01-03', '', 48, 'TR-23', 'Nasima'),
  m(13, '8:00 PM', 'RELOCATE', 'Atta flour 2 kg', 'AF-2K', 'C-04-01', '', 222, 'Moved', 'Jamal', 'Moved to a free shelf'),
  m(11, '8:30 PM', 'COUNT_ADJUSTMENT', 'Drinking water 500 ml', 'DW-500', 'B-02-03', 'DW500-OP2', -2, 'CNT-14', 'Sadia', 'Lost'),
];
export const mj = moves.filter((x) => x.sku === 'MJ-250');
export const sign = (n) => `<b class="b7" style="color:${n > 0 ? '#067647' : '#222'}">${n > 0 ? '+' : '−'}${Math.abs(n)}</b>`;
export const dayName = { 19: 'Today, Saturday 19 December', 18: 'Yesterday, Friday 18 December', 16: 'Wednesday 16 December', 15: 'Tuesday 15 December', 13: 'Sunday 13 December', 11: 'Friday 11 December' };
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const dt = (s) => (s ? `${+s.slice(8, 10)} ${M[+s.slice(5, 7) - 1]} ${s.slice(0, 4)}` : 'No expiry');
