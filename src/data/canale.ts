import grila from './canale.json';

// Grila TV din SpeedNet (lista de canale configurată în rețea). În E4 vine din snapshot-ul publicat.
export const CATEGORII = [
  { cheie: 'generaliste', titlu: 'Generaliste', de: 1, pana: 25 },
  { cheie: 'regionale', titlu: 'Regionale și locale', de: 26, pana: 59 },
  { cheie: 'stiri', titlu: 'Știri', de: 60, pana: 79 },
  { cheie: 'internationale', titlu: 'Internaționale', de: 80, pana: 99 },
  { cheie: 'sport', titlu: 'Sport', de: 100, pana: 119 },
  { cheie: 'copii', titlu: 'Copii', de: 120, pana: 138 },
  { cheie: 'documentare', titlu: 'Documentare', de: 139, pana: 159 },
  { cheie: 'lifestyle', titlu: 'Lifestyle', de: 160, pana: 179 },
  { cheie: 'filme', titlu: 'Filme și seriale', de: 180, pana: 209 },
  { cheie: 'religioase', titlu: 'Religioase', de: 210, pana: 219 },
  { cheie: 'muzica', titlu: 'Muzică', de: 220, pana: 239 },
  { cheie: 'folclor', titlu: 'Folclor și muzică populară', de: 240, pana: 299 },
];

export const CANALE = grila.canale;
export const ACTUALIZAT = grila.actualizat;
export const eticheta = (nume: string) => (nume.endsWith('4K') ? '4K' : nume.includes(' HD') ? 'HD' : '');
export const NR_HD = CANALE.filter((c) => eticheta(c.nume) === 'HD').length;
export const peCategorii = CATEGORII.map((k) => ({ ...k, canale: CANALE.filter((c) => c.nr >= k.de && c.nr <= k.pana) })).filter((k) => k.canale.length);

/** Câteva exemple dintr-o categorie, fără dubluri SD/HD ale aceluiași post. */
export function exemple(cheie: string, n = 4): string[] {
  const k = peCategorii.find((x) => x.cheie === cheie);
  const vazute = new Set<string>();
  const out: string[] = [];
  for (const c of k?.canale ?? []) {
    const baza = c.nume.replace(/ (HD|4K)$/, '');
    if (vazute.has(baza)) continue;
    vazute.add(baza);
    out.push(baza);
    if (out.length === n) break;
  }
  return out;
}
