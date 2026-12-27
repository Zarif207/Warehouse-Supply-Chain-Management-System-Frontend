# 53 — platform-dashboard: variant 1 "The company street"

Locked 2026-12-27. Pixel target: `reference/platform-dashboard-1.png` (1440×900). Source: `source/platform-dashboard-variants.mjs` → variant 1.
Owner's words: "Owner ticked this one on the sheet, 27 December"

## Where it goes
Edit `src/modules/platform/dashboard/PlatformDashboardHomeLayout.tsx` and its `sections/`. Do not change `platform-shell/`: the frame is already built.

## Content
Figures and rows from the queries the platform pages already use: companies, plans, problem reports, service health. One building per company, its doors showing warehouses in use out of the limit.

## Behaviour and states
"View all" opens Companies; "Answer" opens that report. Skeleton in the same shape while loading. No waiting report: the card says nothing is waiting and has no button. No motion.

## Responsive
Below 1024px the four figures sit two by two, the street shows fewer buildings per row, and the table and waiting card stack.

## Acceptance
- [ ] Matches `reference/platform-dashboard-1.png` side by side at 1440px (spacing, sizes, colours within ±2px).
- [ ] Uses the project's tokens from `brand.md`, not new hard-coded colours where a token exists.
- [ ] Typecheck and lint pass.

<!-- exact -->
## Exact markup and CSS (from the source, translate to the project's stack)

```html
<div class="app"><aside class="side">
<div class="brand"><svg  width="46" height="25.57758620689655" viewBox="0 9 232 129" ><defs><clipPath id="t2c"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105H-5V-5z"/></clipPath><mask id="t2m" maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150"><rect width="232" height="150" fill="#fff"/><g fill="none" stroke="#000"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105" transform="translate(0 10)" stroke-width="9"/><path d="M-5 43.5H162M-5 76.5H162" stroke-width="5"/></g><path d="M178 50H191.5L206 72H178z" fill="#000"/><circle cx="40" cy="118" r="19"/><circle cx="194" cy="118" r="19"/></mask></defs><g mask="url(#t2m)"><g transform="translate(0 10)"><rect width="158" height="100" rx="12" fill="#222"/><rect width="158" height="100" rx="12" clip-path="url(#t2c)" fill="#ff385c"/></g><path d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="#ff385c"/></g><g fill="none" stroke="#222" stroke-width="9"><circle cx="40" cy="118" r="11"/><circle cx="194" cy="118" r="11"/></g></svg><div><b>StockFlow</b><span>Platform owner</span></div></div>
<div class="ni on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z"/></svg><span>Dashboard</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M16 9h4v12M3 21h18M8 7h4M8 11h4M8 15h4"/></svg><span>Companies</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4a1 1 0 011-1h8l9 9-9 9zM8 8h.01"/></svg><span>Plans</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18v13H3zM3 10h18M7 15h4"/></svg><span>Subscriptions</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v13H9l-5 4zM12 8v3M12 14h.01"/></svg><span>Problem reports</span><em>1</em></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01"/></svg><span>System</span></div>
<div class="me"><i class="av" style="width:36px;height:36px">PO</i><div><b>Platform Owner</b><span>Platform owner</span></div></div></aside>
<main><header class="bar"><div><h1>Good afternoon, Platform</h1><p>Sunday 27 December</p></div><div class="acts"><span class="btn ">Log out</span></div></header>
<div class="body"><section class="card" style="padding:0;overflow:hidden">
<div class="banner" style="border-radius:0;padding:22px 28px 0"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px"><div><p style="font-weight:600">Companies</p><p class="big" style="margin-top:6px">3</p><p style="font-size:13px;margin-top:4px">0 suspended</p></div><div><p style="font-weight:600">On free trial</p><p class="big" style="margin-top:6px">3</p><p style="font-size:13px;margin-top:4px">First ends 25 Jan</p></div><div><p style="font-weight:600">Paying</p><p class="big" style="margin-top:6px">0</p><p style="font-size:13px;margin-top:4px">Starter 0, Business 0</p></div><div><p style="font-weight:600">Problems waiting</p><p class="big" style="margin-top:6px">1</p><p style="font-size:13px;margin-top:4px">Sent today</p></div></div>
<div class="row sb" style="align-items:flex-end;margin-top:18px"><div style="width:30px;height:66px;position:relative"><i style="position:absolute;bottom:0;left:13px;width:4px;height:30px;background:#222"></i><i style="position:absolute;top:0;left:0;width:30px;height:42px;border-radius:15px;background:#e8274d"></i></div><div class="col" style="align-items:center;gap:6px"><span style="background:#fff;color:#222;border-radius:6px;padding:4px 12px;font-weight:600;font-size:13px">City Traders</span>
<svg width="190" height="92" viewBox="0 0 190 92"><path d="M0 34L95 0l95 34v10H0z" fill="#222"/><rect x="12" y="42" width="166" height="50" fill="#fff"/><rect x="22" y="54" width="22" height="38" rx="2" fill="#ff385c"/><rect x="53" y="54" width="22" height="38" rx="2" fill="#ff385c"/><rect x="84" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/><rect x="115" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/><rect x="146" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/></svg></div><svg  width="120" height="66.72413793103448" viewBox="0 9 232 129" ><defs><clipPath id="t3c"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105H-5V-5z"/></clipPath><mask id="t3m" maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150"><rect width="232" height="150" fill="#fff"/><g fill="none" stroke="#000"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105" transform="translate(0 10)" stroke-width="9"/><path d="M-5 43.5H162M-5 76.5H162" stroke-width="5"/></g><path d="M178 50H191.5L206 72H178z" fill="#000"/><circle cx="40" cy="118" r="19"/><circle cx="194" cy="118" r="19"/></mask></defs><g mask="url(#t3m)"><g transform="translate(0 10)"><rect width="158" height="100" rx="12" fill="#222"/><rect width="158" height="100" rx="12" clip-path="url(#t3c)" fill="#fff"/></g><path d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="#fff"/></g><g fill="none" stroke="#222" stroke-width="9"><circle cx="40" cy="118" r="11"/><circle cx="194" cy="118" r="11"/></g></svg><div class="col" style="align-items:center;gap:6px"><span style="background:#fff;color:#222;border-radius:6px;padding:4px 12px;font-weight:600;font-size:13px">Meghna Distributors</span>
<svg width="190" height="92" viewBox="0 0 190 92"><path d="M0 34L95 0l95 34v10H0z" fill="#222"/><rect x="12" y="42" width="166" height="50" fill="#fff"/><rect x="22" y="54" width="22" height="38" rx="2" fill="#ff385c"/><rect x="53" y="54" width="22" height="38" rx="2" fill="#ff385c"/><rect x="84" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/><rect x="115" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/><rect x="146" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/></svg></div><div style="width:30px;height:66px;position:relative"><i style="position:absolute;bottom:0;left:13px;width:4px;height:30px;background:#222"></i><i style="position:absolute;top:0;left:0;width:30px;height:42px;border-radius:15px;background:#e8274d"></i></div><div class="col" style="align-items:center;gap:6px"><span style="background:#fff;color:#222;border-radius:6px;padding:4px 12px;font-weight:600;font-size:13px">Dhaka Fresh Foods</span>
<svg width="190" height="92" viewBox="0 0 190 92"><path d="M0 34L95 0l95 34v10H0z" fill="#222"/><rect x="12" y="42" width="166" height="50" fill="#fff"/><rect x="22" y="54" width="22" height="38" rx="2" fill="#ff385c"/><rect x="53" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/><rect x="84" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/><rect x="115" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/><rect x="146" y="54" width="22" height="38" rx="2" fill="#e4e4e4"/></svg></div><div style="width:30px;height:66px;position:relative"><i style="position:absolute;bottom:0;left:13px;width:4px;height:30px;background:#222"></i><i style="position:absolute;top:0;left:0;width:30px;height:42px;border-radius:15px;background:#e8274d"></i></div></div></div><div style="height:28px;background:#222;position:relative"><i style="position:absolute;left:0;right:0;top:12.5px;height:3px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)"></i></div>
<div style="display:flex"><div class="row" style="flex:1;padding:14px 20px"><i style="width:10px;height:44px;border-radius:5px;background:#ff385c"></i><div><p class="mu">To answer</p><p class="fact">1 report</p><p class="mu">Invoice does not print</p></div></div><div class="row" style="flex:1;padding:14px 20px"><i style="width:10px;height:44px;border-radius:5px;background:#e4e4e4"></i><div><p class="mu">Trials ending first</p><p class="fact">29 days left</p><p class="mu">3 companies on 25 Jan</p></div></div><div class="row" style="flex:1;padding:14px 20px"><i style="width:10px;height:44px;border-radius:5px;background:#e4e4e4"></i><div><p class="mu">Services</p><p class="fact">All working</p><p class="mu">API, database, email</p></div></div></div></section>
<div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;flex:1;min-height:0">
<section class="card " style=""><header class="ch"><div><h2>Companies</h2></div><span class="btn sm">View all</span></header><table><tr><th>Company</th><th>Warehouses</th><th>People</th><th>Plan</th></tr><tr><td><div class="row"><i class="av" style="width:36px;height:36px">CT</i><div><b>City Traders</b><p class="mu">Karim Ahmed</p></div></div></td><td>2 of 5</td><td>6 of 30</td><td><span class="pill pink">Free trial</span></td></tr><tr><td><div class="row"><i class="av" style="width:36px;height:36px">MD</i><div><b>Meghna Distributors</b><p class="mu">Ruma Begum</p></div></div></td><td>2 of 5</td><td>2 of 30</td><td><span class="pill pink">Free trial</span></td></tr><tr><td><div class="row"><i class="av" style="width:36px;height:36px">DF</i><div><b>Dhaka Fresh Foods</b><p class="mu">Flow Tester</p></div></div></td><td>1 of 5</td><td>2 of 30</td><td><span class="pill pink">Free trial</span></td></tr></table></section>
<section class="card " style=""><header class="ch"><div><h2>Waiting for you</h2></div></header><p><b>Invoice does not print</b></p><p class="mu">Nadia Rahman, City Traders</p><p style="margin:10px 0 0">The print window stays empty on the warehouse computer.</p><div class="row" style="justify-content:flex-end;margin-top:16px"><span class="btn p">Answer</span></div></section>
</div></div></main></div>
```

```css
/* shared */
body{font-family:Roboto,sans-serif;color:#222;background:#f7f7f7;font-size:14px;line-height:1.43}svg{display:block;flex:none}
h1,h2,h3,p{margin:0}h1{font-size:20px;font-weight:600}h2{font-size:18px;font-weight:600}h3{font-size:16px;font-weight:600}
i,em{font-style:normal}b{font-weight:600}
.app{position:relative;display:flex;width:1440px;height:900px;overflow:hidden}
.side{width:252px;flex:none;background:#fff;border-right:1px solid #ddd;display:flex;flex-direction:column;gap:4px;padding:12px 14px}
.brand{display:flex;gap:10px;align-items:center;padding:4px 4px 14px}.brand b,.me b{display:block;font-size:14px}.brand span,.me span{display:block;font-size:12px;color:#6a6a6a}
.ni{display:flex;align-items:center;gap:10px;height:40px;padding:0 10px;border-radius:8px}.ni span{flex:1}.ni.on{background:#ff385c;color:#fff;font-weight:600}
.ni em{display:flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:10px;background:#ff385c;color:#fff;font-size:11px;font-weight:600}.ni.on em{background:#fff;color:#c01240}
.me{margin-top:auto;display:flex;gap:10px;align-items:center;border-top:1px solid #ebebeb;padding-top:12px}
.av{display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;background:#fdecf0;color:#c01240;font-size:12px;font-weight:600}
main{flex:1;min-width:0;display:flex;flex-direction:column}
.bar{display:flex;align-items:center;justify-content:space-between;height:64px;flex:none;padding:0 32px;background:#fff;border-bottom:1px solid #ddd}
.bar p{font-size:13px;color:#6a6a6a}.acts{display:flex;gap:12px}
.body{flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;padding:20px 32px}
.card{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);padding:20px}
.ch{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}.ch p,.mu{color:#6a6a6a;font-size:13px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:38px;padding:0 20px;border-radius:19px;border:1px solid #ddd;background:#fff;font-weight:500;font-size:14px;color:#222;white-space:nowrap}
.btn.p{background:#ff385c;border-color:#ff385c;color:#fff;font-weight:600}.btn.sm{height:32px;padding:0 14px;font-size:13px}.btn.w{background:#fff;border-color:#fff;color:#c01240;font-weight:600}
.pill{display:inline-block;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:600;background:#f2f2f2;color:#222}.pill.pink{background:#fdecf0;color:#c01240}.pill.ok{background:#e8f7ee;color:#0f7a4a}.pill.warn{background:#fff4e0;color:#8a5300}
.row{display:flex;align-items:center;gap:12px}.sb{justify-content:space-between}.col{display:flex;flex-direction:column}
.line{border-top:1px solid #ebebeb}
.big{font-size:44px;line-height:1;font-weight:700}.fact{font-size:20px;font-weight:600}
.banner{background:#ff385c;color:#fff;border-radius:14px;overflow:hidden}
table{width:100%;border-collapse:collapse}th{text-align:left;font-weight:500;font-size:13px;color:#6a6a6a;padding:0 8px 8px}td{padding:11px 8px;border-top:1px solid #ebebeb}
.win{background:#fff;border-radius:12px;box-shadow:0 1px 8px rgba(0,0,0,.08);overflow:hidden;color:#222}.wt{display:flex;align-items:center;gap:7px;height:36px;padding:0 12px;border-bottom:1px solid #ebebeb}
.wt i{width:8px;height:8px;border-radius:4px;background:#ddd}.wt span{margin-left:8px;background:#f5f5f5;border-radius:6px;padding:2px 10px;font-size:12px;color:#6a6a6a}
.wb{display:flex;gap:12px;padding:12px;height:calc(100% - 36px)}.wl{width:26%;display:flex;flex-direction:column;gap:8px}.wl b,.wm b{display:block;height:11px;border-radius:5px;background:#f0f0f0}
.wm{flex:1;display:flex;flex-direction:column;gap:8px}.wm em{flex:1;border-radius:8px;background:#fdecf0}.wm>div{display:flex;gap:8px}.wm>div b{flex:1;height:28px}
/* this variant */

```

Fonts: https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap
