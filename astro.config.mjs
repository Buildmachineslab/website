// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from "@astrojs/cloudflare";

// Domain: buildmachineslab.com (registered via Hostinger).
// Deployed on Vercel/Netlify -> served from the domain root, no base path.
// `site` drives canonical URLs, Open Graph tags and the sitemap.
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

  adapter: cloudflare()
});