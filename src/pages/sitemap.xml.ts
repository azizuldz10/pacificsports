import type { APIRoute } from 'astro';
import { articles } from '../data/articles';

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/artikel/', ...articles.map(({ slug }) => `/artikel/${slug}/`)];
  const entries = paths.map((pathname) => `  <url><loc>${new URL(pathname, site).href}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
