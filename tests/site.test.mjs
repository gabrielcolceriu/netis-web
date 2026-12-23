// Verifică site-ul construit (dist/): rulează după `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const pagini = [];
(function umbla(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) umbla(p);
    else if (f.endsWith('.html')) pagini.push(p);
  }
})(DIST);
const html = (p) => readFileSync(p, 'utf8');

test('există toate cele 25 de pagini (18 + 6 articole + 404)', () => {
  assert.equal(pagini.length, 25);
});

test('zero linkuri interne moarte (href și src)', () => {
  const moarte = [];
  for (const p of pagini) {
    for (const [, url] of html(p).matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const f = join(DIST, url.endsWith('/') ? url + 'index.html' : url);
      if (!existsSync(f)) moarte.push(`${p.replace(DIST, '')} → ${url}`);
    }
    for (const [, set] of html(p).matchAll(/srcset="([^"]+)"/g)) {
      for (const u of set.split(',').map((s) => s.trim().split(' ')[0])) {
        if (u.startsWith('/') && !existsSync(join(DIST, u))) moarte.push(`${p.replace(DIST, '')} → ${u}`);
      }
    }
  }
  assert.deepEqual(moarte, []);
});

test('nu au rămas linkuri din prototip (pagini/*.html, ../)', () => {
  for (const p of pagini) assert.doesNotMatch(html(p), /href="[^"]*(pagini\/|\.\.\/)/, p);
});

test('fiecare pagină are titlu, descriere și un singur h1', () => {
  for (const p of pagini) {
    const s = html(p);
    assert.match(s, /<title>[^<]+<\/title>/, p);
    assert.match(s, /<meta name="description" content="[^"]+"/, p);
    assert.equal((s.match(/<h1[\s>]/g) || []).length, 1, p);
  }
});

test('sloganul e în subsolul fiecărei pagini', () => {
  for (const p of pagini) assert.match(html(p), /class="slogan">Conectat la tot\. Liber să alegi\.</, p);
});

test('cele patru avantaje sunt la vedere pe prima pagină și pe paginile de servicii', () => {
  for (const pg of ['index.html', 'internet/index.html', 'televiziune/index.html', 'mobil/index.html', 'pachete/index.html']) {
    const s = html(join(DIST, pg));
    for (const a of ['Fără perioadă minimă', 'Televiziune inclusă', 'Echipă tehnică locală', 'Suport aproape de tine']) {
      assert.ok(s.includes(`<b>${a}</b>`), `${pg}: lipsește „${a}”`);
    }
  }
});

test('noindex pe previzualizare, nimic pe netis.ro', () => {
  const lansat = process.env.PUBLIC_LANSARE === '1';
  for (const p of pagini) assert.equal(/<meta name="robots" content="noindex, nofollow">/.test(html(p)), !lansat, p);
});

test('grila are toate canalele din SpeedNet, iar prima pagină nu mai are „de completat”', () => {
  const nr = JSON.parse(readFileSync(new URL('../src/data/canale.json', import.meta.url))).canale.length;
  assert.equal((html(join(DIST, 'grila/index.html')).match(/<li data-n=/g) || []).length, nr);
  assert.doesNotMatch(html(join(DIST, 'index.html')), /de completat/);
});

test('niciun link gol (href="#") și paginile legale există', () => {
  for (const p of pagini) assert.doesNotMatch(html(p), /href="#"/, p);
  for (const pg of ['termeni', 'confidentialitate', 'cookie-uri', 'informatii-ancom']) assert.ok(existsSync(join(DIST, pg, 'index.html')), pg);
});

test('secțiunea de recenzii fără date nu există', () => {
  assert.doesNotMatch(html(join(DIST, 'index.html')), /h-rev/);
});

test('mobil: abonamentul cost control de 20 lei cu TVA (16,53 + TVA) e pe pagină', () => {
  const s = html(join(DIST, 'mobil/index.html'));
  assert.match(s, /<h3>Mobil Cost Control<\/h3><p class="price">20 <small>lei\/lună<\/small>/);
  assert.match(s, /16,53 lei \+ TVA/);
  assert.match(s, /nu trece niciodată de 20 lei/);
  assert.doesNotMatch(s, /Abonamentele mobile așteaptă oferta validată/);
});

test('pe site nu apare nicio firmă, doar brandul NETIS (Gabriel, 17.12.2026)', () => {
  for (const p of pagini) assert.doesNotMatch(html(p), /[Dd]enumire(a)? firm|\bCUI\b|Reg(istrul)?\.? Com|MECFOOD|ENDEX|TELESPEED|NETON|KAPSHA/, p);
});

test('acoperirea din Lunca Cetățuii și împrejurimi nu mai e marcată „de validat” (Gabriel, 17.12.2026)', () => {
  assert.doesNotMatch(html(join(DIST, 'index.html')), /Acoperirea publică|Publicarea lor ca/);
  assert.doesNotMatch(html(join(DIST, 'mobil/index.html')), /aceeași echipă <span class="nv">/);
});

test('localitățile: aceleași 11 în selectoare și în listă; Chihan e cartier al Lunca Cetățuii', () => {
  const L = ['Lunca Cetățuii', 'Ciurea', 'Dumbrava', 'Picioru Lupului', 'Hlincea', 'Valea Adâncă', 'Horpaz', 'Ciurbești', 'Miroslava', 'Șanta', 'Mogoșești'];
  for (const pg of ['index.html', 'acoperire/index.html']) {
    const s = html(join(DIST, pg));
    const opt = [...s.matchAll(/<option>([^<]+)<\/option>/g)].map((m) => m[1]).filter((o) => L.includes(o) || /Chihan|Santa/.test(o));
    assert.deepEqual(opt, L, pg);
    assert.match(s, /adăugăm localități noi/, pg);
    assert.doesNotMatch(s, /<option>Chihan/, pg);
  }
});

test('mobil: minute, SMS și date naționale nelimitate (Gabriel, 17.12.2026)', () => {
  const s = html(join(DIST, 'mobil/index.html'));
  for (const t of ['Minute naționale nelimitate', 'SMS naționale nelimitate', 'Internet mobil nelimitat', 'Roaming în UE: 5 GB']) assert.match(s, new RegExp(t), t);
  assert.doesNotMatch(s, /Minute, SMS și internet mobil <span class="nv">/);
  assert.doesNotMatch(html(join(DIST, 'index.html')), /Minute, SMS și date mobile <span class="nv">/);
});

test('portare: cartela se activează automat, 3 zile lucrătoare, nimic nevalidat în pași și în prima pagină', () => {
  const m = html(join(DIST, 'mobil/index.html'));
  assert.match(m, /Cu număr nou, cartela se activează după semnarea contractului\. Dacă îți păstrezi numărul, se activează automat la data stabilită pentru portare\./);
  assert.doesNotMatch(m, /abonamentul potrivit|data stabilită pentru portare <span/);
  const i = html(join(DIST, 'index.html'));
  assert.doesNotMatch(i, /localitățile din jur <span class="nv">/);
  assert.match(i, /3 zile lucrătoare/);
  assert.match(html(join(DIST, 'portare/index.html')), /3 zile lucrătoare/);
});

test('abonamente internet (Gabriel, 17.12.2026): 60/600 și 80/1000 de comandat; 100/2,5 Gbps și 150/10 Gbps, toate de comandat, fără „În curând”', () => {
  const s = html(join(DIST, 'internet/index.html'));
  const planuri = [...s.matchAll(/<article class="plan[^"]*">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
  const internet = planuri.filter((p) => /Internet \d+/.test(p));
  assert.deepEqual(internet.map((p) => p.match(/<h3>([^<]+)<\/h3>/)[1]), ['GPON Internet 60', 'GPON Internet 80', 'Internet 100', 'Internet 150']);
  assert.deepEqual(internet.map((p) => Number(p.match(/class="price">(\d+)/)[1])), [60, 80, 100, 150]);
  assert.match(internet[0], /download până la 600 Mbps/);
  assert.match(internet[1], /download până la 1 Gbps/);
  assert.match(internet[2], /download până la 2,5 Gbps/);
  assert.match(internet[3], /download până la 10 Gbps/);
  for (const p of internet) assert.match(p, /Vreau acest abonament/);
  for (const pg of pagini) assert.doesNotMatch(html(pg), /În curând/, pg);
  for (const p of internet.slice(2)) assert.doesNotMatch(p, /GPON\)/);
  for (const pg of pagini) assert.doesNotMatch(html(pg), /Internet 70|70 lei/, pg);
});

test('„Fără perioadă minimă de contract” apare o singură dată pe fiecare abonament, cu bifă', () => {
  for (const pg of ['internet/index.html', 'pachete/index.html', 'televiziune/index.html']) {
    for (const [, p] of html(join(DIST, pg)).matchAll(/<article class="plan[^"]*">([\s\S]*?)<\/article>/g)) {
      assert.equal((p.match(/Fără perioadă minimă/g) || []).length, 1, pg);
      assert.match(p, /<li>Fără perioadă minimă de contract<\/li>/, pg);
    }
  }
  assert.match(html(join(DIST, 'pachete/index.html')), /<td>2,5 Gbps<\/td>/);
});

test('portare (Gabriel, 17.12.2026): gratuită, doar act de identitate și ultima factură; nimic nevalidat', () => {
  const s = html(join(DIST, 'portare/index.html'));
  assert.match(s, /Portarea nu costă nimic/);
  assert.match(s, /actul de identitate și ultima factură de la furnizorul actual de telefonie mobilă/);
  assert.doesNotMatch(s, /class="nv"/);
  const i = html(join(DIST, 'index.html'));
  assert.doesNotMatch(i, /gratuit <span class="nv">|Costul <span class="nv">/);
});

test('upload la fiecare abonament (Gabriel: „rezonabile”, 17.12.2026)', () => {
  const s = html(join(DIST, 'pachete/index.html'));
  for (const u of ['50 Mbps', '200 Mbps', '500 Mbps', '1 Gbps']) assert.match(s, new RegExp(`upload până la ${u}`));
  assert.doesNotMatch(s, /upload <span class="nv">/);
});

test('site validat (Gabriel, 17.12.2026: „validează așa”): niciun marcaj, nicio ciornă, niciun loc gol de poză', () => {
  for (const p of pagini) {
    const s = html(p);
    assert.doesNotMatch(s, /class="nv[ "-]|class="shoot"|Ciornă|De validat|de validat|Nevalidat/, p);
  }
  const l = html(join(DIST, 'lunca-cetatuii/index.html'));
  assert.match(l, /pe \d+ de străzi din Lunca Cetățuii/);
  assert.match(html(join(DIST, 'suport/index.html')), /în cel mult 30 de zile/);
});

test('„fără perioadă minimă” nu se repetă: o dată în avantaje și câte o bifă la fiecare abonament', () => {
  for (const [pg, abonamente] of [['internet/index.html', 4], ['index.html', 5], ['pachete/index.html', 4]]) {
    const s = html(join(DIST, pg)).replace(/<table[\s\S]*?<\/table>/g, '');
    const n = (s.match(/[Ff]ără perioadă minimă/g) || []).length;
    assert.equal(n, 1 + abonamente, `${pg}: ${n}`);
  }
});

test('infrastructura are cifre din SpeedNet (17.12.2026)', () => {
  const s = html(join(DIST, 'index.html'));
  for (const t of ['Peste 1.000 de terminale de fibră', 'până la 13 km de centrala noastră', '42 de porturi GPON', 'peste 60 de puncte de distribuție']) assert.match(s, new RegExp(t), t);
});

test('nu promitem pagini pe care nu le avem: doar Lunca Cetățuii are pagină proprie', () => {
  for (const p of pagini) assert.doesNotMatch(html(p), /Fiecare localitate are pagina ei/, p);
});

test('secțiunea „Acasă în Lunca Cetățuii” e scoasă de pe prima pagină; fără poze cu mănăstirea (site de servicii)', () => {
  const i = html(join(DIST, 'index.html'));
  assert.doesNotMatch(i, /h-local|Acasă în Lunca Cetățuii|hlincea-poarta/);
  for (const p of pagini) assert.doesNotMatch(html(p), /hlincea|Mănăstir/, p);
  assert.match(html(join(DIST, 'lunca-cetatuii/index.html')), /tehnician-1200\.webp/);
  for (const p of pagini) assert.doesNotMatch(html(p), /sat-acoperisuri|camp-casa/, p);
});

test('„Nou” la Telefonie mobilă și în meniul de pe telefon', () => {
  const s = html(join(DIST, 'index.html'));
  const drawer = s.match(/<nav aria-label="Meniu mobil">([\s\S]*?)<\/nav>/)[1];
  assert.match(drawer, /Telefonie mobilă<span class="badge badge-new">Nou<\/span>/);
});

test('fereastra cu oferta de mobil: pe fiecare pagină, cu buton X și link spre /mobil/', () => {
  for (const pg of ['index.html', 'internet/index.html', 'contact/index.html']) {
    const s = html(join(DIST, pg));
    assert.match(s, /<div class="anunt" id="anunt" role="dialog" aria-modal="true" aria-labelledby="anunt-titlu" hidden>/, pg);
    assert.match(s, /<button[^>]*data-anunt-inchide[^>]*aria-label="Închide"/, pg);
    assert.match(s, /href="\/mobil\/"[^>]*data-anunt-inchide/, pg);
    assert.match(s, /20 lei/, pg);
  }
});

test('cookie-uri: fără cookie-uri care cer acord; spunem ce ținem minte în browser', () => {
  const s = html(join(DIST, 'cookie-uri/index.html'));
  assert.doesNotMatch(s, /verifică dacă ești om/);
  assert.match(s, /memoria browserului/);
});

test('anunțul scoate în evidență nelimitatul și prețul', () => {
  const s = html(join(DIST, 'index.html'));
  const a = s.slice(s.indexOf('id="anunt"'), s.indexOf('Vezi oferta'));
  for (const t of ['Minute <b>nelimitate</b>', 'SMS-uri <b>nelimitate</b>', 'Internet mobil <b>nelimitat</b>']) assert.ok(a.includes(t), t);
  assert.match(a, /<div class="anunt-pret"><span class="suma">20<\/span>/);
});

test('fără „Plata facturii” (Gabriel, 17.12.2026)', () => {
  for (const p of pagini) assert.doesNotMatch(html(p), /Plata facturii|#plata/, p);
});

test('fiecare articol are pagina lui: titlul din listă e titlul paginii la care duce', () => {
  for (const pg of ['blog/index.html', 'index.html']) {
    const s = html(join(DIST, pg));
    let n = 0;
    for (const m of s.matchAll(/<a[^>]*href="(\/blog\/[a-z-]+\/)"[^>]*>(?:(?!<\/a>)[\s\S])*?<h[34][^>]*>([^<]+)<\/h[34]>/g)) {
      n++;
      assert.match(html(join(DIST, m[1], 'index.html')), new RegExp(`<h1[^>]*>${m[2].replace(/[?.()]/g, '\\$&')}</h1>`), `${pg}: „${m[2]}” → ${m[1]}`);
    }
    assert.ok(n >= 4, `${pg}: ${n} articole`);
    assert.doesNotMatch(s, /ciornă|href="\/articol\/"/, pg);
  }
  assert.doesNotMatch(html(join(DIST, 'blog/index.html')), /<div class="chips"/);
});

test('blog: 6 articole întregi, cu cuprins care duce la secțiuni reale', () => {
  const art = pagini.filter((p) => /\/blog\/[a-z-]+\/index\.html$/.test(p));
  assert.equal(art.length, 6);
  for (const p of art) {
    const s = html(p);
    const cuvinte = s.match(/<article class="prose">([\s\S]*?)<\/article>/)[1].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    assert.ok(cuvinte >= 250, `${p}: ${cuvinte} cuvinte`);
    for (const [, id] of s.matchAll(/<nav class="box toc"[\s\S]*?<\/nav>/g)[Symbol.iterator]().next().value[0].matchAll(/href="#([a-z-]+)"/g)) assert.match(s, new RegExp(`id="${id}"`), `${p} #${id}`);
  }
  assert.match(readFileSync(join(DIST, '_redirects'), 'utf8'), /^\/articol\/ \/blog\/cat-internet-iti-trebuie\/ 301/m);
});

test('„Vreau acest abonament” trimite abonamentul la Contact', () => {
  const s = html(join(DIST, 'internet/index.html'));
  assert.match(s, /href="\/contact\/\?subiect=internet&amp;abonament=GPON%20Internet%2080"/);
});

test('paginile principale au conținut, nu doar o propoziție (Gabriel, 17.12.2026)', () => {
  const minim = { despre: 380, contact: 250, acoperire: 330, portare: 330, mobil: 380, televiziune: 380, suport: 450 };
  for (const [p, n] of Object.entries(minim)) {
    let s = html(join(DIST, p, 'index.html'));
    s = s.replace(/<(script|style)[\s\S]*?<\/\1>|<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>|<div class="drawer"[\s\S]*?<\/nav>|<div class="anunt"[\s\S]*?Vezi oferta/g, '');
    const m = s.match(/<main[\s\S]*?<\/main>/);
    const cuv = (m ? m[0] : s).replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
    assert.ok(cuv >= n, `${p}: ${cuv} cuvinte, minim ${n}`);
  }
});

test('lansare: robots.txt, harta site-ului și /mobil.html vechi', () => {
  const r = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  assert.match(r, /Sitemap: https:\/\/netis\.ro\/sitemap\.xml/);
  const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  for (const u of ['https://netis.ro/', 'https://netis.ro/mobil/', 'https://netis.ro/blog/unde-pui-routerul/']) assert.ok(sm.includes(`<loc>${u}</loc>`), u);
  assert.doesNotMatch(sm, /<loc>[^<]*(404|sitemap)/);
  assert.match(readFileSync(join(DIST, '_redirects'), 'utf8'), /^\/mobil\.html \/mobil\/ 301/m);
  if (process.env.PUBLIC_LANSARE === '1') {
    const s = html(join(DIST, 'index.html'));
    assert.doesNotMatch(s, /Previzualizare|noindex/);
    assert.match(r, /Allow: \//);
  }
});

test('fiecare pagină spune adresa ei principală pe netis.ro și are previzualizare la distribuire', () => {
  for (const p of pagini) {
    const cale = '/' + p.slice(DIST.length).replace(/index\.html$/, '');
    if (p.endsWith('404.html')) continue;
    const s = html(p);
    assert.match(s, new RegExp(`<link rel="canonical" href="https://netis\\.ro${cale.replace(/\//g, '\\/')}">`), p);
    assert.match(s, /<meta property="og:title" content="[^"]+">/, p);
    assert.match(s, /<meta property="og:image" content="https:\/\/netis\.ro\/[^"]+">/, p);
  }
});

test('adresele care nu există primesc o pagină 404 cu drum înapoi', () => {
  const s = html(join(DIST, '404.html'));
  assert.match(s.replace(/<\/?em>/g, ''), /<h1[^>]*>[^<]*nu (există|am găsit)/i);
  assert.doesNotMatch(s, /rel="canonical"/);
  assert.match(s, /href="\/"/);
  assert.match(s, /href="\/contact\/"/);
});

test('pagina Internet (Gabriel, 17.12.2026): întâi abonamentele, toate 4 pe un rând, apoi avantajele și „Fibră, nu cupru”', () => {
  const s = html(join(DIST, 'internet/index.html'));
  const ab = s.indexOf('id="abonamente"');
  assert.ok(ab > 0);
  assert.ok(ab < s.indexOf('class="avantaje"'), 'abonamentele înaintea avantajelor');
  assert.ok(ab < s.indexOf('Fibră, nu cupru'), 'abonamentele înaintea „Fibră, nu cupru”');
  assert.match(s, /class="plans plans-4"/);
  const css = readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(DIST, '_astro', f), 'utf8')).join('');
  assert.match(css, /\.plans-4\{grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
});

test('pagina Televiziune (Gabriel, 17.12.2026): întâi abonamentele, apoi avantajele și „174 de canale”', () => {
  const s = html(join(DIST, 'televiziune/index.html'));
  const ab = s.indexOf('aria-labelledby="h-tvab"');
  assert.ok(ab > 0);
  assert.ok(ab < s.indexOf('class="avantaje"'));
  assert.ok(ab < s.indexOf('<h3>174 de canale</h3>'));
});

test('iconița NETIS (17.12.2026): favicon.ico și apple-touch-icon pe lângă SVG', () => {
  const s = html(join(DIST, 'index.html'));
  assert.match(s, /<link rel="icon" href="\/favicon\.ico" sizes="any">/);
  assert.match(s, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png">/);
  assert.ok(existsSync(join(DIST, 'favicon.ico')));
  assert.ok(existsSync(join(DIST, 'apple-touch-icon.png')));
});

test('oferta de Sărbători: cele 7 telefoane marcate de Gabriel, rata în euro din fișier, +20%, în lei la cursul furnizorului (5,6), rotunjită în sus (23.12.2026)', () => {
  const f = join(DIST, 'oferta-sarbatori', 'index.html');
  assert.ok(existsSync(f), 'lipsește /oferta-sarbatori/');
  const s = html(f);
  const asteptat = [
    ['Nokia 110 4G', 14], ['TCL OneTouch 4042S', 14], ['ZTE Blade A35e', 27], ['Xiaomi Redmi A7 Pro', 48],
    ['Samsung Galaxy A17', 61], ['Motorola Edge 70 Pro', 202], ['Samsung Galaxy S26 FE', 216],
  ];
  const carduri = [...s.matchAll(/<article class="plan tel"[\s\S]*?<\/article>/g)].map((m) => m[0]);
  assert.equal(carduri.length, 7);
  for (const [model, rata] of asteptat) {
    const c = carduri.find((x) => x.includes(`<h3>${model}</h3>`));
    assert.ok(c, model);
    assert.match(c, new RegExp(`<span class="price">${rata} <small>lei/lună</small></span>`), model);
    assert.ok(c.includes(`href="/contact/?subiect=telefon&amp;telefon=${encodeURIComponent(model)}"`), model + ' buton');
  }
  assert.match(s, /24 de rate/);
  assert.match(s, /avans 0 lei/i);
  assert.doesNotMatch(s, /€|euro/i);
});

test('pagina Telefonie mobilă trimite la oferta de Sărbători', () => {
  assert.match(html(join(DIST, 'mobil', 'index.html')), /href="\/oferta-sarbatori\/"/);
});
