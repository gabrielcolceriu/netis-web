// Validarea cererilor din formulare și textul mailului. Fără dependențe: se testează cu node.
const TIPURI = {
  contact: { subiect: 'Mesaj de pe site', campuri: ['nume', 'telefon', 'subiect', 'mesaj'], obligatorii: ['nume', 'telefon', 'mesaj'], acord: true },
  deranjament: { subiect: 'Deranjament anunțat pe site', campuri: ['nume', 'telefon', 'adresa', 'ce', 'descriere'], obligatorii: ['nume', 'telefon', 'adresa', 'ce'], acord: false },
  acoperire: { subiect: 'Verificare acoperire de pe site', campuri: ['localitate', 'strada', 'numar', 'telefon', 'rezultat'], obligatorii: ['localitate', 'strada', 'telefon'], acord: false },
};
const ETICHETE = { nume: 'Nume', telefon: 'Telefon', subiect: 'Despre', mesaj: 'Mesaj', adresa: 'Adresa', ce: 'Ce nu merge', descriere: 'Descriere', localitate: 'Localitate', strada: 'Strada', numar: 'Număr', rezultat: 'Rezultatul verificării' };
const MAX = 2000;

export function telefonValid(t) {
  const c = String(t || '').replace(/[\s.\-()]/g, '').replace(/^(\+40|0040)/, '0');
  return /^0[237]\d{8}$/.test(c);
}

export function valideaza(date, acum = Date.now()) {
  const tip = TIPURI[date?.tip];
  if (!tip) return { ok: false, eroare: 'tip' };
  if (date.site) return { ok: false, eroare: 'robot' };
  if (!(Number(date.pornit) > 0) || acum - Number(date.pornit) < 3000) return { ok: false, eroare: 'robot' };
  const curat = {};
  for (const c of tip.campuri) curat[c] = String(date[c] ?? '').trim().slice(0, MAX);
  const lipsa = tip.obligatorii.filter((c) => !curat[c]);
  if (lipsa.length) return { ok: false, eroare: 'lipsa', campuri: lipsa };
  if (!telefonValid(curat.telefon)) return { ok: false, eroare: 'telefon', campuri: ['telefon'] };
  if (tip.acord && date.acord !== true && date.acord !== 'da') return { ok: false, eroare: 'acord', campuri: ['acord'] };
  return { ok: true, tip: date.tip, date: curat };
}

export function mail(cerere, cand = new Date()) {
  const tip = TIPURI[cerere.tip];
  const ora = cand.toLocaleString('ro-RO', { timeZone: 'Europe/Bucharest' });
  const linii = Object.entries(cerere.date).filter(([, v]) => v).map(([k, v]) => `${ETICHETE[k]}: ${v}`);
  return {
    subiect: `${tip.subiect} — ${cerere.date.nume || cerere.date.strada}`,
    text: `${linii.join('\n')}\n\nTrimis de pe netis.ro la ${ora}.\n`,
  };
}
