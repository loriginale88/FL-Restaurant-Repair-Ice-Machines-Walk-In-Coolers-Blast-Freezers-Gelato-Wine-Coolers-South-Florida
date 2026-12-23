// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The GitHub Pages workflow sets SITE_URL and BASE_PATH from the repository's
// live Pages settings, so canonical URLs, Open Graph URLs and the sitemap always
// match the address the site is actually served from (github.io or your own
// domain). The fallbacks below are only used for local builds.
// GitHub reports a custom domain as http:// until "Enforce HTTPS" is ticked;
// always publish https:// canonicals so search engines index the secure URL.
const site = (process.env.SITE_URL || 'https://www.restaurantrepairusa.com').replace(/^http:\/\//, 'https://');
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline the (small) stylesheet so pages render without a blocking CSS request.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  integrations: [
    sitemap({
      // Keep thank-you and error pages out of the sitemap (they're noindex).
      filter: (page) => !/\/(request-sent|404)\/?$/.test(new URL(page).pathname),
    }),
  ],
});
