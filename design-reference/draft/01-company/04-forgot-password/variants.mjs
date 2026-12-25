import { spec, i, btn, ico, tl, ban } from '../../_shell/kit.mjs';
import { f1, f2, f3, f4, ttl, mailF, big } from '../../_shell/auth.mjs';

const back = { q: 'Remember it?', a: 'Log in' };
const E = 'jamal@example.com';
const v1 = f1(`${ttl('Forgot your password?', 'Type your email. We send a link to choose a new one.')}${mailF(E, { cls: 'lg foc' })}<div class="c g12">${big('Send the link')}${btn('Back to log in', 'lg full q', 'left')}</div>`, { ...back, h: 'Back to work in a minute.', s: 'Your tasks, orders and stock stay exactly as you left them.' });
const v2 = f2(`<div class="c ac tc g16"><span class="av" style="width:68px;height:68px;background:#222;color:#fff">${i('lock', 30)}</span>${ttl('Reset your password', 'We email a link that works once.', 'ac')}</div>${mailF(E)}${big('Send the link')}${ban('inf', 'info', 'You will see the same answer for any address, so nobody can find out who has an account.')}`, { ...back, chips: [['mail', 'A link, not a code', 'Open it on any device', 'left:112px;top:300px'], ['shield', 'Works once', 'Older links stop working', 'right:116px;bottom:290px']] });
const v3 = f3(`<div class="c g20"><span class="r g10 ok b6">${i('check', 18)}Link sent</span>${ttl('Now open your email', `If <b class="ink b6">${E}</b> has an account, a link is on its way.`)}</div><div class="c">${[['mail', 'Open the email from StockFlow', 'Look in spam if it is not there'], ['lock', 'Choose a new password', 'At least 12 characters'], ['home', 'Log in again', 'Your work is where you left it']].map(([ic, a, b], k) => `<div class="r g14 ${k ? 'bt' : ''}" style="padding:15px 0">${ico(ic, '#fff0f3', '#FF385C')}<span class="c"><b class="b6 f15">${a}</b><span class="mut f14">${b}</span></span></div>`).join('')}</div><div class="c g12">${big('Open my email')}${btn('Send again in 0:42', 'lg full off')}</div>`, { ...back, over: '' });
const v4 = f4(`<b class="f22 b7">Send me a reset link</b>${mailF(E, { hint: 'The email your owner invited, or the one you signed up with' })}${big('Send the link')}<div class="r g12 bt" style="padding-top:18px">${ico('phone')}<span class="c grow"><b class="b6">No access to this email?</b><span class="f13 mut">Ask your owner to invite your new address.</span></span></div>`, { ...back, left: `<h1 class="f44 b7">Three short steps back in</h1>${tl([['Tell us your email', '', 'now'], ['Open the link', 'It works once', 'next'], ['Choose a new password', 'Then log in', 'next']])}` });

export default spec('co-04-forgot-password', 'CO-04 Forgot password · Jamal cannot log in', 'One field, one email.', [
  ['One field beside the yard', 'The question, the field, the button and the way back. Nothing else.', v1],
  ['Explains the privacy rule', 'A centred card that says why the answer never tells whether an account exists.', v2],
  ['The answer after sending', 'Drawn at the moment after the button: the same page turns into a three-step guide and a resend button.', v3],
  ['With help for a lost mailbox', 'Shows the three steps on the left and, under the form, what to do when the email address itself is gone.', v4],
]);
export const doc = {
  shell: 'Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.',
  purpose: 'Get a link by email to choose a new password.',
  feeds: { 'POST /auth/request-password-reset': 'Sends `email` and `redirectTo`. Returns `status` and a `message`, the same for known and unknown addresses.' },
  on: ['Email → `email`, carried over from the login page when it was typed there', 'The answer after sending replaces the form on the same page', 'Resend with a pause, because the server limits tries (429)', 'Back to CO-03'],
  states: { empty: 'The form, with the cursor in Email.', loading: 'The button shows progress.', error: 'An invalid address shows under the field. 429 says how long to wait. The page never says that an address is unknown.', denied: 'Not possible, the page is public.', roles: 'None.' },
  open: [['How long does the reset link work? The flow does not say.', 'the page says “works once” and gives no time.'], ['A person who lost their mailbox has no path in the flows.', 'told them to ask the owner for a new invitation. An owner in that position must write to support.']],
};
