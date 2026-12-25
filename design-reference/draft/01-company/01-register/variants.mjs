import { spec, i, fld, tl } from '../../_shell/kit.mjs';
import { f1, f2, f3, f4, ttl, strength, pass, mailF, big } from '../../_shell/auth.mjs';

const link = { q: 'Already have an account?', a: 'Log in' };
const name = (o) => fld('Your name', 'Shakil', { cls: 'lg', icon: 'user', ...o });
const mail = (o) => mailF('shakil@example.com', o);
const terms = '<p class="f13 mut">By signing up you agree to the <u>Terms</u> and the <u>Privacy policy</u>.</p>';
const pwd = (hint) => `<div class="c g8">${pass()}${strength()}<span class="hint">${hint}</span></div>`;

const v1 = f1(`${ttl('Start your free trial', '30 days free. No card needed.')}<div class="c g16">${name()}${mail()}${pwd('14 characters. Good, 12 is the minimum.')}</div><div class="c g14">${big('Create my account')}${terms}</div>`, { ...link, h: 'From supplier to doorstep, every case in sight.', s: 'Buying, stock, deliveries and shop dues in one place.' });

const v2 = f2(`${ttl('Create your account', 'Then name your company and add a warehouse.', 'tc ac')}<div class="c g16">${name()}${mail()}${pwd('At least 12 characters')}</div>${big('Start free trial')}<div class="tc">${terms}</div>`, { ...link, chips: [['truck', 'PO-1071 is on its way', '100 pieces from Fresh Foods', 'left:86px;top:190px'], ['box', '90 bottles on the shelf', 'Mango juice, Dhaka', 'left:118px;bottom:190px'], ['shop', 'Karim Store ordered 20', 'BDT 1,400', 'right:96px;top:268px'], ['cash', 'BDT 1,000 received', 'BDT 400 still due', 'right:124px;bottom:150px']] });

const v3 = f3(`${ttl('Know your stock from day one', 'Your trial is free for 30 days.')}<div class="c g16">${name()}${mail()}${pass()}<div class="soft c g8" style="padding:14px 16px">${['12 characters or more', 'Not your name or email'].map((t) => `<span class="r g8 f14 ok b5">${i('check', 16)}${t}</span>`).join('')}</div></div>${big('Create my account')}`, { ...link, over: `<div class="abs float" style="left:28px;right:28px;bottom:28px;background:#fff;border-radius:18px;padding:22px 24px"><p class="f24 b7">Order, receive, sell and collect. One record of every piece.</p><p class="mut mt8">For wholesalers with one warehouse or many</p></div>` });

const v4 = f4(`<b class="f22 b7">Create your account</b><div class="c g16">${name()}${mail()}${pwd('At least 12 characters')}</div>${big('Continue')}${terms}`, { ...link, left: `<div class="c g10"><span class="b6 pri">Free for 30 days</span><h1 class="f44 b7">Running in about ten minutes</h1></div>${tl([['Create your account', 'Name, email and password', 'now'], ['Confirm your email', 'We send one link', 'next'], ['Name your company', 'Your trial starts here', 'next'], ['Add your first warehouse', 'Zones, racks and shelves', 'next'], ['Invite your team', 'A manager and warehouse staff', 'next']])}` });

export default spec('co-01-register', 'CO-01 Sign up · a future owner', 'Name, email and password. The company comes after the email is confirmed.', [
  ['Form beside the yard', 'A plain form on white; the isometric yard from the home page fills the dark side with the product promise.', v1],
  ['Card on the dotted dark', 'One centred card. Four floating chips tell the whole business story from order to payment without a line of marketing copy.', v2],
  ['Warehouse picture and live rules', 'The warehouse picture leads. Password rules tick off as they are met instead of a strength bar.', v3],
  ['The five steps first', 'The left side shows what happens after this form, so the person knows how long setup takes before typing.', v4],
]);
export const doc = {
  shell: 'Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.',
  purpose: 'Create a personal login so the person can start a company and its free trial.',
  feeds: { 'POST /auth/sign-up/email': 'Sends `name`, `email`, `password` and a `callbackURL`. Creates the user and sends the verification email.' },
  on: ['Name → `name`, because emails and records show it', 'Email → `email`', 'Password → `password`, at least 12 characters, checked on the page and by the server (AUTH-1)', 'Submit, terms, and a link to log in', 'Company name is **not** asked here. It is asked once, in CO-06'],
  states: { empty: 'The form itself, with the cursor in Name.', loading: 'The button shows progress and cannot be pressed twice.', error: '422 shows the message under its field. An email that is already used returns the same success, so the next page also offers log in and reset. 429 says how long to wait.', denied: 'Not possible. A person who is already logged in goes to their dashboard.', roles: 'None. An invited person arrives through CO-13 with the email already filled in.' },
  open: [['Today’s register page asks for a company name that nothing saves, and not for the person’s name, which the API needs.', 'asked for the name and left the company to CO-06.'], ['Google sign-in is planned for later (P1) and is not in the contract.', 'not drawn.']],
};
