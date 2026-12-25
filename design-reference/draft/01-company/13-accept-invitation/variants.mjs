import { spec, i, btn, fld, av, ico, kv, tl, ban } from '../../_shell/kit.mjs';
import { f1, f2, f3, f4, ttl, pass, mailF, big } from '../../_shell/auth.mjs';

const E = 'sadia@example.com';
const lock = (o) => mailF(E, { cls: 'lg ro', end: `<span class="mut">${i('lock', 16)}</span>`, hint: 'The invitation is for this address only', ...o });
const nm = (o) => fld('Your name', 'Sadia', { cls: 'lg', icon: 'user', ...o });
const co = (s = 52) => `<span class="av" style="width:${s}px;height:${s}px;border-radius:14px;background:#222;color:#fff;font-size:${s * 0.36}px">CT</span>`;

const v1 = f1(`<div class="r g14">${co()}<span class="c"><b class="f18 b7">City Traders</b><span class="mut">invited you to join</span></span></div>${ttl('Create your login to join', 'You do this once.')}<div class="c g16">${lock()}${nm()}${pass('Choose a password', undefined, { hint: 'At least 12 characters' })}</div>${big('Join City Traders')}`, { q: 'Already have a login?', a: 'Log in', h: 'Your team is already here.', s: 'You see your own warehouse, your orders and your tasks.' });

const v2 = f2(`<div class="c ac tc g14">${co(72)}${ttl('Join City Traders?', 'You were invited to work with them on StockFlow.', 'ac')}</div><div class="soft r g12" style="padding:14px 16px">${av('Sadia', 40)}<span class="c grow"><b class="b6">Sadia</b><span class="f13 mut">Logged in as ${E}</span></span><span class="ok">${i('check', 20)}</span></div><div class="c g10">${big('Accept and open City Traders')}${btn('Use another account', 'lg full')}</div><span class="tc f13 mut">This invitation works until 26 December 2026.</span>`, { chips: [['shield', 'Only your warehouse', 'You see what you need', 'left:112px;top:300px'], ['company', 'Work for two companies?', 'One login is enough', 'right:104px;bottom:280px']] });

const v3 = f3(`<div class="c g6"><span class="b6 pri">Invitation</span>${ttl('Welcome to City Traders')}</div><div class="line c" style="padding:4px 18px">${[['Invited address', E], ['Works until', '26 December 2026'], ['You will need', 'A password']].map(([a, b], k) => `<div class="${k ? 'bt' : ''}" style="padding:14px 0">${kv(a, b)}</div>`).join('')}</div><div class="c g12">${big('I am new here')}${btn('I already have a login', 'lg full')}</div><p class="f13 mut">Not for you? Close this page. Nothing happens until you accept.</p>`, { over: `<div class="abs float r g14" style="left:28px;right:28px;bottom:28px;background:#fff;border-radius:18px;padding:20px 22px">${co(48)}<span class="c grow"><b class="b7 f18">City Traders</b><span class="mut">Wholesale warehouse, Dhaka and Chattogram</span></span></div>`.replace('<span class="mut">Wholesale warehouse, Dhaka and Chattogram</span>', '<span class="mut">is waiting for you</span>') });

const v4 = f4(`${ban('err', 'user', `<b class="b6">You are logged in as jamal@example.com.</b><br>This invitation is for ${E}.`)}<b class="f22 b7">Log in with the invited email</b><div class="c g16">${lock({ hint: '' })}${pass()}</div>${big('Log in and join')}<div class="r g12 bt" style="padding-top:18px">${ico('mail')}<span class="c grow"><b class="b6">Is the address wrong?</b><span class="f13 mut">Ask the owner to invite the right one.</span></span></div>`, { left: `<div class="c g14">${co(60)}<h1 class="f44 b7">City Traders invited you</h1></div>${tl([['Open the invitation', 'Done'], ['Log in or create a login', `With ${E}`, 'now'], ['Join the company', 'Your access is ready', 'next'], ['Start working', 'You land on your own dashboard', 'next']])}` });

export default spec('co-13-accept-invitation', 'CO-13 Accept an invitation · Sadia opens the link', 'The link gives the company name, the invited email and the end date. Nothing else.', [
  ['New person: join in one form', 'Email is fixed, so a new person types only a name and a password. Joining follows the email confirmation.', v1],
  ['Already logged in: one button', 'For someone who has a login and is logged in with the right address. One question, one button.', v2],
  ['Ask first, then split', 'Shows the invitation as a small card and asks “new here, or already have a login?” before any field.', v3],
  ['Wrong account, solved in place', 'Drawn when another person is logged in on the same computer. Says which address is needed and lets them log in here.', v4],
]);
export const doc = {
  shell: 'Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.',
  purpose: 'Join the company with the invited email address.',
  feeds: { 'POST /invitations/lookup': 'Sends `token`. Returns `kind`, `companyName`, `invitedEmail`, `expiresAt`.', 'POST /invitations/accept': 'Sends `token` for the logged-in person. Returns the memberships and `activeCompanyId`.', 'POST /auth/sign-up/email': 'A new person: `name`, the invited `email`, `password`.', 'POST /auth/sign-in/email': 'Someone who already has a login.' },
  on: ['Company: `companyName`', 'Fixed email: `invitedEmail`', 'End of the link: `expiresAt`', 'A new person confirms the email (CO-02) and then returns here to accept', 'After accepting: the dashboard of the role'],
  states: { empty: 'No token in the address: “Open the link from your email again”.', loading: 'The company block is grey while the link is looked up.', error: '404: the link is not valid. 410: it has ended or was used; ask the owner to send a new one. 403: a different email is logged in (variation 4).', denied: 'Only the invited email can accept.', roles: '`kind = SUPPLIER` shows the supplier version, SU-05.' },
  open: [['The lookup does not return the role or the warehouse, so a person cannot see what they will be before accepting. ⚠ no endpoint.', 'left both out.'], ['A new person has to confirm the email before accepting, although the link already proves the address.', 'followed AUTH-2: the email is confirmed first.']],
};
