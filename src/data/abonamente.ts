import { CANALE, NR_HD } from './canale';

// Abonamentele publicate (Gabriel, 15.12.2026): prețuri în lei pe lună, TVA inclus, fără perioadă minimă.
// În E4 vin din SpeedNet (tabela `abonamente`, doar cele cu clienți).
export const NR_CANALE = CANALE.length;
const ECHIPAMENT = 'Terminal ONT GPON sau conectare pe Ethernet, după locație';
const viteza = (m: number) => (m >= 1000 ? `${String(m / 1000).replace('.', ',')} Gbps` : `${m} Mbps`);
const upload = (m: number | null) => (m ? `upload până la ${viteza(m)}` : 'upload <span class="nv">Nevalidat</span>');

export interface Abonament {
  nume: string; pret: number; recomandat?: boolean; curand?: boolean; caracteristici: string[]; nota: string; subiect: string;
  download?: string; upload?: string;
}

// Abonamentele noi (Gabriel, 17.12.2026). 2,5 și 10 Gbps cer XGS-PON, în pregătire: „În curând”, fără comandă.
const ab = (a: { nume: string; pret: number; down: number; up: number | null; recomandat?: boolean; curand?: boolean }): Abonament => ({
  nume: a.nume, pret: a.pret, recomandat: a.recomandat, curand: a.curand, subiect: 'internet',
  download: viteza(a.down), upload: a.up ? viteza(a.up) : '<span class="nv">Nevalidat</span>',
  caracteristici: [
    `Internet: download până la ${viteza(a.down)}, ${upload(a.up)}`,
    `<b>Televiziune inclusă: ${NR_CANALE} de canale, ${NR_HD} HD</b>`,
    ...(a.curand ? ['Fibră optică, rețea de nouă generație'] : ['Fibră optică (GPON)', ECHIPAMENT]),
    'IP public fix inclus', 'Fără perioadă minimă de contract',
  ],
  nota: a.curand ? 'Disponibil în curând: îți spunem când pornește în zona ta.' : 'Routerul nu e inclus.',
});

export const INTERNET: Abonament[] = [
  ab({ nume: 'GPON Internet 60', pret: 60, down: 600, up: 50, recomandat: true }),
  ab({ nume: 'GPON Internet 80', pret: 80, down: 1000, up: null }),
  ab({ nume: 'Internet 100', pret: 100, down: 2500, up: null, curand: true }),
  ab({ nume: 'Internet 150', pret: 150, down: 10000, up: null, curand: true }),
];
export const INTERNET_ACUM = INTERNET.filter((a) => !a.curand);

export const TV: Abonament = {
  nume: 'GPON TV 30', pret: 30, subiect: 'tv',
  caracteristici: [
    'Doar televiziune, fără internet',
    `${NR_CANALE} de canale, dintre care ${NR_HD} HD`,
    'Merge pe orice televizor cu tuner digital (DVB-C) sau pe alt receptor digital',
    'Fără perioadă minimă de contract',
  ],
  nota: 'Nu e nevoie de decodor dacă televizorul are tuner digital.',
};

// Telefonia mobilă (Gabriel, 17.12.2026): un singur abonament, cost control, 20 lei cu TVA (16,53 lei + TVA).
// Cost control = factura lunară nu trece de 20 lei. Minute, SMS și date naționale nelimitate (17.12.2026). Roaming UE 5 GB. Rețeaua nu se menționează.
export const MOBIL: Abonament = {
  nume: 'Mobil Cost Control', pret: 20, subiect: 'mobil',
  caracteristici: [
    '<b>Factura lunară nu trece niciodată de 20 lei</b>',
    'Preț: 16,53 lei + TVA',
    'Îți poți păstra numărul (portare)',
    'Minute naționale nelimitate',
    'SMS naționale nelimitate',
    'Internet mobil nelimitat',
    'Roaming în UE: 5 GB de internet',
  ],
  nota: 'Cost control: nu plătești mai mult de 20 lei pe lună.',
};
