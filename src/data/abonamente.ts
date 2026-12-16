import { CANALE, NR_HD } from './canale';

// Abonamentele publicate (Gabriel, 15.12.2026): prețuri în lei pe lună, TVA inclus, fără perioadă minimă.
// În E4 vin din SpeedNet (tabela `abonamente`, doar cele cu clienți).
export const NR_CANALE = CANALE.length;
const ECHIPAMENT = 'Terminal ONT GPON sau conectare pe Ethernet, după locație';
const viteza = (m: number) => (m >= 1000 ? `${m / 1000} Gbps` : `${m} Mbps`);

export interface Abonament {
  nume: string; pret: number; recomandat?: boolean; caracteristici: string[]; nota: string; subiect: string;
}

export const INTERNET: Abonament[] = [
  { nume: 'GPON Internet 60', pret: 60, down: 600, up: 50, recomandat: true },
  { nume: 'GPON Internet 70', pret: 70, down: 1000, up: 100 },
  { nume: 'GPON Internet 100', pret: 100, down: 1000, up: 500 },
].map((a) => ({
  nume: a.nume, pret: a.pret, recomandat: a.recomandat, subiect: 'internet',
  caracteristici: [
    `Internet: download până la ${viteza(a.down)}, upload până la ${viteza(a.up)}`,
    `<b>Televiziune inclusă: ${NR_CANALE} de canale, ${NR_HD} HD</b>`,
    'Fibră optică (GPON)', 'IP public fix inclus', ECHIPAMENT, 'Fără perioadă minimă de contract',
  ],
  nota: 'Fără perioadă minimă de contract. Routerul nu e inclus.',
}));

export const TV: Abonament = {
  nume: 'GPON TV 30', pret: 30, subiect: 'tv',
  caracteristici: [
    'Doar televiziune, fără internet',
    `${NR_CANALE} de canale, dintre care ${NR_HD} HD`,
    'Merge pe orice televizor cu tuner digital (DVB-C) sau pe alt receptor digital',
    'Fără perioadă minimă de contract',
  ],
  nota: 'Fără perioadă minimă de contract. Nu e nevoie de decodor dacă televizorul are tuner digital.',
};
