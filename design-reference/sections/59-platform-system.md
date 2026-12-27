# 59 — platform-system: variant 1 "All well across the top"

Locked 2026-12-27. Pixel target: `reference/platform-system-1.png` (1440×900). Source: `source/platform-system-variants.mjs` → variant 1.
Owner's words: "Owner ticked this one on the sheet, 27 December"

## Where it goes
Edit `src/modules/platform/system-health/SystemHomeLayout.tsx` and `SystemHealthCard.tsx`. Do not change `platform-shell/`: the frame is already built.

## Content
Service states from the health query, settings from platform settings. "Checked at" is the time of the last check.

## Behaviour and states
"Check again" reads health again. If a service fails, the big figure drops, the heading names it and its pill turns pink. "Save" shows a loading state.

## Responsive
On a phone the three drawings shrink to one row and the two cards stack.

## Acceptance
- [ ] Matches `reference/platform-system-1.png` side by side at 1440px (spacing, sizes, colours within ±2px).
- [ ] Uses the project's tokens from `brand.md`, not new hard-coded colours where a token exists.
- [ ] Typecheck and lint pass.

<!-- exact -->
## Exact markup and CSS (from the source, translate to the project's stack)

```html
<div class="app"><aside class="side">
<div class="brand"><svg  width="46" height="25.57758620689655" viewBox="0 9 232 129" ><defs><clipPath id="t2c"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105H-5V-5z"/></clipPath><mask id="t2m" maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150"><rect width="232" height="150" fill="#fff"/><g fill="none" stroke="#000"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105" transform="translate(0 10)" stroke-width="9"/><path d="M-5 43.5H162M-5 76.5H162" stroke-width="5"/></g><path d="M178 50H191.5L206 72H178z" fill="#000"/><circle cx="40" cy="118" r="19"/><circle cx="194" cy="118" r="19"/></mask></defs><g mask="url(#t2m)"><g transform="translate(0 10)"><rect width="158" height="100" rx="12" fill="#222"/><rect width="158" height="100" rx="12" clip-path="url(#t2c)" fill="#ff385c"/></g><path d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="#ff385c"/></g><g fill="none" stroke="#222" stroke-width="9"><circle cx="40" cy="118" r="11"/><circle cx="194" cy="118" r="11"/></g></svg><div><b>StockFlow</b><span>Platform owner</span></div></div>
<div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z"/></svg><span>Dashboard</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M16 9h4v12M3 21h18M8 7h4M8 11h4M8 15h4"/></svg><span>Companies</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4a1 1 0 011-1h8l9 9-9 9zM8 8h.01"/></svg><span>Plans</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18v13H3zM3 10h18M7 15h4"/></svg><span>Subscriptions</span></div><div class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v13H9l-5 4zM12 8v3M12 14h.01"/></svg><span>Problem reports</span><em>1</em></div><div class="ni on"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01"/></svg><span>System</span></div>
<div class="me"><i class="av" style="width:36px;height:36px">PO</i><div><b>Platform Owner</b><span>Platform owner</span></div></div></aside>
<main><header class="bar"><div><h1>System</h1><p>The services StockFlow runs on and the settings for every company.</p></div><div class="acts"><span class="btn ">Check again</span><span class="btn ">Log out</span></div></header>
<div class="body"><section class="banner"><div style="padding:22px 32px 0"><p style="font-weight:600">StockFlow works</p><p style="margin-top:6px"><span class="big">3</span> <b style="font-size:18px">of 3 services answering</b></p><p style="font-size:13px">Checked at 4:16 pm</p>
<div style="display:grid;grid-template-columns:repeat(3,1fr);justify-items:center;margin-top:10px;padding-bottom:10px"><div class="col" style="align-items:center;gap:6px"><svg width="130" height="90" viewBox="0 0 130 90"><rect x="10" y="10" width="110" height="70" rx="10" fill="#fff"/><path d="M10 28h110" stroke="#ebebeb" stroke-width="2"/><circle cx="22" cy="19" r="3.500" fill="#ff385c"/><path d="M42 44L30 55l12 11M88 44l12 11-12 11M72 40L58 70" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>API</b></div><div class="col" style="align-items:center;gap:6px"><svg width="130" height="90" viewBox="0 0 130 90"><rect x="20" y="8" width="90" height="22" rx="6" fill="#fff"/><circle cx="34" cy="19" r="4" fill="#ff385c"/><path d="M48 19h48" stroke="#222" stroke-width="4" stroke-linecap="round"/><rect x="20" y="34" width="90" height="22" rx="6" fill="#fff"/><circle cx="34" cy="45" r="4" fill="#ff385c"/><path d="M48 45h48" stroke="#222" stroke-width="4" stroke-linecap="round"/><rect x="20" y="60" width="90" height="22" rx="6" fill="#fff"/><circle cx="34" cy="71" r="4" fill="#ff385c"/><path d="M48 71h48" stroke="#222" stroke-width="4" stroke-linecap="round"/></svg><b>Database</b></div><div class="col" style="align-items:center;gap:6px"><svg width="130" height="90" viewBox="0 0 130 90"><rect x="14" y="14" width="102" height="66" rx="9" fill="#fff"/><path d="M18 20l47 34 47-34" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="108" cy="18" r="11" fill="#222"/></svg><b>Email</b></div></div></div><div style="height:24px;background:#222;position:relative"><i style="position:absolute;left:0;right:0;top:10.5px;height:3px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)"></i></div></section>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0"><section class="card " style=""><header class="ch"><div><h2>Settings for all companies</h2></div></header><p style="margin:14px 0 6px"><b>Trial length in days</b></p><div style="height:44px;border:1px solid #ddd;border-radius:22px;padding:0 18px;display:flex;align-items:center">30</div><p class="mu" style="margin-top:6px">Applies to new companies</p><p style="margin:14px 0 6px"><b>Typed questions per company each day</b></p><div style="height:44px;border:1px solid #ddd;border-radius:22px;padding:0 18px;display:flex;align-items:center">10</div><p class="mu" style="margin-top:6px">The assistant stops at this number</p><div class="row" style="justify-content:flex-end;margin-top:18px"><span class="btn p">Save</span></div></section><section class="card " style=""><header class="ch"><div><h2>What each one does</h2></div></header><div class="row sb line" style="padding:16px 0"><div><b>API</b><p class="mu">Every screen reads and saves through it</p></div><span class="pill ok">Working</span></div><div class="row sb line" style="padding:16px 0"><div><b>Database</b><p class="mu">Where every company keeps its records</p></div><span class="pill ok">Working</span></div><div class="row sb line" style="padding:16px 0"><div><b>Email</b><p class="mu">Invites, orders, invoices and delivery codes</p></div><span class="pill ok">Working</span></div></section></div></div></main></div>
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
