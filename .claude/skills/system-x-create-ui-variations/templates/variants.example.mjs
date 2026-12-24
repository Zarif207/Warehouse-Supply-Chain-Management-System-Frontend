// <root>/source/<section>-variants.mjs — the ONLY file the agent writes per round.
// Each variant is plain HTML + CSS rendered at `frame` size in its own iframe (no CSS clashes between variants).
// Relative URLs (images, tile.svg, icons) resolve from this file's folder: copy needed assets next to it
// or into <root>/assets and use "../assets/x.svg".
const tokens = { bg: '#0A0A0A', card: '#141416', ink: '#f4f4f5', muted: 'rgba(244,244,245,.62)', accent: '#17c9f0' };
const copy = { title: 'Pricing', lead: 'Real copy from the project goes here, never invented.' };

export default {
  section: 'pricing',                         // file names: reference/pricing-<n>.png, sections/NN-pricing.md
  title: 'Pricing: ten variations',
  note: 'Borrowed from the inspiration: the dotted background and the floating price chip. Same copy and tokens in every variant.',
  inspiration: '../inspiration/pricing-dribbble.png', // optional, shown top-right of the sheet
  frame: { width: 1440, height: 900 },        // the real size of the UI being designed
  cols: 3,                                    // sheet columns (auto if omitted)
  accent: tokens.accent,                      // colour of the variant numbers on the sheet
  fonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600&display=swap',
  base: `body{background:${tokens.bg};color:${tokens.ink};font-family:Inter,sans-serif}
    h2{font:600 54px 'Space Grotesk';letter-spacing:-.035em} .muted{color:${tokens.muted}}`,
  variants: [
    {
      name: 'Three glass cards',
      html: `<section class="w"><h2>${copy.title}</h2><p class="muted">${copy.lead}</p><div class="g"><div></div><div></div><div></div></div></section>`,
      css: `.w{padding:80px}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:40px}.g div{height:420px;border-radius:22px;background:${tokens.card};border:1px solid rgba(255,255,255,.1)}`,
    },
    // ... 8–12 variants, each a different idea, all equally finished
  ],
};
