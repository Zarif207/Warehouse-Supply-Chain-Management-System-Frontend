import { av, btn, fld, i, ico, pill, spec, thumb } from '../../_shell/kit.mjs';
import { big, f1, f2, f3, f4, mailF, pass, ttl } from '../../_shell/auth.mjs';
import { ct, orders } from '../../_shell/partners.mjs';

const E = 'orders@fresh-foods.example.com';
const lock = (o) => mailF(E, { cls: 'lg ro', end: `<span class="mut">${i('lock', 16)}</span>`, hint: 'The invitation is for this address only', ...o });
const md = (s = 48) => `<span class="av no" style="width:${s}px;height:${s}px;border-radius:${Math.round(s * 0.26)}px;background:#ebe3f7;color:#460479;font-size:${Math.round(s * 0.36)}px">MD</span>`;

const v1 = f1(`<div class="r g14">${ct(52)}<span class="c"><b class="f18 b7">City Traders</b><span class="mut">wants to send you orders here</span></span></div>${ttl('Log in to say yes', 'You already have a StockFlow login with this address.')}<div class="c g16">${lock()}${pass()}</div>${big('Log in and accept')}<span class="tc f14 mut">No login yet? <b class="b6 ink" style="text-decoration:underline;text-underline-offset:3px">Create one</b></span>`, { h: 'Their orders, your answer.', s: 'See what City Traders wants, promise a day, and follow what they owe you.' });

const v2 = f2(`<div class="r jc g12">${md(64)}<span class="r jc" style="width:36px;height:36px;border-radius:99px;background:#f2f2f2">${i('plus', 18)}</span>${ct(64)}</div>${ttl('Add City Traders?', 'You already supply Meghna Distributors here. City Traders becomes your second company.', 'ac tc')}<div class="soft r g12" style="padding:14px 16px">${av('Rahim', 40)}<span class="c grow" style="min-width:0"><b class="b6">Rahim</b><span class="f13 mut el">${E}</span></span><span class="ok">${i('check', 20)}</span></div><div class="c g10">${big('Yes, add City Traders')}${btn('Use another account', 'lg full')}</div><span class="tc f13 mut">This invitation works until 21 December 2026.</span>`, { chips: [['lock', 'Kept apart', 'No company sees the other', 'left:112px;top:300px'], ['refresh', 'Change with one click', 'Same login for both', 'right:104px;bottom:280px']] });

const po = `<div class="abs float c g14" style="left:28px;right:28px;bottom:28px;background:#fff;border-radius:18px;padding:22px 24px"><div class="r jb"><span class="r g12">${ct(44)}<span class="c"><b class="b7 f17">City Traders</b><span class="mut f13">sends orders like this one</span></span></span>${pill('Example', '')}</div><div class="r g14 bt" style="padding-top:14px">${thumb(48, 'MJ-250')}<span class="c grow"><b class="b7">100 mango juice</b><span class="mut f13">To Dhaka, before noon</span></span><span class="btn sm">No</span><span class="btn sm k">Yes, on 19 December</span></div></div>`;
const v3 = f3(`<div class="c g6"><span class="b6 pri">Invitation for suppliers</span>${ttl('Create your login', 'You do this once, for all your customers.')}</div><div class="c g16">${fld('Your name', 'Rahim', { cls: 'lg', icon: 'user' })}${lock()}${pass('Choose a password', undefined, { hint: 'At least 12 characters' })}</div>${big('Create login and accept')}<p class="f13 mut">Not for you? Close this page. Nothing happens until you accept.</p>`, { q: 'Already have a login?', a: 'Log in', over: po });

const v4 = f4(`<b class="f22 b7">Accept as Fresh Foods</b><div class="c g16">${lock({ hint: '' })}${pass()}</div>${big('Log in and accept')}<div class="r g12 bt" style="padding-top:18px">${i('user', 20)}<span class="grow">First time on StockFlow?</span>${btn('Create a login', 'sm')}</div>`, { left: `<div class="c g14">${ct(60)}<h1 class="f44 b7" style="line-height:1.12">City Traders wants to order from you here</h1></div><div class="c g4">${[['buy', 'You see the orders for you', 'Nothing about their stock or other suppliers'], ['cal', 'You say yes or no', 'With the day you can deliver'], ['cash', 'You see what they owe you', 'Only for goods that arrived in good condition']].map(([ic, a, b], k) => `<div class="r g16 ${k ? 'bt' : ''}" style="padding:16px 0">${ico(ic, '#fff', '#222', 48)}<span class="c"><b class="b7 f16">${a}</b><span class="mut">${b}</span></span></div>`).join('')}</div>` });

export default spec('su-05-accept-portal-invitation', 'SU-05 Accept the invitation · Rahim, Fresh Foods', 'Rahim already supplies another distributor on StockFlow. City Traders becomes the second company.', [
  ['Log in and accept', 'For the usual case here: the address already has a login.', v1],
  ['Already logged in: add a company', 'One question and one button. Shows that both companies stay apart.', v2],
  ['New person', 'Creates the login in one form, with an order at the left as an example of what comes.', v3],
  ['What you get', 'Three plain reasons at the left, login at the right, for someone who has never heard of StockFlow.', v4],
]);
export const doc = {
  shell: 'Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.',
  purpose: 'Connect the login of the supplier with this company.',
  feeds: { 'POST /invitations/lookup': 'Sends `token`. Returns `kind` SUPPLIER, `companyName`, `invitedEmail` and `expiresAt`.', 'POST /invitations/accept': 'Returns `supplierCompanies[]` and `activeCompanyId`.', 'POST /auth/sign-up/email': 'New person: name, the invited email and a password.', 'POST /auth/sign-in/email': 'Existing login.' },
  on: ['After accepting → SU-06 with City Traders open', 'A new person confirms the email first (CO-02)'],
  states: { empty: 'No token: “Open the link from your email again”.', loading: 'Grey company block.', error: '410: “This invitation has ended. Ask City Traders for a new one.” 403: another address is logged in.', denied: 'Only the invited address.', roles: 'A team member who opens a supplier link sees CO-13 rules.' },
  open: [['The page does not know if the address already has a login.', '⚠ the lookup does not say it. Variations 1 and 4 start with login and offer to create one.'], ['The name of the other distributor.', 'Meghna Distributors, one of the companies on the platform. Variation 2 can show it because the person is logged in (`supplierCompanies`).']],
};
