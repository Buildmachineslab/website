/**
 * Traces the supplied logo artwork into vector.
 *
 * The decision behind this file: the logo package that came with the artwork is
 * a *reconstruction* — its own README says so — and it gets the typeface and
 * the symbol shape wrong. The artwork is the authority, so we trace the artwork
 * rather than trying to rebuild it from fonts and geometry.
 *
 * What it does:
 *   1. trims the flat background off the source PNG
 *   2. splits it into two masks by hue — saffron wordmark, navy symbol
 *   3. upsamples 4x before thresholding, so the traced outlines are smooth
 *      rather than following the source's antialiased staircase
 *   4. runs each mask through potrace
 *   5. writes one combined SVG plus the two parts separately
 *
 * Output coordinates are shared between the two paths, so the symbol and the
 * wordmark stay in register.
 *
 * Run: node design/trace-logo.mjs
 */
import sharp from 'sharp';
import potrace from 'potrace';
import { writeFileSync } from 'node:fs';
import { promisify } from 'node:util';

const trace = promisify(potrace.trace);

const SRC = 'C:/Users/Lenovo/Downloads/ChatGPT Image Jul 22, 2026, 12_16_40 PM.png';
const SCALE = 4;

/** Pull one hue out of the artwork as a black-on-white bitmap for potrace. */
function extractMask(data, width, height, test) {
  const out = Buffer.alloc(width * height, 255);
  for (let i = 0, p = 0; i < data.length; i += 3, p++) {
    if (test(data[i], data[i + 1], data[i + 2])) out[p] = 0;
  }
  return out;
}

const trimmed = await sharp(SRC).trim({ threshold: 12 }).toBuffer({ resolveWithObject: true });
const base = trimmed.info;
console.log(`trimmed  ${base.width} x ${base.height}`);

const { data, info } = await sharp(trimmed.data)
  .resize({ width: base.width * SCALE, kernel: 'lanczos3' })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width: W, height: H } = info;
console.log(`upsampled ${W} x ${H} (${SCALE}x)`);

// Saffron: strongly red-dominant. Navy: blue-dominant and dark.
const isSaffron = (r, g, b) => r > 150 && r - b > 70 && r - g > 40;
const isNavy = (r, g, b) => b > 45 && b - r > 25 && r < 140;

const masks = {
  wordmark: extractMask(data, W, H, isSaffron),
  symbol: extractMask(data, W, H, isNavy),
};

/** Tight bounding box of a mask, so the favicon can be cropped to the symbol
 *  alone rather than inheriting the full lockup's letterbox. */
function bbox(mask, width, height) {
  let x0 = width, y0 = height, x1 = -1, y1 = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (mask[y * width + x] !== 0) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  return { x0, y0, x1, y1 };
}

const symBox = bbox(masks.symbol, W, H);

/** potrace settings tuned for geometric letterforms: keep corners crisp,
 *  drop scanning specks, and let curve optimisation smooth the bowls. */
const OPTS = {
  threshold: 128,
  turdSize: 12,
  alphaMax: 1,
  optCurve: true,
  optTolerance: 0.2,
  turnPolicy: potrace.Potrace.TURNPOLICY_MINORITY,
};

const paths = {};
for (const [name, mask] of Object.entries(masks)) {
  const png = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer();
  const svg = await trace(png, OPTS);
  // potrace wraps the outline in a full document; we only want the path data.
  const d = svg.match(/ d="([^"]+)"/)?.[1];
  if (!d) throw new Error(`no path traced for ${name}`);

  // potrace emits fill-rule="evenodd" and RELIES on it: counters (the holes in
  // b, d, a, e) are subpaths inside the outer contour, and under the default
  // nonzero rule they fill in solid. Dropping this attribute silently turns
  // every bowl into a blob, so assert it rather than assume it.
  if (!/fill-rule="evenodd"/.test(svg)) {
    throw new Error(`potrace no longer emits evenodd for ${name}; check hole winding`);
  }
  paths[name] = d;
  console.log(`${name.padEnd(9)} ${Math.round(d.length / 1024)}KB of path data`);
}

/**
 * potrace emits coordinates in the upsampled space at full precision, which is
 * far more than a logo needs and triples the file size. Rescale to a 1000-unit
 * viewBox and round to one decimal: that is a positional resolution of one part
 * in ten thousand, invisible at any size this will ever be shown.
 */
const VIEW_W = 1000;
const k = VIEW_W / W;
const VIEW_H = Math.round(H * k * 10) / 10;

const rescale = (d) =>
  d.replace(/-?\d+(\.\d+)?/g, (n) => String(Math.round(parseFloat(n) * k * 10) / 10));

for (const name of Object.keys(paths)) {
  const before = paths[name].length;
  paths[name] = rescale(paths[name]);
  console.log(
    `${name.padEnd(9)} ${Math.round(before / 1024)}KB -> ${Math.round(paths[name].length / 1024)}KB`
  );
}

const header = `<!-- Traced from the supplied artwork, not rebuilt from the logo package.
     Source: ChatGPT Image Jul 22 2026, 12_16_40 PM.png
     Regenerate with: node design/trace-logo.mjs -->`;

const doc = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="BuildMachinesLab">\n${header}\n${body}\n</svg>\n`;

/* fill-rule="evenodd" is load-bearing — see the assertion above. */
const lockup = (symbolFill, wordFill) =>
  doc(
    `  <path fill-rule="evenodd" fill="${symbolFill}" d="${paths.symbol}"/>\n` +
      `  <path fill-rule="evenodd" fill="${wordFill}" d="${paths.wordmark}"/>`
  );

const SAFFRON = '#FC5906';
const NAVY = '#0C0950';
/* Only used by the favicon: navy would vanish against a dark browser chrome.
   The site itself is light-only. */
const NAVY_ON_DARK = '#B9BCD8';

// Referenced rather than inlined: the wordmark is real traced outlines, so
// inlining it would add ~15KB to every page for no benefit.
writeFileSync('public/logo.svg', lockup(NAVY, SAFFRON));

writeFileSync(
  'design/marks/logo-paths.json',
  JSON.stringify({ viewBox: `0 0 ${VIEW_W} ${VIEW_H}`, ...paths }, null, 2)
);

/* Favicon: the symbol alone, cropped to its own bounding box with a little
   breathing room, so it fills the tab icon instead of floating in the lockup's
   empty right-hand side. Colours follow the OS scheme — a favicon cannot see
   the site's own theme toggle. */
const pad = 6;
const fx = Math.round((symBox.x0 * k - pad) * 10) / 10;
const fy = Math.round((symBox.y0 * k - pad) * 10) / 10;
const fw = Math.round(((symBox.x1 - symBox.x0) * k + pad * 2) * 10) / 10;
const fh = Math.round(((symBox.y1 - symBox.y0) * k + pad * 2) * 10) / 10;

writeFileSync(
  'public/favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fx} ${fy} ${fw} ${fh}">
${header}
  <style>
    .m { fill: ${NAVY}; }
    @media (prefers-color-scheme: dark) { .m { fill: ${NAVY_ON_DARK}; } }
  </style>
  <path class="m" fill-rule="evenodd" d="${paths.symbol}"/>
</svg>
`
);

console.log(`viewBox 0 0 ${VIEW_W} ${VIEW_H}`);
console.log(`favicon viewBox ${fx} ${fy} ${fw} ${fh}`);
console.log('wrote public/logo.svg, public/favicon.svg, design/marks/logo-paths.json');
