import { ARTICOLE } from '../data/articole';

// Paginile vin din fișierele din src/pages, ca o pagină nouă să intre singură în hartă.
const fisiere = Object.keys(import.meta.glob('./**/*.astro'));

export function GET() {
  const cai = fisiere
    .filter((f) => !f.includes('[') && !f.endsWith('404.astro'))
    .map((f) => f.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
    .map((c) => (c ? `/${c}/` : '/'));
  for (const a of ARTICOLE) cai.push(`/blog/${a.slug}/`);
  const url = [...new Set(cai)].sort().map((c) => `  <url><loc>https://netis.ro${c}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${url}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
