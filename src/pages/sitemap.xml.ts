import type { APIRoute } from 'astro';
import { paths, projectPath } from '../i18n/ui';
import { projects } from '../data/projects';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const pairs = [...Object.values(paths), ...projects.map((p) => ({ tr: projectPath('tr', p.slug), en: projectPath('en', p.slug) }))];
  const urls = pairs.flatMap((pair) =>
    [pair.tr, pair.en].map(
      (loc) => `  <url><loc>${abs(loc)}</loc><xhtml:link rel="alternate" hreflang="tr" href="${abs(pair.tr)}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(pair.en)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs(pair.tr)}"/></url>`,
    ),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
