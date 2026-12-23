// Datele comune ale site-ului. În E4 vin din snapshot-ul publicat din SpeedNet (modulul Website).
export const TEL = '0720 550 883';
export const TEL_HREF = 'tel:+40720550883';
export const PROGRAM = 'Luni–Sâmbătă, 08:00–17:00';
export const SLOGAN = 'Conectat la tot. Liber să alegi.';

export const NAV = [
  { eticheta: 'Internet', href: '/internet/' },
  { eticheta: 'Televiziune', href: '/televiziune/' },
  { eticheta: 'Telefonie mobilă', href: '/mobil/', nou: true },
  { eticheta: 'Pachete', href: '/pachete/' },
  { eticheta: 'Acoperire', href: '/acoperire/' },
];

const ic = (d: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

// Avantajele comerciale (Gabriel, 15.12.2026): la vedere, nu în paragrafe.
export const AVANTAJE = [
  { icon: ic('<path d="M8 11V7a4 4 0 0 1 7.5-2"/><rect x="5" y="11" width="14" height="10" rx="2"/>'), titlu: 'Fără perioadă minimă', text: 'Fără contract pe 24 de luni. Rămâi cât vrei.' },
  { icon: ic('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'), titlu: 'Televiziune inclusă', text: '174 de canale la orice abonament de internet.' },
  { icon: ic('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>'), titlu: 'Echipă tehnică locală', text: 'Instalăm și reparăm cu oameni din zonă.' },
  { icon: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'), titlu: 'Suport aproape de tine', text: 'Suni și vorbești cu echipa NETIS.' },
];

// Pe site nu se menționează nicio firmă, doar brandul NETIS (Gabriel, 17.12.2026).
export const LEGAL_ACTUALIZAT = '17.12.2026';

// Plata facturii (Gabriel, 15.12.2026).
export const PLATA = ['numerar', 'ordin de plată', 'card'];
export const PLATA_TEXT = 'Poți plăti factura în numerar, prin ordin de plată sau cu cardul.';

// Biroul NETIS = biroul SpeedNet (Gabriel, 16.12.2026).
export const ADRESA = 'Strada Gării, Bloc 77A, Scara A, parter, Lunca Cetățuii, județul Iași';
export const ADRESA_HARTA = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Gării 77A, Lunca Cetățuii, Iași');

// Localitățile acoperite (Gabriel, 17.12.2026). Rețeaua se extinde: lista crește.
export const LOCALITATI = ['Lunca Cetățuii', 'Ciurea', 'Dumbrava', 'Picioru Lupului', 'Hlincea', 'Valea Adâncă', 'Horpaz', 'Ciurbești', 'Miroslava', 'Șanta', 'Mogoșești'];
export const EXTINDERE = 'Ne dezvoltăm rețeaua și adăugăm localități noi.';
