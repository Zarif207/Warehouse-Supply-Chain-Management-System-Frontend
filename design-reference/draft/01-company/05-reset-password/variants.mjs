import { spec, i, av, btn, ban, tl } from '../../_shell/kit.mjs';
import { f1, f2, f3, f4, ttl, pass, strength, big } from '../../_shell/auth.mjs';

const nw = (o) => pass('New password', '••••••••••••••••', o);
const rp = (o) => pass('Type it again', '••••••••••••••••', o);
const rule = (t, ok = 1) => `<span class="r g8 f14 ${ok ? 'ok b5' : 'mut'}">${i(ok ? 'check' : 'minus', 16)}${t}</span>`;
const acct = `<div class="r g12 soft" style="padding:12px 14px">${av('Jamal', 38)}<span class="c grow"><b class="b6">Jamal</b><span class="f13 mut">jamal@example.com</span></span></div>`;
const v1 = f1(`${ttl('Choose a new password', 'At least 12 characters.')}<div class="c g16"><div class="c g8">${nw()}${strength()}</div>${rp({ hint: 'Both match' })}</div>${big('Save and log in')}`, { h: 'A long password beats a clever one.', s: 'Three or four words together are easy to remember and hard to guess.' });
const v2 = f2(`${ttl('New password', 'One field. Press the eye to check it.', 'tc')}<div class="c g12">${pass('New password', 'mango river carton nine', { end: `<span class="ink">${i('eye', 18)}</span>` })}${strength()}<span class="r jb f13"><span class="ok b6">Strong</span><span class="mut">23 characters</span></span></div>${big('Save password')}`, { q: 'Changed your mind?', a: 'Log in', chips: [['lock', '12 characters or more', 'Words are fine', 'left:112px;top:320px'], ['shield', 'This link works once', 'Then it is closed', 'right:120px;bottom:320px']] });
const v3 = f3(`${ttl('Choose a new password')}${acct}<div class="c g16">${nw()}<div class="c g8">${rule('12 characters or more')}${rule('Different from your email')}${rule('Typed the same twice', 0)}</div>${pass('Type it again', '••••••••', { cls: 'lg bad', err: 'The two passwords are different' })}</div>${big('Save and log in')}`, { over: `<div class="abs float" style="left:28px;right:28px;bottom:28px;background:#fff;border-radius:18px;padding:20px 24px"><b class="f16 b7">Shared computer?</b><p class="mut mt4">Do not let the browser remember your password. Turn off “Keep me logged in” too.</p></div>` });
const v4 = f4(`<b class="f22 b7">New password</b><div class="c g16"><div class="c g8">${nw()}${strength()}</div>${rp()}</div>${ban('amb', 'info', 'You will need to log in again on your phone.')}<div class="r g12"><span class="grow">${big('Save password')}</span>${btn('Cancel', 'lg')}</div>`, { left: `<h1 class="f44 b7">Last step, then you are in</h1>${tl([['Email confirmed', 'jamal@example.com'], ['Link opened', 'Just now'], ['Choose a new password', 'At least 12 characters', 'now'], ['Log in', 'Your two tasks are waiting', 'next']])}` });

export default spec('co-05-reset-password', 'CO-05 Reset password · Jamal opened the link', 'The page behind the emailed link.', [
  ['Two fields and a bar', 'New password, the same again, and a strength bar. The dark side gives one piece of advice.', v1],
  ['One field you can read', 'No second field: the eye shows the password instead, with its length counted. Fewer mistakes on a phone keyboard.', v2],
  ['Rules that tick, with an error', 'Shows whose account it is and ticks each rule. Drawn while the two fields still differ.', v3],
  ['Last step of four', 'Shows progress from email to login and warns that other devices need a new login.', v4],
]);
export const doc = {
  shell: 'Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.',
  purpose: 'Choose a new password with the link from the email.',
  feeds: { 'POST /auth/reset-password': 'Sends `newPassword` and the `token` from the link.' },
  on: ['New password → `newPassword`, at least 12 characters', 'The second field is checked on the page only and is never sent', 'After saving: a short success message, then CO-03 with the email filled in'],
  states: { empty: 'Opened without a token: explain that the link is incomplete and offer CO-04.', loading: 'The button shows progress.', error: '400 means the link was used or is too old: explain it and offer a new link. Too short a password shows under the field.', denied: 'Not possible, the token is the permission.', roles: 'None.' },
  open: [['Variation 3 shows the name and email of the account. The reset token does not return them, so ⚠ no endpoint provides this.', 'drawn. Without it, that line goes away.'], ['Does a new password log out other devices? The flow does not say.', 'variation 4 says so, because it is the safer behaviour.']],
};
