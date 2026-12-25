import { spec, i, cb, av, ban, btn } from '../../_shell/kit.mjs';
import { f1, f2, f3, f4, ttl, pass, mailF, big } from '../../_shell/auth.mjs';

const link = { q: 'New to StockFlow?', a: 'Start free trial' };
const E = 'shakil@example.com';
const keep = `<div class="r jb"><span class="r g10">${cb(true)}Keep me logged in</span><b class="b6" style="text-decoration:underline;text-underline-offset:3px">Forgot password?</b></div>`;

const v1 = f1(`${ttl('Welcome back', 'Log in to your warehouse.')}<div class="c g16">${mailF(E)}${pass()}${keep}</div>${big('Log in')}`, { ...link, h: 'Every order and every shelf, one login.', s: 'Pick up where you left off, on any computer or phone.' });

const v2 = f2(`${ttl('Log in', '', 'tc')}${ban('amb', 'mail', '<b class="b6">Confirm your email first.</b><br>We sent a link to shakil@example.com when you signed up.', btn('Send again', 'xs'))}<div class="c g16">${mailF(E)}${pass()}</div>${big('Log in')}<div class="tc"><b class="b6" style="text-decoration:underline;text-underline-offset:3px">Forgot password?</b></div>`, { ...link, w: 480, chips: [['shield', 'Your data stays yours', 'Each company is separate', 'left:104px;top:280px'], ['wh', 'Dhaka and Chattogram', 'One login for both', 'right:104px;bottom:270px']] });

const people = [['Shakil', E, 'Owner'], ['Sadia', 'sadia@example.com', 'Manager, Dhaka'], ['Jamal', 'jamal@example.com', 'Staff, Dhaka']];
const v3 = f3(`${ttl('Who is working?', 'People who logged in on this computer.')}<div class="c g10">${people.map(([n, , r], k) => `<div class="r g14" style="padding:12px 14px;border-radius:12px;${k === 0 ? 'box-shadow:0 0 0 2px #222' : 'box-shadow:0 0 0 1px #ddd'}">${av(n, 42)}<span class="c grow"><b class="b6 f15">${n}</b><span class="f13 mut">${r}</span></span>${k === 0 ? i('check', 20) : i('right', 18, 'color:#929292')}</div>`).join('')}</div>${pass('Password for Shakil')}${big('Log in')}<div class="r jb"><b class="b6">${'Use another email'}</b><b class="b6" style="text-decoration:underline;text-underline-offset:3px">Forgot password?</b></div>`, { ...link, w: 420, over: `<div class="abs float r g14" style="left:28px;bottom:28px;background:#fff;border-radius:16px;padding:16px 20px"><span class="ico" style="background:#222;color:#fff">${i('wh', 20)}</span><span class="c"><b class="b6 f15">City Traders, Dhaka</b><span class="f13 mut">Shared computer at the receiving desk</span></span></div>` });

const roles = [['company', 'Owner', 'Approvals, money and every warehouse'], ['dash', 'Manager', 'Orders, stock and your warehouse'], ['scan', 'Warehouse staff', 'Your tasks, ready to scan'], ['factory', 'Supplier', 'Orders waiting for your answer']];
const v4 = f4(`<b class="f22 b7">Log in</b><div class="c g16">${mailF(E)}${pass()}${keep}</div>${big('Log in')}`, { ...link, left: `<div class="c g10"><h1 class="f44 b7">One login, straight to your work</h1><p class="f16 mut">Your role decides the first page you see.</p></div><div class="c">${roles.map(([ic, t, s], k) => `<div class="r g16 ${k ? 'bt' : ''}" style="padding:15px 0">${`<span class="ico" style="background:#fff;box-shadow:0 0 0 1px #ddd">${i(ic, 20)}</span>`}<span class="c"><b class="b6 f15">${t}</b><span class="mut">${s}</span></span></div>`).join('')}</div>` });

export default spec('co-03-log-in', 'CO-03 Log in · everyone', 'One page for owners, managers, staff, suppliers and the platform team.', [
  ['Plain form beside the yard', 'Email, password, keep me logged in. The headline can carry a line about the product or the day.', v1],
  ['With the unconfirmed email message', 'The same short form, drawn with the most common refusal in place: the email is not confirmed yet, with Send again inside the message.', v2],
  ['Pick your name', 'For the shared computer at a receiving desk: choose a name, then type only the password.', v3],
  ['Shows where each role lands', 'The left side explains what each kind of person sees after logging in, so one page can serve four audiences.', v4],
]);
export const doc = {
  shell: 'Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.',
  purpose: 'Let a known person in and send them to the right first page.',
  feeds: { 'POST /auth/sign-in/email': 'Sends `email`, `password`, `rememberMe`. 403 means the email is not confirmed.', 'GET /auth/get-session': 'Checks for a session before showing the form, and reads `activeCompanyId` after login.', 'GET /me': 'Reads `isPlatformAdmin`, `memberships` and `supplierCompanies` to choose the next page.' },
  on: ['Email → `email`, password → `password`, keep me logged in → `rememberMe`', 'After login: Platform Admin → PA-01, supplier → SU-06, one company → the dashboard of the role, more than one → CO-09, none → CO-06', 'Links to CO-04 and CO-01', 'Variation 3 keeps names and emails on the device only. No list of people comes from the server'],
  states: { empty: 'The form, with the cursor in Email.', loading: 'The button shows progress. While the session is checked, the page stays blank for a moment instead of flashing the form.', error: '401: “Email or password is not right”, without saying which. 403: confirm your email, with Send again. 429: how long to wait.', denied: 'A member of a suspended company can log in and then sees the reason (`company.status = SUSPENDED`).', roles: 'Same page for all. Only the page after it differs.' },
  open: [['A session lasts 7 days. Does “Keep me logged in” off end it when the browser closes?', 'yes, that is what `rememberMe: false` does.'], ['Is remembering names on a shared computer acceptable for privacy?', 'drawn as an option, names only and stored on the device.']],
};
