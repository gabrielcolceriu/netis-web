// Fereastra cu oferta de mobil: apare o singură dată, la prima vizită; după închidere nu mai apare.
// Ține minte doar „închis” în memoria browserului (localStorage), fără cookie-uri.
const CHEIE = 'netis-anunt-mobil';
const a = document.getElementById('anunt');
let vazut = false;
try { vazut = localStorage.getItem(CHEIE) === '1'; } catch {}
if (a && !vazut && !location.pathname.startsWith('/mobil/')) {
  let inainte = null;
  const inchide = () => {
    a.hidden = true;
    try { localStorage.setItem(CHEIE, '1'); } catch {}
    document.removeEventListener('keydown', tasta);
    inainte?.focus?.();
  };
  const tasta = (e) => { if (e.key === 'Escape') inchide(); };
  a.querySelectorAll('[data-anunt-inchide]').forEach((b) => b.addEventListener('click', inchide));
  setTimeout(() => {
    inainte = document.activeElement;
    a.hidden = false;
    a.querySelector('.anunt-x').focus();
    document.addEventListener('keydown', tasta);
  }, 800);
}
