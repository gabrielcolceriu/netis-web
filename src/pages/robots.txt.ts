// Pe previzualizare (fără PUBLIC_LANSARE=1) motoarele de căutare nu au voie; pe netis.ro au.
export function GET() {
  const lansat = import.meta.env.PUBLIC_LANSARE === '1';
  const reguli = lansat ? 'User-agent: *\nAllow: /\n' : 'User-agent: *\nDisallow: /\n';
  return new Response(`${reguli}\nSitemap: https://netis.ro/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
