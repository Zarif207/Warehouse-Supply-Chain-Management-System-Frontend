// Generates an ORIGINAL shipping-container illustration in StockFlow red, as transparent SVG.
// Drawn from scratch as axonometric geometry — not traced from, or derived from, anyone else's artwork.
//   node design-reference/source/make-container.mjs
// Writes: design-reference/assets/container-red.svg, container-red-hook.svg, container-dark.svg
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets');

// Axonometric projection: x runs along the container, y into the depth, z up.
const UX = 24; // horizontal step per unit of x and y
const UY = 12; // vertical step per unit of x and y
const UZ = 26; // vertical step per unit of z
const OX = 300;
const OY = 460;

const px = (x, y) => OX + x * UX - y * UX;
const py = (x, y, z) => OY - x * UY - y * UY - z * UZ;
const p = (x, y, z) => `${px(x, y).toFixed(1)},${py(x, y, z).toFixed(1)}`;
const quad = (a, b, c, d, fill) => `<polygon points="${a} ${b} ${c} ${d}" fill="${fill}"/>`;

// Real 20ft proportions: 6.06 × 2.44 × 2.59 m, scaled so width = 3.25 units.
const L = 8.07;
const W = 3.25;
const H = 3.45;

const SKIN = {
  // top catches the light, the long side is the brand red, the door end sits in shade
  red: { top: '#ff3131', side: '#ee0000', end: '#b00000', rail: '#8e0000', trim: '#2a2a2e' },
  dark: { top: '#2e2e34', side: '#1e1e22', end: '#141417', rail: '#0c0c0e', trim: '#ee0000' },
};

const box = (x, y, z, dx, dy, dz, c) =>
  [
    quad(p(x, y, z + dz), p(x + dx, y, z + dz), p(x + dx, y + dy, z + dz), p(x, y + dy, z + dz), c.top),
    quad(p(x, y, z), p(x + dx, y, z), p(x + dx, y, z + dz), p(x, y, z + dz), c.side),
    quad(p(x, y, z), p(x, y + dy, z), p(x, y + dy, z + dz), p(x, y, z + dz), c.end),
  ].join('');

// Corrugated skin: alternating lit and shaded vertical folds across the long side.
function corrugation(z0, z1) {
  const out = [];
  const step = 0.38;
  const fold = step * 0.46;
  for (let x = 0.34; x < L - 0.34; x += step) {
    const w = Math.min(fold, L - 0.34 - x);
    if (w <= 0.02) break;
    out.push(quad(p(x, 0, z0), p(x + w, 0, z0), p(x + w, 0, z1), p(x, 0, z1), 'rgba(0,0,0,.13)'));
    const x2 = x + fold;
    const w2 = Math.min(fold * 0.5, L - 0.34 - x2);
    if (w2 > 0.02)
      out.push(quad(p(x2, 0, z0), p(x2 + w2, 0, z0), p(x2 + w2, 0, z1), p(x2, 0, z1), 'rgba(255,255,255,.12)'));
  }
  return out.join('');
}

// The door end: two leaves, four locking rods, hinges and handles.
function doors(c) {
  const out = [];
  const z0 = 0.26;
  const z1 = H - 0.26;
  const leaves = [
    [0.22, W / 2 - 0.06],
    [W / 2 + 0.06, W - 0.22],
  ];
  for (const [a, b] of leaves) {
    out.push(quad(p(0, a, z0), p(0, b, z0), p(0, b, z1), p(0, a, z1), 'rgba(0,0,0,.14)'));
    // two locking rods per leaf
    for (const t of [0.3, 0.7]) {
      const y = a + (b - a) * t;
      const w = 0.07;
      out.push(quad(p(0, y, z0), p(0, y + w, z0), p(0, y + w, z1), p(0, y, z1), c.rail));
      // handle at mid height
      const hz = (z0 + z1) / 2;
      out.push(
        quad(p(0, y - 0.12, hz - 0.18), p(0, y + w + 0.12, hz - 0.18), p(0, y + w + 0.12, hz + 0.18), p(0, y - 0.12, hz + 0.18), c.trim),
      );
    }
    // hinges on the outer edge of each leaf
    for (const hz of [z0 + 0.35, (z0 + z1) / 2, z1 - 0.35]) {
      const y = a < W / 2 ? a : b - 0.1;
      out.push(quad(p(0, y, hz - 0.14), p(0, y + 0.1, hz - 0.14), p(0, y + 0.1, hz + 0.14), p(0, y, hz + 0.14), c.trim));
    }
  }
  return out.join('');
}

function container(c) {
  const parts = [];
  // three faces of the body
  parts.push(quad(p(0, 0, H), p(L, 0, H), p(L, W, H), p(0, W, H), c.top));
  parts.push(quad(p(0, 0, 0), p(L, 0, 0), p(L, 0, H), p(0, 0, H), c.side));
  parts.push(quad(p(0, 0, 0), p(0, W, 0), p(0, W, H), p(0, 0, H), c.end));
  // corrugation and rails on the long side
  parts.push(corrugation(0.26, H - 0.26));
  parts.push(quad(p(0, 0, 0), p(L, 0, 0), p(L, 0, 0.26), p(0, 0, 0.26), c.rail));
  parts.push(quad(p(0, 0, H - 0.26), p(L, 0, H - 0.26), p(L, 0, H), p(0, 0, H), c.rail));
  // door end
  parts.push(doors(c));
  parts.push(quad(p(0, 0, 0), p(0, W, 0), p(0, W, 0.26), p(0, 0, 0.26), c.rail));
  parts.push(quad(p(0, 0, H - 0.26), p(0, W, H - 0.26), p(0, W, H), p(0, 0, H), c.rail));
  // seam along the roof edge
  parts.push(quad(p(0, 0, H), p(L, 0, H), p(L, 0.18, H), p(0, 0.18, H), 'rgba(0,0,0,.10)'));
  // corner castings
  const cc = { top: c.trim, side: c.trim, end: '#17171a' };
  const s = 0.34;
  for (const [x, y] of [
    [0, 0],
    [L - s, 0],
    [0, W - s],
    [L - s, W - s],
  ]) {
    parts.push(box(x, y, 0, s, s, 0.3, cc));
    parts.push(box(x, y, H - 0.3, s, s, 0.3, cc));
  }
  // silhouette, for a crisp edge on any background
  const sil = [p(0, 0, 0), p(L, 0, 0), p(L, 0, H), p(L, W, H), p(0, W, H), p(0, W, 0)].join(' ');
  parts.push(`<polygon points="${sil}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.5" stroke-linejoin="round"/>`);
  return parts.join('\n  ');
}

// Spreader bar, cables and hook above the container.
const BAR_Z = H + 2.9;
const HOOK_TOP = () => py(L / 2, W / 2, BAR_Z + 0.3) - 96;

function rig(c) {
  const parts = [];
  const barA = [1.0, W / 2];
  const barB = [L - 1.0, W / 2];
  const cable = ([bx, by], x, y) =>
    `<line x1="${px(x, y).toFixed(1)}" y1="${py(x, y, H).toFixed(1)}" x2="${px(bx, by).toFixed(1)}" y2="${py(bx, by, BAR_Z).toFixed(1)}" stroke="#3a3a42" stroke-width="2.6" stroke-linecap="round"/>`;
  parts.push(
    cable(barA, 0.5, 0.5),
    cable(barA, 0.5, W - 0.5),
    cable(barB, L - 0.5, 0.5),
    cable(barB, L - 0.5, W - 0.5),
  );
  parts.push(
    box(1.0, W / 2 - 0.2, BAR_Z, L - 2.0, 0.4, 0.3, { top: '#3f3f48', side: '#2b2b33', end: '#22222a' }),
  );
  const hx = px(L / 2, W / 2);
  const hy = py(L / 2, W / 2, BAR_Z + 0.3);
  parts.push(
    `<line x1="${hx}" y1="${hy.toFixed(1)}" x2="${hx}" y2="${(hy - 54).toFixed(1)}" stroke="#3f3f48" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M${hx - 13} ${(hy - 54).toFixed(1)} a13 15 0 1 1 26 0 z" fill="none" stroke="${c.trim}" stroke-width="7" stroke-linejoin="round"/>`,
    `<line x1="${hx}" y1="${(hy - 84).toFixed(1)}" x2="${hx}" y2="${(hy - 96).toFixed(1)}" stroke="#3f3f48" stroke-width="4" stroke-linecap="round"/>`,
  );
  return parts.join('\n  ');
}

function svg(body, { yTop } = {}) {
  // bounds over the extreme corners: left (0,W), right (L,0), top (L,W,H), bottom (0,0,0)
  const xs = [px(0, W), px(L, 0)];
  const ys = [yTop ?? py(L, W, H), py(0, 0, 0)];
  const pad = 22;
  const x0 = Math.min(...xs) - pad;
  const y0 = Math.min(...ys) - pad;
  const w = Math.max(...xs) - x0 + pad;
  const h = Math.max(...ys) - y0 + pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="none" role="img" aria-label="A shipping container">
  ${body}
</svg>
`;
}

fs.mkdirSync(OUT, { recursive: true });
const files = {
  'container-red.svg': svg(container(SKIN.red)),
  'container-red-hook.svg': svg(rig(SKIN.red) + '\n  ' + container(SKIN.red), { yTop: HOOK_TOP() }),
  'container-dark.svg': svg(container(SKIN.dark)),
};
for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT, name), content);
  console.log(path.join(OUT, name), content.length, 'bytes');
}
