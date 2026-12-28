// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';

import vercel from '@astrojs/vercel';

import wasm from "vite-plugin-wasm";

export default defineConfig({
  site: 'https://ferranbasora.com',
  integrations: [mdx(), sitemap(), react(), wasm()],
  output: 'server',
  // Keep the spaces between inline elements that Astro 7 strips by default.
  compressHTML: true,
  security: {
    // Astro only trusts the request host for these domains; otherwise
    // `Astro.url` (used for the og:/twitter: metadata) becomes "localhost".
    allowedDomains: [{ protocol: 'https', hostname: 'ferranbasora.com' }],
  },
  adapter: vercel({
    webAnalytics: {
      enabled: false,
    },
  }),
});