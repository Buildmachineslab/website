/**
 * Square profile images for X, LinkedIn and GitHub.
 *
 *   node design/make-avatars.mjs   ->  design/avatars/*.jpg
 *
 * Uses the SYMBOL (public/favicon.svg), not the lockup. The lockup is a
 * 1000x80 strip — a 12.5:1 ratio that becomes an illegible smear once a
 * platform crops it to a circle.
 *
 * Two constraints drive the geometry:
 *
 *   1. X and LinkedIn mask avatars to a CIRCLE. The largest square that fits
 *      inside a circle covers only ~70.7% of its width, so the mark is drawn
 *      at 58% of the canvas. Its corners then sit well inside the mask.
 *   2. JPG has no alpha, so every output gets an explicit flat ground rather
 *      than the black that transparent pixels would otherwise flatten to.
 *
 * The source SVG repaints itself via `prefers-color-scheme`. A renderer has no
 * such context, so the fill is pinned explicitly per variant below.
 */
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';

const SRC = 'public/favicon.svg';
const OUT = 'design/avatars';

// Sampled from the artwork's own pixels — see README.
const NAVY = '#0C0950';
const PAPER = '#FCFBF9'; // the site's page ground, not pure white
const SIZE = 1000; // downscales cleanly to every platform's requirement
const MARK_RATIO = 0.58;

const variants = [
  { name: 'buildmachineslab-avatar-navy-on-paper', fill: NAVY, bg: PAPER },
  { name: 'buildmachineslab-avatar-paper-on-navy', fill: PAPER, bg: NAVY },
];

mkdirSync(OUT, { recursive: true });

const raw = readFileSync(SRC, 'utf8');

for (const v of variants) {
  // Drop the media-query stylesheet and pin the fill, so the render cannot
  // depend on an ambient colour scheme the renderer does not have.
  const svg = raw
    .replace(/<style>[\s\S]*?<\/style>/, '')
    .replace(/class="m"/g, `fill="${v.fill}"`);

  const mark = Math.round(SIZE * MARK_RATIO);
  const marked = await sharp(Buffer.from(svg), { density: 600 })
    .resize(mark, mark, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const file = `${OUT}/${v.name}.jpg`;
  const info = await sharp({
    create: {
      width: SIZE,
      height: SIZE,
      channels: 3,
      background: v.bg,
    },
  })
    .composite([{ input: marked, gravity: 'centre' }])
    .jpeg({ quality: 95, chromaSubsampling: '4:4:4' })
    .toFile(file);

  console.log(`${file}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
