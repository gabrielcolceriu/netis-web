// Oferta de Sărbători (Gabriel, 23.12.2026): telefoanele marcate cu galben în Telefoane_Rate.xlsx.
// `rataFurnizor` = rata lunară cu TVA din fișier, în EURO (Cristi, 23.12), avans 0, 24 de luni.
// Pe site, doar în lei: rata × cursul furnizorului (5,6 lei/€) × (1 + 20%), rotunjit în sus la leu (Gabriel, 23.12).
export const ADAOS = 0.2;
export const CURS_EUR = 5.6;
export const LUNI = 24;
export const ABONAMENT_MOBIL = 20;

export interface Telefon { model: string; detalii: string; retea: '4G' | '5G'; rataFurnizor: number; poza: string }

export const TELEFOANE: Telefon[] = [
  { model: 'Nokia 110 4G', detalii: 'Telefon clasic, cu taste · Dual SIM · Negru', retea: '4G', rataFurnizor: 2, poza: '/assets/telefoane/nokia-110-4g.webp' },
  { model: 'TCL OneTouch 4042S', detalii: 'Telefon clasic, cu taste mari · Dual SIM · Negru', retea: '4G', rataFurnizor: 2, poza: '/assets/telefoane/tcl-onetouch-4042s.webp' },
  { model: 'ZTE Blade A35e', detalii: '64 GB · Dual SIM · Gri', retea: '4G', rataFurnizor: 4, poza: '/assets/telefoane/zte-blade-a35e.webp' },
  { model: 'Xiaomi Redmi A7 Pro', detalii: '128 GB · Dual SIM · Negru', retea: '4G', rataFurnizor: 7, poza: '/assets/telefoane/xiaomi-redmi-a7-pro.webp' },
  { model: 'Samsung Galaxy A17', detalii: '128 GB · Dual SIM · Negru', retea: '5G', rataFurnizor: 9, poza: '/assets/telefoane/samsung-galaxy-a17.webp' },
  { model: 'Motorola Edge 70 Pro', detalii: '256 GB · Dual SIM · Pantone Titan', retea: '5G', rataFurnizor: 30, poza: '/assets/telefoane/motorola-edge-70-pro.webp' },
  { model: 'Samsung Galaxy S26 FE', detalii: '128 GB · Dual SIM · Blueberry', retea: '5G', rataFurnizor: 32, poza: '/assets/telefoane/samsung-galaxy-s26-fe.webp' },
];

export const rata = (t: Telefon) => Math.ceil(t.rataFurnizor * (1 + ADAOS) * CURS_EUR - 1e-9);
