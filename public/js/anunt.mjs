// Ferestrele de la fiecare pagină deschisă, fără cookie-uri și fără nimic ținut minte (Gabriel, 23.12: „de fiecare dată”, „să fie agresiv”):
// 1. zilele în care biroul e închis — până la ultima zi din listă;
// 2. oferta de mobil — după prima, sau direct dacă nu e perioadă de sărbători; nu pe /mobil/.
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
  const el = document.getElementById('inchis');
  if (!el) return false;
  const azi = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Bucharest' });
  if (el.dataset.ultima < azi) return false;
  arata(el, '[data-inchis-inchide]', () => setTimeout(mobil, 400));
  return true;
}

setTimeout(() => { if (!inchis()) mobil(); }, 800);
