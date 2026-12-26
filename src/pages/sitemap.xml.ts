import type { APIRoute } from 'astro';
import { merch } from '../data/site';

// Two pages, so the sitemap is written by hand. The merch page joins once
// something is for sale. The domain comes from `site` in astro.config.mjs.
export const GET: APIRoute = ({ site }) => {
  const paths = ['/', ...(merch.some((item) => item.href) ? ['/merch/'] : [])];
  const urls = paths.map((path) => `  <url>
    <loc>${new URL(path, site).href}</loc>
  </url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
