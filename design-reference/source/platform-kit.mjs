// The frame and drawings shared by every platform owner screen. Figures are the demo database's on
// 27 December 2026.
import { truck } from './receive-window-kit.mjs';
export { truck };

export const PINK = '#ff385c', SOFT = '#fdecf0', ROSE = '#c01240', INK = '#222', MUTED = '#6a6a6a', TONE = '#e8274d';
export const fonts = 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap';

export const companies = [
  { name: 'City Traders', short: 'CT', owner: 'Karim Ahmed', email: 'owner@example.com', houses: 2, people: 6 },
  { name: 'Meghna Distributors', short: 'MD', owner: 'Ruma Begum', email: 'owner2@example.com', houses: 2, people: 2 },
  { name: 'Dhaka Fresh Foods', short: 'DF', owner: 'Flow Tester', email: 'flow1798304835055@example.com', houses: 1, people: 2 },
];
export const plans = [
  { name: 'Starter', price: '500', houses: 1, people: 5, used: 0 },
  { name: 'Business', price: '1,500', houses: 5, people: 30, used: 0 },
];
export const reports = [
  { title: 'Invoice does not print', by: 'Nadia Rahman', company: 'City Traders', page: '/invoices', day: '27 Dec', state: 'Open', text: 'The print window stays empty on the warehouse computer.' },
  { title: 'Scanner reads the carton twice', by: 'Rana Hossain', company: 'City Traders', page: '/receiving', day: '26 Dec', state: 'In progress', text: 'Every carton of mango juice is counted two times.' },
  { title: 'How do I move stock to the new store?', by: 'Ruma Begum', company: 'Meghna Distributors', page: '/transfers', day: '25 Dec', state: 'Answered', text: 'We rented a new store in Khatunganj.' },
];
export const services = ['API', 'Database', 'Email'];

const icons = {
  Dashboard: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  Companies: 'M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M16 9h4v12M3 21h18M8 7h4M8 11h4M8 15h4',
  Plans: 'M3 12V4a1 1 0 011-1h8l9 9-9 9zM8 8h.01',
  Subscriptions: 'M3 6h18v13H3zM3 10h18M7 15h4',
  'Problem reports': 'M4 4h16v13H9l-5 4zM12 8v3M12 14h.01',
  System: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
};
const icon = (name) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const logo = truck(46, { a: PINK, b: INK, wheel: INK });

export const btn = (label, kind = '') => `<span class="btn ${kind}">${label}</span>`;
export const pill = (text, tone = '') => `<span class="pill ${tone}">${text}</span>`;
export const stateTone = { Open: 'pink', 'In progress': 'warn', Answered: '', Solved: 'ok' };
export const card = (title, body, { line = '', right = '', cls = '', style = '' } = {}) =>
  `<section class="card ${cls}" style="${style}">${title ? `<header class="ch"><div><h2>${title}</h2>${line ? `<p>${line}</p>` : ''}</div>${right}</header>` : ''}${body}</section>`;
export const avatar = (text, size = 36) => `<i class="av" style="width:${size}px;height:${size}px">${text}</i>`;

// A small warehouse: `used` of `total` doors are open in pink.
export const depot = (used, total = 5, w = 180) => {
  const gap = 6, door = (132 - gap * (total - 1)) / total;
  return `<svg width="${w}" height="${(w * 100) / 180}" viewBox="0 0 180 100"><path d="M6 36L90 2l84 34v10H6z" fill="${PINK}"/><rect x="18" y="44" width="144" height="52" fill="${SOFT}"/>${Array.from({ length: total }, (_, i) => {
    const x = 24 + i * (door + gap), on = i < used;
    return `<rect x="${x}" y="56" width="${door}" height="40" rx="2" fill="${on ? PINK : '#dddddd'}"/>${[65, 74, 83].map((y) => `<path d="M${x + 3} ${y}h${door - 6}" stroke="#fff" stroke-width="2"/>`).join('')}`;
  }).join('')}<rect x="0" y="96" width="180" height="4" rx="2" fill="#e6e6e6"/></svg>`;
};
export const person = (on, size = 14, color = PINK) => `<svg width="${size}" height="${size}" viewBox="0 0 16 16"><circle cx="8" cy="4.5" r="3" fill="${on ? color : '#dddddd'}"/><path d="M2 15c0-4 2.7-6 6-6s6 2 6 6z" fill="${on ? color : '#dddddd'}"/></svg>`;
export const people = (used, total, size = 13) => `<div style="display:flex;flex-wrap:wrap;gap:3px">${Array.from({ length: total }, (_, i) => person(i < used, size)).join('')}</div>`;
export const road = (h = 26) => `<div style="height:${h}px;background:${INK};position:relative"><i style="position:absolute;left:0;right:0;top:${h / 2 - 1.5}px;height:3px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)"></i></div>`;
// The window of a user's screen with the reported page marked.
export const screen = (page, w = 420, h = 230) => `<div class="win" style="width:${w}px;height:${h}px"><div class="wt"><i style="background:${PINK}"></i><i></i><i></i><span>${page}</span></div><div class="wb"><div class="wl"><b style="background:${SOFT}"></b><b></b><b></b><b></b></div><div class="wm"><b style="width:55%"></b><em></em><div><b></b><b></b><b></b></div></div></div></div>`;

const nav = ['Dashboard', 'Companies', 'Plans', 'Subscriptions', 'Problem reports', 'System'];
export const shell = ({ active, title = '', line = '', actions = '', body, overlay = '' }) => `<div class="app"><aside class="side">
<div class="brand">${logo}<div><b>StockFlow</b><span>Platform owner</span></div></div>
${nav.map((n) => `<div class="ni${n === active ? ' on' : ''}">${icon(n)}<span>${n}</span>${n === 'Problem reports' ? '<em>1</em>' : ''}</div>`).join('')}
<div class="me">${avatar('PO', 36)}<div><b>Platform Owner</b><span>Platform owner</span></div></div></aside>
<main><header class="bar"><div>${title ? `<h1>${title}</h1>` : ''}${line ? `<p>${line}</p>` : ''}</div><div class="acts">${actions}${btn('Log out')}</div></header>
<div class="body">${body}</div></main>${overlay}</div>`;

export const base = `body{font-family:Roboto,sans-serif;color:${INK};background:#f7f7f7;font-size:14px;line-height:1.43}svg{display:block;flex:none}
h1,h2,h3,p{margin:0}h1{font-size:20px;font-weight:600}h2{font-size:18px;font-weight:600}h3{font-size:16px;font-weight:600}
i,em{font-style:normal}b{font-weight:600}
.app{position:relative;display:flex;width:1440px;height:900px;overflow:hidden}
.side{width:252px;flex:none;background:#fff;border-right:1px solid #ddd;display:flex;flex-direction:column;gap:4px;padding:12px 14px}
.brand{display:flex;gap:10px;align-items:center;padding:4px 4px 14px}.brand b,.me b{display:block;font-size:14px}.brand span,.me span{display:block;font-size:12px;color:${MUTED}}
.ni{display:flex;align-items:center;gap:10px;height:40px;padding:0 10px;border-radius:8px}.ni span{flex:1}.ni.on{background:${PINK};color:#fff;font-weight:600}
.ni em{display:flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:10px;background:${PINK};color:#fff;font-size:11px;font-weight:600}.ni.on em{background:#fff;color:${ROSE}}
.me{margin-top:auto;display:flex;gap:10px;align-items:center;border-top:1px solid #ebebeb;padding-top:12px}
.av{display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;background:${SOFT};color:${ROSE};font-size:12px;font-weight:600}
main{flex:1;min-width:0;display:flex;flex-direction:column}
.bar{display:flex;align-items:center;justify-content:space-between;height:64px;flex:none;padding:0 32px;background:#fff;border-bottom:1px solid #ddd}
.bar p{font-size:13px;color:${MUTED}}.acts{display:flex;gap:12px}
.body{flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;padding:20px 32px}
.card{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);padding:20px}
.ch{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}.ch p,.mu{color:${MUTED};font-size:13px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:38px;padding:0 20px;border-radius:19px;border:1px solid #ddd;background:#fff;font-weight:500;font-size:14px;color:${INK};white-space:nowrap}
.btn.p{background:${PINK};border-color:${PINK};color:#fff;font-weight:600}.btn.sm{height:32px;padding:0 14px;font-size:13px}.btn.w{background:#fff;border-color:#fff;color:${ROSE};font-weight:600}
.pill{display:inline-block;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600;background:#f2f2f2;color:${INK}}.pill.pink{background:${SOFT};color:${ROSE}}.pill.ok{background:#e8f7ee;color:#0f7a4a}.pill.warn{background:#fff4e0;color:#8a5300}
.row{display:flex;align-items:center;gap:12px}.sb{justify-content:space-between}.col{display:flex;flex-direction:column}
.line{border-top:1px solid #ebebeb}
.big{font-size:44px;line-height:1;font-weight:700}.fact{font-size:20px;font-weight:600}
.banner{background:${PINK};color:#fff;border-radius:14px;overflow:hidden}
table{width:100%;border-collapse:collapse}th{text-align:left;font-weight:500;font-size:13px;color:${MUTED};padding:0 8px 8px}td{padding:11px 8px;border-top:1px solid #ebebeb}
.win{background:#fff;border-radius:12px;box-shadow:0 1px 8px rgba(0,0,0,.08);overflow:hidden;color:${INK}}.wt{display:flex;align-items:center;gap:7px;height:36px;padding:0 12px;border-bottom:1px solid #ebebeb}
.wt i{width:8px;height:8px;border-radius:4px;background:#ddd}.wt span{margin-left:8px;background:#f5f5f5;border-radius:6px;padding:2px 10px;font-size:12px;color:${MUTED}}
.wb{display:flex;gap:12px;padding:12px;height:calc(100% - 36px)}.wl{width:26%;display:flex;flex-direction:column;gap:8px}.wl b,.wm b{display:block;height:11px;border-radius:5px;background:#f0f0f0}
.wm{flex:1;display:flex;flex-direction:column;gap:8px}.wm em{flex:1;border-radius:8px;background:${SOFT}}.wm>div{display:flex;gap:8px}.wm>div b{flex:1;height:28px}
`;
