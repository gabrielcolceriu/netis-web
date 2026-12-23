// Ferestrele apar o singură dată pe fiecare browser (Gabriel, 23.12: „fă cum era, doar o singură dată”).
// Se ține minte în localStorage, fără cookie-uri.
// 1. zilele în care biroul e închis — o dată pentru fiecare listă, până la ultima zi din ea;
// 2. oferta de mobil — o dată, după prima (sau direct dacă nu e perioadă de sărbători); nu pe /mobil/.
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
  const CHEIE = 'netis-anunt-mobil';
  const a = document.getElementById('anunt');
  if (!a || citeste(CHEIE) === '1' || location.pathname.startsWith('/mobil/')) return;
  arata(a, '[data-anunt-inchide]', () => scrie(CHEIE, '1'));
}

function inchis() {
  const CHEIE = 'netis-anunt-inchis';
  const el = document.getElementById('inchis');
  if (!el) return false;
  const azi = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Bucharest' });
  if (el.dataset.ultima < azi || citeste(CHEIE) === el.dataset.ultima) return false;
  arata(el, '[data-inchis-inchide]', () => { scrie(CHEIE, el.dataset.ultima); setTimeout(mobil, 400); });
  return true;
}

setTimeout(() => { if (!inchis()) mobil(); }, 800);
