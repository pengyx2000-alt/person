import type { APIRoute } from 'astro';
import { withBase } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const sitemapPath = withBase('/sitemap.xml');
  const sitemap = site ? new URL(sitemapPath, site).href : sitemapPath;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
