// Oferta de Sărbători (Gabriel, 23.12.2026): telefoanele marcate cu galben în Telefoane_Rate.xlsx.
// `rataFurnizor` = rata lunară cu TVA din fișier, în EURO (Cristi, 23.12), avans 0, 24 de luni.
// Pe site, în lei: rata × (1 + 20%) × curs, rotunjit în sus la leu.
export const ADAOS = 0.2;
export const CURS_EUR = 5.349; // BCE, 23.12.2026
export const DATA_CURS = '23.12.2026';
export const LUNI = 24;
export const ABONAMENT_MOBIL = 20;

export interface Telefon { model: string; detalii: string; retea: '4G' | '5G'; rataFurnizor: number; tip: 'clasic' | 'clapeta' | 'smart'; culoare: string }

export const TELEFOANE: Telefon[] = [
  { model: 'Nokia 110 4G', detalii: 'Telefon clasic, cu taste · Dual SIM · Negru', retea: '4G', rataFurnizor: 2, tip: 'clasic', culoare: '#1d2230' },
  { model: 'TCL OneTouch 4042S', detalii: 'Telefon cu clapetă · Dual SIM · Negru', retea: '4G', rataFurnizor: 2, tip: 'clapeta', culoare: '#1d2230' },
  { model: 'ZTE Blade A35e', detalii: '64 GB · Dual SIM · Gri', retea: '4G', rataFurnizor: 4, tip: 'smart', culoare: '#6b7280' },
  { model: 'Xiaomi Redmi A7 Pro', detalii: '128 GB · Dual SIM · Negru', retea: '4G', rataFurnizor: 7, tip: 'smart', culoare: '#1d2230' },
  { model: 'Samsung Galaxy A17', detalii: '128 GB · Dual SIM · Negru', retea: '5G', rataFurnizor: 9, tip: 'smart', culoare: '#1d2230' },
  { model: 'Motorola Edge 70 Pro', detalii: '256 GB · Dual SIM · Pantone Titan', retea: '5G', rataFurnizor: 30, tip: 'smart', culoare: '#8a8478' },
  { model: 'Samsung Galaxy S26 FE', detalii: '128 GB · Dual SIM · Blueberry', retea: '5G', rataFurnizor: 32, tip: 'smart', culoare: '#3d4f8f' },
];

export const rataEur = (t: Telefon) => Math.round(t.rataFurnizor * (1 + ADAOS) * 100) / 100;
export const rata = (t: Telefon) => Math.ceil(t.rataFurnizor * (1 + ADAOS) * CURS_EUR - 1e-9);
