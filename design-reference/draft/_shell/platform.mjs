// The companies on StockFlow, from mock-data/records. City Traders follows the worked example: a trial until 10 January 2027.
import fs from 'node:fs';
import { i, num, app, pill } from './kit.mjs';
const load = (f) => { const d = JSON.parse(fs.readFileSync(new URL(`../../../mock-data/records/${f}.json`, import.meta.url), 'utf8')); return Array.isArray(d) ? d : Object.values(d).find(Array.isArray); };
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const dl = (d, y) => { const x = new Date(d); return `${x.getUTCDate()} ${M[x.getUTCMonth()]}${y ? ` ${x.getUTCFullYear()}` : ''}`; };
export const cos = load('platform.companies').map((c) => { const t = c.name === 'City Traders'; const paidPlan = !t && c.plan ? c.plan.name : null; return { name: c.name, on: c.status === 'ACTIVE', sub: t ? 'TRIAL' : c.subscriptionStatus, plan: paidPlan, price: paidPlan === 'Starter' ? 500 : paidPlan === 'Business' ? 1500 : 0, owner: /^Owner/.test(c.owner.name) ? null : c.owner.name, mail: c.owner.email, wh: c.warehousesUsed, whMax: c.warehousesLimit, us: c.usersUsed, usMax: c.usersLimit, at: t ? '2026-12-11' : c.createdAt.slice(0, 10), trial: t ? '2027-01-10' : c.trialEndsAt.slice(0, 10) }; }).sort((a, b) => (a.at < b.at ? 1 : -1));
export const co = (n) => cos.find((c) => c.name === n);
export const left = (c) => Math.round((new Date(c.trial) - Date.UTC(2026, 11, 19)) / 864e5);
// one state for the admin: what this company is right now
export const kind = (c) => (!c.on ? 'STOP' : c.sub);
export const kinds = { TRIAL: ['On trial', 'blu', '#2F6FB5'], ACTIVE: ['Pays', 'ok', '#0b7a3b'], PAST_DUE: ['Payment late', 'amb', '#d97706'], ENDED: ['Trial over', 'amb', '#9a9a9a'], CANCELLED: ['Cancelled', '', '#9a9a9a'], STOP: ['Suspended', 'err', '#c50000'] };
export const kp = (c) => pill(kinds[kind(c)][0], kinds[kind(c)][1]);
const tint = ['#222', '#460479', '#2F6FB5', '#0b7a3b', '#b0063a', '#8a4b00', '#0f6e7c', '#5b5b5b'];
export const lg = (c, s = 40) => { const k = [...cos].sort((a, b) => (a.name < b.name ? -1 : 1)).indexOf(c); return `<span class="av no" style="width:${s}px;height:${s}px;border-radius:${Math.round(s * 0.26)}px;background:${!c.on ? '#a6a6a6' : c.name === 'City Traders' ? '#222' : tint[(k % 7) + 1]};color:#fff;font-size:${Math.round(s * 0.36)}px">${c.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}</span>`; };
export const admin = (o) => app({ role: 'admin', ...o });
export const planOf = (c) => c.plan || (c.sub === 'TRIAL' ? 'Trial' : 'No plan');
// A little warehouse for each company. The roof has the colour of its state, one door for each warehouse in use.
export const house = (c, w = 150) => { const k = kind(c); const col = kinds[k][2]; const big = c.plan === 'Business' || c.sub === 'TRIAL'; const H = big ? 118 : 96; const off = k === 'STOP' || k === 'ENDED' || k === 'CANCELLED'; const y = 150 - H; return `<svg viewBox="0 0 170 156" width="${w}" height="${(w * 156) / 170}" style="display:block"><path d="M12 ${y + 34}L85 ${y}l73 ${34}z" fill="${col}" stroke="#222" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="${y + 34}" width="130" height="${H - 34}" fill="${off ? '#e6e6e6' : '#fff'}" stroke="#222" stroke-width="3"/>${Array.from({ length: c.wh }, (_, n) => { const x = c.wh > 1 ? 34 + n * 56 : 58; return `<rect x="${x}" y="102" width="46" height="48" fill="${off ? '#cfcfcf' : '#ffe3e9'}" stroke="#222" stroke-width="3"/>${off ? `<path d="M${x} 112h46M${x} 122h46M${x} 132h46M${x} 142h46" stroke="#222" stroke-width="1.5"/>` : `<path d="M${x} 126h46" stroke="#222" stroke-width="2"/>`}`; }).join('')}${big ? [34, 72, 110].map((x) => `<rect x="${x}" y="${y + 46}" width="26" height="14" rx="2" fill="${off ? '#bdbdbd' : '#ffe08a'}" stroke="#222" stroke-width="2"/>`).join('') : ''}</svg>`; };
// every sign-up on a line from 1 August to today: x in percent
export const xs = (d) => ((new Date(d) - Date.UTC(2026, 6, 27)) / (Date.UTC(2026, 11, 22) - Date.UTC(2026, 6, 27))) * 100;
void i; void num;
