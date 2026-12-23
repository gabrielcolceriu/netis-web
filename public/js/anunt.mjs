// Ferestrele de la intrarea pe site, fără cookie-uri (doar localStorage, pentru sărbători):
// 1. zilele în care biroul e închis — cât timp mai urmează vreuna; după „Am înțeles” nu mai apare până la următoarea listă;
// 2. oferta de mobil — la fiecare pagină deschisă, în afară de /mobil/ (Gabriel, 23.12: „de fiecare dată”).
const citeste = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const scrie = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

function arata(el, selector, laInchidere) {
  const inainte = document.activeElement;
  const inchide = () => {
    el.hidden = true;
    document.removeEventListener('keydown', tasta);
    laInchidere();
    inainte?.focus?.();
  };
  const tasta = (e) => { if (e.key === 'Escape') inchide(); };
  el.querySelectorAll(selector).forEach((b) => b.addEventListener('click', inchide, { once: true }));
  el.hidden = false;
  el.querySelector('.anunt-x').focus();
  document.addEventListener('keydown', tasta);
}

function mobil() {
  const a = document.getElementById('anunt');
  if (!a || location.pathname.startsWith('/mobil/')) return;
  arata(a, '[data-anunt-inchide]', () => {});
}

function inchis() {
  const CHEIE = 'netis-anunt-inchis';
  const el = document.getElementById('inchis');
  if (!el) return false;
  const azi = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Bucharest' });
  let ramase = 0;
  el.querySelectorAll('[data-zi]').forEach((li) => {
    if (li.dataset.zi < azi) li.hidden = true; else ramase++;
  });
  if (!ramase || citeste(CHEIE) === el.dataset.ultima) return false;
  arata(el, '[data-inchis-inchide]', () => { scrie(CHEIE, el.dataset.ultima); setTimeout(mobil, 400); });
  return true;
}

setTimeout(() => { if (!inchis()) mobil(); }, 800);
