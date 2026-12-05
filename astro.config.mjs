// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lehans.com',
  output: 'static',
  // Pages build to /about.html etc. Apache serves them at clean URLs
  // (/about) via the rewrite in public/.htaccess.
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|thank-you)(\.html)?$/.test(page),
    }),
  ],
  image: {
    responsiveStyles: false,
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
