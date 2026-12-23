// Ce vine în adresa paginii Contact (?subiect=…&abonament=…) → ce se completează în formular.
const SUBIECTE = { internet: 'Abonament nou', tv: 'Abonament nou', mobil: 'Telefonie mobilă', telefon: 'Telefonie mobilă', portare: 'Portare' };

export function dinAdresa(cautare) {
  const p = new URLSearchParams(cautare);
  const subiect = SUBIECTE[p.get('subiect')];
  if (!subiect) return null;
  const tel = (p.get('telefon') || '').trim().slice(0, 80);
  if (tel) return { subiect, mesaj: `Vreau telefonul ${tel} în rate, din oferta de Sărbători.` };
  const ab = (p.get('abonament') || '').trim().slice(0, 60);
  return { subiect, mesaj: ab ? `Vreau abonamentul ${ab}.` : '' };
}
