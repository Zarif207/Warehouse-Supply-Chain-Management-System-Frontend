// StockFlow website hero — round 7. The HEADLINE only, nothing else, so it can be judged on its own.
//
// Hard rule for this round: exactly two lines, always breaking after "doorstep,". The break is
// explicit, and the text column is wide enough that line 1 never wraps on its own — which is what
// caused the ragged gap in round 6. Every treatment below is a different way of making the second
// line carry more weight than the first.
//
// Copy is verbatim from HeroSection.tsx. Picked treatment goes back into the round 6 variant 1 card.

const t = {
  red: '#ee0000',
  redStrong: '#c50000',
  tint: '#f7d4d6',
  night: '#0f0f11',
  ink: '#222222',
  body: '#3f3f3f',
  muted: '#6a6a6a',
  mutedSoft: '#929292',
  canvas: '#ffffff',
  wash: '#eef2e8',
  hair: '#dddddd',
};

const copy = {
  a: 'From supplier to doorstep,',
  b: 'every case',
  c: 'in sight.',
};

const underline =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'%3E%3Cpath d='M3 9C45 3 95 2 128 6s52 5 69-1' fill='none' stroke='%23EE0000' stroke-width='5' stroke-linecap='round'/%3E%3C/svg%3E\") 0 100% / 100% 0.3em no-repeat";

export default {
  section: 'hero-title',
  title: 'Hero headline — round 7, two lines, stronger',
  note: 'Headline only, at hero scale. Every variant breaks after "doorstep," and lands on exactly two lines — the break is explicit and line 1 is never allowed to wrap, which is what left the gap last round. The variants differ in how the second line is given weight: size, colour, weight, or a mark. Nothing else from the hero is shown, so the type can be judged on its own.',
  frame: { width: 1200, height: 380 },
  cols: 2,
  accent: t.red,
  sheetBg: '#0b0b0d',
  fonts: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap',
  base: `
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:${t.ink};background:${t.canvas}}
    .sec{height:380px;display:flex;align-items:center;padding:0 72px;background:#fff}
    h1{font-size:64px;font-weight:700;line-height:1.04;letter-spacing:-.024em;white-space:nowrap}
    .ul{background:${underline};padding-bottom:.14em}
  `,
  variants: [
    {
      name: 'Tight and large',
      html: `<section class="sec"><h1>${copy.a}<br>${copy.b} <span class="ul">${copy.c}</span></h1></section>`,
      css: `h1{font-size:72px;letter-spacing:-.032em;line-height:.98}`,
    },
    {
      name: 'Weight split — light in, heavy out',
      html: `<section class="sec"><h1>${copy.a}<br><b>${copy.b} <span class="ul">${copy.c}</span></b></h1></section>`,
      css: `h1{font-weight:500;color:${t.body}}
        b{font-weight:800;color:${t.ink};letter-spacing:-.03em}`,
    },
    {
      name: 'Second line in brand red',
      html: `<section class="sec"><h1>${copy.a}<br><span class="r">${copy.b} ${copy.c}</span></h1></section>`,
      css: `h1{font-size:68px}
        .r{color:${t.red}}`,
    },
    {
      name: 'Muted lead-in',
      html: `<section class="sec"><h1><span class="m">${copy.a}</span><br>${copy.b} <span class="ul">${copy.c}</span></h1></section>`,
      css: `h1{font-size:68px;font-weight:800;letter-spacing:-.03em}
        .m{color:${t.mutedSoft};font-weight:600;letter-spacing:-.02em}`,
    },
    {
      name: 'Marker fill on “in sight.”',
      html: `<section class="sec"><h1>${copy.a}<br>${copy.b} <span class="mk">${copy.c}</span></h1></section>`,
      css: `h1{font-size:66px}
        .mk{background:${t.red};color:#fff;border-radius:14px;padding:.02em .26em .1em;margin-left:.06em}`,
    },
    {
      name: 'Oversized red stop',
      html: `<section class="sec"><h1>${copy.a}<br>${copy.b} in sight<span class="st">.</span></h1></section>`,
      css: `h1{font-size:72px;font-weight:800;letter-spacing:-.032em}
        .st{color:${t.red};font-size:1.1em;line-height:0}`,
    },
    {
      name: 'Rule between the lines',
      html: `<section class="sec"><h1><span class="t1">${copy.a}</span><span class="rule"></span><span class="t2">${copy.b} <span class="ul">${copy.c}</span></span></h1></section>`,
      css: `h1{font-size:62px;display:flex;flex-direction:column;align-items:flex-start;gap:12px}
        .t1,.t2{white-space:nowrap}
        .t2{font-weight:800;letter-spacing:-.03em}
        .rule{display:block;width:120px;height:5px;border-radius:99px;background:${t.red}}`,
    },
    {
      name: 'Second line steps out',
      html: `<section class="sec"><h1>${copy.a}<br><span class="step">${copy.b} <span class="ul">${copy.c}</span></span></h1></section>`,
      css: `h1{font-size:66px}
        .step{display:inline-block;margin-left:.9em;font-weight:800;letter-spacing:-.03em}`,
    },
    {
      name: 'Tint behind “every case”',
      html: `<section class="sec"><h1>${copy.a}<br><span class="hl">${copy.b}</span> <span class="ul">${copy.c}</span></h1></section>`,
      css: `h1{font-size:66px;font-weight:800;letter-spacing:-.03em}
        .hl{background:${t.tint};border-radius:12px;padding:.02em .18em .08em}`,
    },
    {
      name: 'Outline in, solid out',
      html: `<section class="sec"><h1><span class="out">${copy.a}</span><br>${copy.b} <span class="ul">${copy.c}</span></h1></section>`,
      css: `h1{font-size:70px;font-weight:800;letter-spacing:-.032em}
        .out{color:transparent;-webkit-text-stroke:2px ${t.ink}}`,
    },
  ],
};
