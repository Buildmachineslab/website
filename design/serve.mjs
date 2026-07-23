/**
 * Minimal static server for previewing the identity study locally.
 * The design/ folder is deliberately outside the Astro project's public/
 * directory so these working files never ship with the site.
 *
 * Run: node design/serve.mjs   ->   http://localhost:4444/logo-options.html
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
// Chrome stores page zoom per origin, so a stuck zoom level is cleared by
// serving on a different port. `node design/serve.mjs 4455` does that.
const PORT = Number(process.argv[2]) || 4444;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
};

createServer(async (req, res) => {
  const rel = decodeURIComponent((req.url ?? '/').split('?')[0]);
  const name = rel === '/' ? '/logo-options.html' : rel;
  // Keep the server pinned to design/ — no traversal out of the folder.
  const path = join(here, normalize(name).replace(/^(\.\.[/\\])+/, ''));

  try {
    const body = await readFile(path);
    const ext = path.slice(path.lastIndexOf('.'));
    res.writeHead(200, { 'content-type': types[ext] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('Not found');
  }
}).listen(PORT, () => console.log(`design/ served at http://localhost:${PORT}/`));
