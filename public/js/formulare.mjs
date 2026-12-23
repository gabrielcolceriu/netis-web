import { verifica, MESAJE } from './acoperire.mjs';
import { dinAdresa } from './adresa.mjs';

const cerut = dinAdresa(location.search);
const fc = document.querySelector('[data-trimite="contact"]');
if (cerut && fc) {
  fc.querySelector('[name="subiect"]').value = cerut.subiect;
  const m = fc.querySelector('[name="mesaj"]');
  if (cerut.mesaj && !m.value) m.value = cerut.mesaj;
}

const pornit = Date.now();
const ERORI = {
  lipsa: 'Completează câmpurile marcate.',
  telefon: 'Numărul de telefon nu pare corect. Scrie-l cu 10 cifre, de exemplu 0720 550 883.',
  acord: 'Bifează acordul, ca să te putem contacta.',
};
const NU_MERGE = 'Nu am putut trimite acum. Sună-ne la 0720 550 883 (Luni–Sâmbătă, 08:00–17:00).';

function arata(f, clasa, text) {
  const o = f.querySelector('[data-out]');
  const a = o.querySelector('.alert');
  a.className = `alert ${clasa}`;
  a.textContent = text;
  o.hidden = false;
}
function marcheaza(f, campuri = []) {
  f.querySelectorAll('[aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
  for (const c of campuri) f.querySelector(`[name="${c}"]`)?.setAttribute('aria-invalid', 'true');
  f.querySelector('[aria-invalid]')?.focus();
}
function date(f, tip) {
  const d = Object.fromEntries(new FormData(f));
  d.tip = tip;
  d.pornit = pornit;
  d.acord = f.querySelector('[name="acord"]')?.checked ? 'da' : '';
  return d;
}
async function trimite(d) {
  const r = await fetch('/api/trimite', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) });
  return r.json().catch(() => ({ ok: false }));
}
function ocupat(f, da) {
  const b = f.querySelector('button[type="submit"]');
  if (da) b.setAttribute('aria-busy', 'true'); else b.removeAttribute('aria-busy');
  b.disabled = da;
}

let strazi;
const listaStrazi = () => (strazi ??= fetch('/date/strazi.json').then((r) => r.json()));

document.querySelectorAll('[data-acoperire]').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault();
  ocupat(f, true);
  try {
    const d = date(f, 'acoperire');
    d.localitate = f.dataset.localitate || d.localitate;
    const { rezultat } = verifica(await listaStrazi(), d.localitate, d.strada);
    let [clasa, text] = MESAJE[rezultat];
    if (rezultat === 'fara-strada') { marcheaza(f, ['strada']); arata(f, clasa, text); return; }
    if (d.telefon) {
      d.rezultat = rezultat === 'in-retea' ? 'strada are abonați' : 'strada fără abonați';
      const r = await trimite(d);
      if (r.ok) text += ' Am primit numărul tău și te sunăm noi.';
      else if (r.eroare === 'telefon') { marcheaza(f, ['telefon']); text += ' ' + ERORI.telefon; }
      else if (r.eroare === 'acord') { marcheaza(f, ['acord']); text += ' ' + ERORI.acord; }
    }
    arata(f, clasa, text);
  } catch {
    arata(f, 'alert-info', 'Nu am putut verifica acum. Sună-ne la 0720 550 883.');
  } finally { ocupat(f, false); }
}));

document.querySelectorAll('[data-trimite]').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault();
  ocupat(f, true);
  try {
    const r = await trimite(date(f, f.dataset.trimite));
    if (r.ok) { marcheaza(f); f.reset(); arata(f, 'alert-success', 'Am primit cererea. Te sunăm în programul de lucru, Luni–Sâmbătă, 08:00–17:00.'); }
    else if (ERORI[r.eroare]) { marcheaza(f, r.campuri); arata(f, 'alert-error', ERORI[r.eroare]); }
    else arata(f, 'alert-error', NU_MERGE);
  } catch { arata(f, 'alert-error', NU_MERGE); }
  finally { ocupat(f, false); }
}));
