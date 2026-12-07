// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // TODO: confirm the production domain. It feeds the canonical link, Open
  // Graph tags, JSON-LD, sitemap.xml and robots.txt.
  site: 'https://particalmist.com',
  output: 'static',
  build: {
    // One page, one request: ship the CSS inside the HTML.
    inlineStylesheets: 'always',
  },
  devToolbar: { enabled: false },
});
