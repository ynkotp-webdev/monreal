import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { SERVICES } from '../data/services';

// Своя карта вместо @astrojs/sitemap: та кладёт sitemap-index.xml, а поисковики и аудиторы
// первым делом просят /sitemap.xml. Страниц двенадцать, список статический.
const paths = [
  '/', '/poslugy/', '/price/', '/zapys/', '/pro-nas/', '/kontakty/',
  ...SERVICES.map((s) => `/poslugy/${s.slug}/`),
  '/polityka-konfidenciynosti/', '/oferta/',
];

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
