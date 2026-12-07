import type { APIRoute } from 'astro';

// One page, so the sitemap is written by hand. The domain comes from `site`
// in astro.config.mjs.
export const GET: APIRoute = ({ site }) => {
  const home = new URL('/', site).href;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${home}</loc>
  </url>
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
