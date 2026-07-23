// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domain: buildmachineslab.com (registered via Hostinger, DNS on Cloudflare).
// Deployed to Cloudflare Workers Static Assets -> served from the domain root,
// no base path. `site` drives canonical URLs, Open Graph tags and the sitemap.
//
// Output stays `static` (the Astro default). Do NOT add @astrojs/cloudflare:
// every page here is pre-rendered, so the adapter buys nothing and costs the
// sharp-at-runtime and SESSION-KV warnings. See wrangler.jsonc.
export default defineConfig({
  site: 'https://buildmachineslab.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // Digital-twin captures and hardware footage stills should stay crisp.
    responsiveStyles: true,
  },
});
