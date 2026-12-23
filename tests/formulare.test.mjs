// Verificarea adresei și validarea cererilor din formulare (fără rețea).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cheie, verifica } from '../public/js/acoperire.mjs';
import { valideaza, telefonValid, mail } from '../functions/_lib/cerere.js';

const STRAZI = JSON.parse(readFileSync(new URL('../public/date/strazi.json', import.meta.url)));
const BUN = { tip: 'contact', nume: 'Ion Pop', telefon: '0720 550 883', subiect: 'Abonament nou', mesaj: 'Vreau internet', acord: 'da', pornit: 1000 };

const LOCALITATI = ['Lunca Cetățuii', 'Ciurea', 'Dumbrava', 'Picioru Lupului', 'Hlincea', 'Valea Adâncă', 'Horpaz', 'Ciurbești', 'Miroslava', 'Șanta', 'Mogoșești'];

test('lista de străzi are exact cele 11 localități (Gabriel, 17.12.2026)', () => {
  assert.deepEqual(Object.keys(STRAZI).sort(), [...LOCALITATI].sort());
});

test('cartierele Baba Necula, Astoria, Tineretului și Chihan intră la Lunca Cetățuii', () => {
  assert.equal(verifica(STRAZI, 'Lunca Cetățuii', 'Amzei').rezultat, 'in-retea');
  assert.equal(verifica(STRAZI, 'Lunca Cetățuii', 'Strada Trifoiului').rezultat, 'in-retea');
  assert.equal(verifica(STRAZI, 'Lunca Cetățuii', 'Lalelelor').rezultat, 'in-retea');
});

test('o localitate fără străzi în listă cere telefonul, nu spune „necunoscut”', () => {
  assert.equal(verifica(STRAZI, 'Miroslava', 'Principala').rezultat, 'neconfirmat');
});

test('strada se recunoaște cu diacritice, „Str.” și număr', () => {
  assert.equal(cheie('Str. Gării nr. 12'), 'garii');
  assert.equal(cheie('strada Dreptății 5A'), 'dreptatii');
  assert.equal(verifica(STRAZI, 'Lunca Cetățuii', 'Strada Gării 7').rezultat, 'in-retea');
});

test('o stradă fără abonați, o stradă goală și o localitate necunoscută dau răspunsuri diferite', () => {
  assert.equal(verifica(STRAZI, 'Horpaz', 'Strada Inexistentă').rezultat, 'neconfirmat');
  assert.equal(verifica(STRAZI, 'Horpaz', '  ').rezultat, 'fara-strada');
  assert.equal(verifica(STRAZI, 'București', 'Gării').rezultat, 'necunoscut');
});

test('telefonul: mobil și fix românesc, cu sau fără +40', () => {
  for (const t of ['0720550883', '0720 550 883', '+40 720 550 883', '0232-123-456']) assert.ok(telefonValid(t), t);
  for (const t of ['', '12345', '0120550883', '07205508831']) assert.ok(!telefonValid(t), t);
});

test('o cerere completă trece', () => {
  const v = valideaza(BUN, 10_000);
  assert.equal(v.ok, true);
  assert.equal(v.date.nume, 'Ion Pop');
});

test('câmpul ascuns completat sau trimis sub 3 secunde = robot', () => {
  assert.equal(valideaza({ ...BUN, site: 'x' }, 10_000).eroare, 'robot');
  assert.equal(valideaza(BUN, 2_000).eroare, 'robot');
  assert.equal(valideaza({ ...BUN, pornit: undefined }, 10_000).eroare, 'robot');
});

test('lipsă, telefon greșit, fără acord, tip necunoscut', () => {
  assert.deepEqual(valideaza({ ...BUN, mesaj: ' ' }, 10_000).campuri, ['mesaj']);
  assert.equal(valideaza({ ...BUN, telefon: '123' }, 10_000).eroare, 'telefon');
  assert.equal(valideaza({ ...BUN, acord: '' }, 10_000).eroare, 'acord');
  assert.equal(valideaza({ ...BUN, tip: 'admin' }, 10_000).eroare, 'tip');
});

test('deranjamentul nu cere acord; acoperirea cere telefonul', () => {
  const d = { tip: 'deranjament', nume: 'Ana', telefon: '0744111222', adresa: 'Gării 3', ce: 'Internet', pornit: 1 };
  assert.equal(valideaza(d, 10_000).ok, true);
  assert.equal(valideaza({ tip: 'acoperire', localitate: 'Horpaz', strada: 'Noua', pornit: 1 }, 10_000).eroare, 'lipsa');
});

test('textul mailului are câmpurile completate și ora României', () => {
  const m = mail(valideaza(BUN, 10_000), new Date('2026-12-17T10:00:00Z'));
  assert.match(m.subiect, /Mesaj de pe site — Ion Pop/);
  assert.match(m.text, /Telefon: 0720 550 883/);
  assert.match(m.text, /12:00:00/);
});

test('câmpurile prea lungi se taie la 2000 de caractere', () => {
  assert.equal(valideaza({ ...BUN, mesaj: 'a'.repeat(5000) }, 10_000).date.mesaj.length, 2000);
});

test('contact: subiectul și abonamentul din adresă se completează în formular', async () => {
  const { dinAdresa } = await import('../public/js/adresa.mjs').catch(() => ({}));
  assert.equal(typeof dinAdresa, 'function');
  assert.deepEqual(dinAdresa('?subiect=mobil'), { subiect: 'Telefonie mobilă', mesaj: '' });
  assert.deepEqual(dinAdresa('?subiect=internet&abonament=GPON%20Internet%2080'), { subiect: 'Abonament nou', mesaj: 'Vreau abonamentul GPON Internet 80.' });
  assert.deepEqual(dinAdresa('?subiect=portare'), { subiect: 'Portare', mesaj: '' });
  assert.deepEqual(dinAdresa(''), null);
  assert.deepEqual(dinAdresa('?subiect=telefon&telefon=Samsung%20Galaxy%20A17'), { subiect: 'Telefonie mobilă', mesaj: 'Vreau telefonul Samsung Galaxy A17 în rate, din oferta de Sărbători.' });
});
