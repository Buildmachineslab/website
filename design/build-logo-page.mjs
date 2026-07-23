/**
 * Builds every *.template.html in design/ into a standalone page with the real
 * typefaces inlined as data URIs.
 *
 * Two reasons this is a build step rather than hand-edited files:
 *  - these pages are published to an environment that blocks external font
 *    hosts, and a silent fallback would misrepresent the wordmark;
 *  - the wordmark has to be shown in the typeface it will actually be set in,
 *    otherwise the lockups are a lie.
 *
 * Run: node design/build-logo-page.mjs
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

const b64 = (relPath) => readFileSync(join(root, relPath)).toString('base64');

/** Placeholder token -> font file. Only fonts a template actually uses get
 *  inlined into it, so the colour study does not carry Plex Mono it never sets. */
const FONTS = {
  __INTER__: 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  __MONO__: 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
  __COMFORTAA__:
    'node_modules/@fontsource-variable/comfortaa/files/comfortaa-latin-wght-normal.woff2',
  __JOST__: 'node_modules/@fontsource-variable/jost/files/jost-latin-wght-normal.woff2',
  __OUTFIT__: 'node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2',
  __QUESTRIAL__: 'node_modules/@fontsource/questrial/files/questrial-latin-400-normal.woff2',
  __POPPINS__: 'node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2',
};

/** Raster evidence embedded into the studies, as data URIs for the same reason
 *  the fonts are: the published page cannot reach an external host. */
const IMAGES = {
  __REF_WORDMARK__: 'design/reference-wordmark.png',
  __REF_I__: 'design/reference-i-detail.png',
  __REF_SYMBOL__: 'design/reference-symbol.png',
};

const kb = (n) => `${Math.round(n / 1024)}KB`;

const templates = readdirSync(here).filter((f) => f.endsWith('.template.html'));

for (const template of templates) {
  let out = readFileSync(join(here, template), 'utf8');
  const used = [];

  for (const [token, file] of Object.entries(FONTS)) {
    if (!out.includes(token)) continue;
    const data = b64(file);
    out = out.replaceAll(token, data);
    used.push(`${token.replaceAll('_', '')} ${kb(data.length)}`);
  }

  for (const [token, file] of Object.entries(IMAGES)) {
    if (!out.includes(token)) continue;
    const data = b64(file);
    out = out.replaceAll(token, data);
    used.push(`${token.replaceAll('_', '')} ${kb(data.length)}`);
  }

  const outName = template.replace('.template.html', '.html');
  writeFileSync(join(here, outName), out);
  console.log(`Wrote design/${outName} (${kb(out.length)}) — ${used.join(', ')}`);
}
