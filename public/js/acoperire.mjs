// Verificarea adresei pe lista de străzi unde NETIS are deja abonați (public/date/strazi.json).
// O stradă din listă NU confirmă adresa: doar spune că rețeaua ajunge acolo; confirmarea o dă echipa.
export function cheie(s) {
  const t = String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/\b(nr|numar|bl|bloc|sc|ap)\b.*$/, '')
    .replace(/^\s*(str(ada)?|ale(ea)?|sos(eaua)?|calea|intr(area)?)\b\.?\s*/, '');
  return t.replace(/[^a-z0-9]+/g, ' ').replace(/\b\d+[a-z]?\b/g, ' ').replace(/\s+/g, ' ').trim();
}

export function verifica(date, localitate, strada) {
  const lista = date[localitate];
  const k = cheie(strada);
  if (!lista) return { rezultat: 'necunoscut' };
  if (!k) return { rezultat: 'fara-strada' };
  return { rezultat: lista.includes(k) ? 'in-retea' : 'neconfirmat' };
}

export const MESAJE = {
  'in-retea': ['alert-success', 'Avem deja abonați pe strada ta. Te sunăm ca să confirmăm adresa exactă și ziua instalării.'],
  neconfirmat: ['alert-info', 'Nu avem încă abonați pe strada asta. Lasă-ne telefonul și verificăm noi dacă rețeaua ajunge până la tine.'],
  'fara-strada': ['alert-info', 'Scrie numele străzii, ca să putem verifica.'],
  necunoscut: ['alert-info', 'Pentru localitatea asta verificăm la telefon: 0720 550 883.'],
};
