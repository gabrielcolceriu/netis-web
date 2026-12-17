// Articolele de pe blog (scrise 17.12.2026, la cererea lui Gabriel). Fiecare are pagina lui: /blog/<slug>/.
export interface Sectiune { id: string; titlu: string; html: string }
export interface Articol {
  slug: string; titlu: string; scurt: string; descriere: string; categorie: string; minute: number;
  data: string; foto: string; alt: string; sectiuni: Sectiune[]; apel: { titlu: string; text: string; href: string; buton: string };
}

export const ARTICOLE: Articol[] = [
  {
    slug: 'cat-internet-iti-trebuie',
    titlu: 'Cât internet îți trebuie, de fapt? Ghid pe utilizări',
    scurt: 'Cât internet îți trebuie',
    descriere: 'Cum alegi viteza internetului după ce faceți acasă: navigare, lucru de acasă, streaming 4K, jocuri și câte dispozitive folosiți.',
    categorie: 'Internet', minute: 6, data: '17.12.2026', foto: 'cablu-galben', alt: 'Cabluri de rețea galbene cu mufe',
    sectiuni: [
      { id: 'termeni', titlu: 'Download, upload și ping', html: `<p><b>Download-ul</b> e viteza cu care primești date: pagini, filme, actualizări de jocuri, poze. <b>Upload-ul</b> e viteza cu care trimiți: imaginea ta în apelurile video, pozele încărcate în cloud, fișierele trimise colegilor. <b>Ping-ul</b> (latența) arată cât de repede răspunde conexiunea; contează mai ales la jocuri și la apeluri.</p><p>Când compari abonamente, uită-te la toate trei. Un abonament cu download mare, dar upload mic, se simte lent la apelurile video, chiar dacă filmele merg perfect.</p>` },
      { id: 'utilizari', titlu: 'De cât ai nevoie, pe utilizări', html: `<p>Valorile de mai jos sunt orientative, pentru <b>un singur</b> dispozitiv care face acel lucru:</p><ul><li><b>Navigare, e-mail, rețele sociale:</b> 5–10 Mbps.</li><li><b>Apel video (Zoom, Teams, WhatsApp):</b> 5–10 Mbps download și cel puțin 3–5 Mbps upload.</li><li><b>Film HD:</b> aproximativ 5–8 Mbps.</li><li><b>Film 4K:</b> aproximativ 25 Mbps.</li><li><b>Jocuri online:</b> sub 10 Mbps, dar cu ping mic și stabil.</li><li><b>Descărcarea unui joc de 100 GB:</b> la 600 Mbps durează în jur de 25 de minute; la 1 Gbps, în jur de 15.</li></ul>` },
      { id: 'casa', titlu: 'O casă întreagă, nu un singur telefon', html: `<p>Problemele apar când mai mulți oameni folosesc internetul în același timp. Seara, într-o familie de patru, pot rula deodată două filme, un joc, un apel video și telefoanele care își fac singure copii de siguranță.</p><ul><li><b>1–2 persoane</b>, navigare și filme: <b>GPON Internet 60</b> (600 Mbps) e mai mult decât suficient.</li><li><b>Familie</b>, lucru de acasă, mai multe televizoare: <b>GPON Internet 80</b> (1 Gbps) îți dă rezervă.</li><li><b>Fișiere mari, servere acasă, creatori de conținut</b>: <b>Internet 100</b> sau <b>Internet 150</b>, cu upload de 500 Mbps și 1 Gbps.</li></ul>` },
      { id: 'wifi', titlu: 'Wi-Fi-ul contează cât abonamentul', html: `<p>Viteza ajunge întreagă până la routerul tău. De acolo, Wi-Fi-ul o poate pierde pe drum: prin pereți groși, de la un etaj la altul sau dintr-un dulap. Un router bun, pus central și la înălțime, face adesea mai mult decât un abonament mai mare. Citește și <a href="/blog/unde-pui-routerul/">unde pui routerul ca să ai semnal în toată casa</a>.</p>` },
      { id: 'masoara', titlu: 'Cum măsori corect', html: `<ol><li>Legă calculatorul <b>prin cablu</b> la router. Pe Wi-Fi măsori Wi-Fi-ul, nu internetul.</li><li>Oprește descărcările și filmele de pe celelalte dispozitive.</li><li>Folosește <a href="https://www.netograf.ro" rel="noopener">Netograf</a>, aplicația oficială ANCOM.</li><li>Repetă măsurarea de câteva ori, la ore diferite.</li></ol><p>Placa de rețea a calculatorului contează și ea: un port de 1 Gbps nu poate arăta mai mult de aproximativ 940 Mbps, oricât de mare ar fi abonamentul.</p>` },
    ],
    apel: { titlu: 'Nu știi ce abonament ți se potrivește?', text: 'Spune-ne câți sunteți în casă și ce faceți online. Îți recomandăm noi.', href: '/internet/', buton: 'Vezi abonamentele' },
  },
  {
    slug: 'unde-pui-routerul',
    titlu: 'Unde pui routerul ca să ai semnal în toată casa',
    scurt: 'Unde pui routerul',
    descriere: 'Sfaturi practice pentru un Wi-Fi bun: unde pui routerul, 2,4 GHz sau 5 GHz, când îți trebuie un sistem mesh și ce dispozitive legi prin cablu.',
    categorie: 'Wi-Fi', minute: 5, data: '17.12.2026', foto: 'lucru-acasa-2', alt: 'Tânăr care lucrează la laptop acasă',
    sectiuni: [
      { id: 'loc', titlu: 'Locul contează cel mai mult', html: `<p>Semnalul Wi-Fi pleacă din router în toate direcțiile și slăbește la fiecare perete. De aceea:</p><ul><li><b>Pune routerul central</b>, cât mai aproape de mijlocul casei, nu la capătul ei.</li><li><b>Pune-l la înălțime</b>, pe un raft, nu pe jos sau sub birou.</li><li><b>Nu-l închide</b> în dulap, în sertar sau în spatele televizorului.</li><li><b>Ține-l departe</b> de oglinzi, acvarii, frigider, cuptorul cu microunde și pereții de beton armat.</li></ul>` },
      { id: 'benzi', titlu: '2,4 GHz sau 5 GHz?', html: `<p>Majoritatea routerelor au două rețele:</p><ul><li><b>2,4 GHz</b> ajunge mai departe și trece mai bine prin pereți, dar e mai lentă și mai aglomerată (vecinii o folosesc și ei).</li><li><b>5 GHz</b> e mult mai rapidă, dar acoperă o distanță mai mică.</li></ul><p>Telefoanele și laptopurile din aceeași cameră cu routerul merg cel mai bine pe 5 GHz. Dispozitivele mici (prize inteligente, camere, imprimante) merg adesea doar pe 2,4 GHz.</p>` },
      { id: 'cablu', titlu: 'Ce legi prin cablu', html: `<p>Televizorul, consola de jocuri și calculatorul de birou merg mai bine pe cablu de rețea: viteză întreagă, ping mic, fără întreruperi. Ce rămâne pe Wi-Fi sunt telefoanele și tabletele, care oricum se mișcă prin casă.</p>` },
      { id: 'mesh', titlu: 'Casă mare sau cu etaj? Mesh', html: `<p>Dacă ai etaj, pereți groși sau o casă lungă, un singur router nu acoperă tot. Un <b>sistem mesh</b> are două sau trei unități care lucrează împreună și fac o singură rețea, fără să schimbi parola când treci dintr-o cameră în alta. E mai bun decât un amplificator (repeater) clasic, care înjumătățește de obicei viteza.</p>` },
      { id: 'probleme', titlu: 'Wi-Fi-ul merge greu? Încearcă asta întâi', html: `<ol><li>Repornește routerul: scoate-l din priză 30 de secunde.</li><li>Verifică dacă merge bine pe un dispozitiv legat prin cablu. Dacă da, problema e la Wi-Fi, nu la internet.</li><li>Apropie-te de router și verifică din nou.</li><li>Dacă nici prin cablu nu merge, <a href="/suport/#deranjament">anunță un deranjament</a> sau sună la 0720 550 883.</li></ol>` },
    ],
    apel: { titlu: 'Ai nevoie de ajutor cu Wi-Fi-ul?', text: 'Sună-ne și îți spunem ce router sau sistem mesh se potrivește casei tale.', href: 'tel:+40720550883', buton: '0720 550 883' },
  },
  {
    slug: 'ping-latenta-jocuri',
    titlu: 'Ping, latență și de ce contează pentru jocuri',
    scurt: 'Ping și jocuri',
    descriere: 'Ce e ping-ul, ce valori sunt bune pentru jocuri și apeluri, de ce cablul bate Wi-Fi-ul și cum scapi de lag.',
    categorie: 'Jocuri', minute: 5, data: '17.12.2026', foto: 'gaming-maini', alt: 'Mâini care țin controlere de consolă, în fața unui meci pe televizor',
    sectiuni: [
      { id: 'ce-e', titlu: 'Ce e ping-ul', html: `<p>Ping-ul (latența) e timpul în care un mesaj pleacă de la tine până la server și se întoarce, măsurat în milisecunde (ms). În jocuri, e diferența dintre momentul în care apeși butonul și momentul în care jocul „află”. Cu cât e mai mic, cu atât reacția e mai rapidă.</p>` },
      { id: 'valori', titlu: 'Ce valori sunt bune', html: `<ul><li><b>Sub 20 ms:</b> excelent, pentru orice joc competitiv.</li><li><b>20–50 ms:</b> foarte bun.</li><li><b>50–100 ms:</b> se poate juca, dar se simte în jocurile rapide.</li><li><b>Peste 100 ms:</b> lag vizibil.</li></ul><p>Ping-ul depinde și de cât de departe e serverul jocului. Un server din Frankfurt va avea mereu un ping mai mare decât unul din București, oricare ar fi furnizorul.</p>` },
      { id: 'fibra', titlu: 'De ce fibra ajută', html: `<p>Pe fibră optică, semnalul nu e afectat de distanța până la centrală cum e pe cablul de cupru, iar ping-ul e mic și stabil. Mai importantă decât viteza mare e <b>stabilitatea</b>: un ping de 15 ms care rămâne 15 ms e mai bun decât unul care sare între 10 și 80.</p>` },
      { id: 'cablu', titlu: 'Cablu, nu Wi-Fi', html: `<p>Wi-Fi-ul adaugă întârzieri și, mai ales, variații de ping (jitter), din cauza pereților și a vecinilor care folosesc aceleași canale. Pentru consolă sau calculatorul de jocuri, folosește <b>cablu de rețea</b>. E cea mai ieftină îmbunătățire pe care o poți face.</p>` },
      { id: 'lag', titlu: 'Ai lag? Verifică asta', html: `<ol><li>Leagă consola sau calculatorul prin cablu.</li><li>Oprește descărcările și actualizările de pe celelalte dispozitive din casă.</li><li>Alege din joc serverul cel mai apropiat (Europa de Est sau Centrală).</li><li>Măsoară ping-ul cu <a href="https://www.netograf.ro" rel="noopener">Netograf</a>.</li><li>Dacă ping-ul e mare și prin cablu, sună-ne la 0720 550 883.</li></ol>` },
    ],
    apel: { titlu: 'Joci online?', text: 'Toate abonamentele NETIS sunt pe fibră optică, cu IP public fix inclus.', href: '/internet/', buton: 'Vezi abonamentele' },
  },
  {
    slug: 'becurile-terminalului-de-fibra',
    titlu: 'Cum citești becurile terminalului de fibră',
    scurt: 'Becurile terminalului',
    descriere: 'Ce înseamnă becurile POWER, PON, LOS și LAN de pe terminalul de fibră (ONT) și ce faci când unul e roșu sau clipește.',
    categorie: 'Suport', minute: 4, data: '17.12.2026', foto: 'cablu-alb', alt: 'Cablu de rețea alb',
    sectiuni: [
      { id: 'ce-e', titlu: 'Ce e terminalul de fibră (ONT)', html: `<p>Terminalul de fibră, numit și <b>ONT</b>, e cutia mică în care intră fibra optică în casa ta. El transformă lumina din fibră în semnal pentru internet și televiziune. Pe el sunt câteva becuri care îți spun, dintr-o privire, dacă problema e la tine în casă sau la rețea.</p>` },
      { id: 'becuri', titlu: 'Ce înseamnă fiecare bec', html: `<ul><li><b>POWER</b>: aprins fix = terminalul are curent. Stins = verifică priza și alimentatorul.</li><li><b>PON</b>: aprins fix = terminalul e conectat la rețeaua NETIS. Clipește = încearcă să se conecteze (normal câteva minute după pornire).</li><li><b>LOS</b>: în mod normal e <b>stins</b>. Dacă e <b>roșu</b> sau clipește roșu, terminalul nu primește lumină prin fibră.</li><li><b>LAN</b>: aprins sau clipește = un dispozitiv (router, calculator) e legat prin cablu în acel port.</li><li><b>WLAN</b> (doar pe unele modele): Wi-Fi-ul terminalului e pornit.</li></ul><p>Denumirile pot diferi puțin de la un model la altul, dar sensul e același.</p>` },
      { id: 'los', titlu: 'LOS e roșu: ce faci', html: `<ol><li>Nu umbla la cablul de fibră și nu-l îndoi: e subțire și se rupe ușor.</li><li>Verifică dacă mufa verde sau albastră a fibrei e bine introdusă în terminal.</li><li>Repornește terminalul: scoate-l din priză 30 de secunde.</li><li>Dacă LOS rămâne roșu, <b>sună la 0720 550 883</b>. Problema e pe fibră și o rezolvă echipa tehnică.</li></ol>` },
      { id: 'pon', titlu: 'PON clipește de mult timp', html: `<p>Dacă PON clipește mai mult de 10 minute după repornire, terminalul vede rețeaua, dar nu reușește să se înregistreze. Notează ce becuri sunt aprinse și sună-ne: de la centrală vedem starea terminalului tău și îți spunem ce urmează.</p>` },
      { id: 'merge-greu', titlu: 'Becurile sunt normale, dar internetul nu merge', html: `<p>Dacă POWER și PON sunt aprinse fix, iar LOS e stins, legătura prin fibră e în regulă. Problema e de obicei la router sau la Wi-Fi: repornește routerul și încearcă pe un dispozitiv legat prin cablu. Vezi și <a href="/blog/unde-pui-routerul/">sfaturile pentru Wi-Fi</a>.</p>` },
    ],
    apel: { titlu: 'Ai un bec roșu?', text: 'Anunță deranjamentul online sau sună-ne. Îți răspunde echipa tehnică din zonă.', href: '/suport/#deranjament', buton: 'Anunță un deranjament' },
  },
  {
    slug: 'cum-iti-muti-numarul',
    titlu: 'Cum îți muți numărul de mobil la NETIS',
    scurt: 'Cum îți muți numărul',
    descriere: 'Portarea numărului de mobil la NETIS: e gratuită, durează în mod normal 3 zile lucrătoare și îți trebuie doar actul de identitate și ultima factură.',
    categorie: 'Mobil', minute: 4, data: '17.12.2026', foto: 'mobil-mana', alt: 'Telefon mobil ținut în mână',
    sectiuni: [
      { id: 'pe-scurt', titlu: 'Pe scurt', html: `<ul><li>Portarea e <b>gratuită</b>.</li><li>Îți trebuie <b>actul de identitate</b> și <b>ultima factură</b> de la furnizorul actual.</li><li>În mod normal durează <b>3 zile lucrătoare</b>.</li><li>Îți păstrezi numărul; se schimbă doar furnizorul.</li></ul>` },
      { id: 'pasi', titlu: 'Pașii', html: `<ol><li><b>Ne suni sau ne scrii</b> la 0720 550 883 sau prin <a href="/contact/?subiect=portare">formularul de contact</a>.</li><li><b>Semnezi contractul și cererea de portare</b> la biroul NETIS, cu actul de identitate și ultima factură.</li><li><b>Stabilim data portării.</b> Poți alege o dată mai târzie, de cel mult 25 de zile de la cerere.</li><li><b>Primești cartela SIM NETIS.</b> Până în ziua portării, folosești în continuare cartela veche.</li><li><b>În ziua portării</b>, numărul trece la NETIS, iar cartela nouă se activează automat. Poate exista o scurtă întrerupere.</li></ol>` },
      { id: 'abonament', titlu: 'Ce primești', html: `<p>Abonamentul <b>Mobil Cost Control</b> costă <b>20 lei pe lună</b>, cu TVA inclus, și factura nu trece niciodată de 20 lei. Include minute și SMS-uri naționale nelimitate, internet mobil nelimitat și 5 GB de internet în roaming în UE.</p>` },
      { id: 'numar-nou', titlu: 'Nu vrei să-ți păstrezi numărul?', html: `<p>Poți lua și un număr nou. În cazul ăsta, cartela se activează imediat după semnarea contractului.</p>` },
      { id: 'intrebari', titlu: 'Întrebări frecvente', html: `<p><b>Rămân fără telefon în timpul portării?</b> Nu. Folosești cartela veche până în ziua portării. În ziua aceea poate exista o scurtă întrerupere, de obicei de câteva minute până la câteva ore.</p><p><b>Pot porta un număr cu abonament?</b> Da, atât numerele cu abonament, cât și cele cu cartelă preplătită. Dacă ai un contract cu perioadă minimă la furnizorul vechi, verifică întâi dacă îți cere ceva pentru încetarea lui mai devreme.</p><p><b>Ce se întâmplă cu creditul de pe cartela veche?</b> Creditul rămas la furnizorul vechi nu se mută. Folosește-l înainte de ziua portării.</p><p><b>Trebuie să vorbesc eu cu furnizorul vechi?</b> Nu. Cererea de portare o trimitem noi.</p>` },
      { id: 'drept', titlu: 'Portarea e dreptul tău', html: `<p>Portarea numărului e un drept garantat de ANCOM. Furnizorul vechi nu te poate opri să pleci cu numărul tău. Informații oficiale găsești pe <a href="https://www.portabilitate.ro" rel="noopener">portabilitate.ro</a>.</p>` },
    ],
    apel: { titlu: 'Vrei să-ți muți numărul?', text: 'Lasă-ne un mesaj și te sunăm noi.', href: '/contact/?subiect=portare', buton: 'Vreau portare' },
  },
  {
    slug: 'televiziunea-pe-orice-televizor',
    titlu: 'Televiziunea NETIS pe orice televizor, fără decodor',
    scurt: 'TV fără decodor',
    descriere: 'Cum te uiți la cele 174 de canale NETIS pe orice televizor cu tuner digital DVB-C, cum cauți canalele și ce faci dacă televizorul e mai vechi.',
    categorie: 'Televiziune', minute: 4, data: '17.12.2026', foto: 'tv-sufragerie', alt: 'Sufragerie luminoasă cu televizor',
    sectiuni: [
      { id: 'cum', titlu: 'Cum ajunge televiziunea la tine', html: `<p>Televiziunea NETIS vine pe aceeași fibră ca internetul. Terminalul de fibră are o ieșire de cablu TV (coaxial), la care legi televizorul cu un cablu de antenă obișnuit. Ai <b>174 de canale, dintre care 118 HD</b>, incluse în orice abonament de internet.</p>` },
      { id: 'tuner', titlu: 'De ce nu ai nevoie de decodor', html: `<p>Aproape toate televizoarele vândute în ultimii zece ani au tuner digital <b>DVB-C</b> (cablu digital). Dacă televizorul tău are DVB-C, prinde canalele direct, fără cutie în plus și fără telecomandă în plus.</p><p>Verifici simplu: caută „DVB-C” în manualul televizorului sau în meniul de căutare a canalelor (la „Sursă” sau „Tip semnal” apare „Cablu”).</p>` },
      { id: 'cautare', titlu: 'Cum cauți canalele', html: `<ol><li>Leagă televizorul la ieșirea TV a terminalului de fibră.</li><li>Intră în meniul televizorului: <b>Setări → Canale → Căutare automată</b> (denumirile diferă de la o marcă la alta).</li><li>Alege <b>Cablu</b> (DVB-C), nu Antenă sau Satelit.</li><li>Pornește căutarea completă și așteaptă până se termină.</li></ol><p>Dacă nu găsește nimic, verifică întâi cablul și sună-ne la 0720 550 883.</p>` },
      { id: 'vechi', titlu: 'Televizorul e mai vechi', html: `<p>Dacă televizorul nu are DVB-C, îți trebuie un receptor digital de cablu (DVB-C), pe care îl legi între terminal și televizor. Te ajutăm să alegi unul potrivit.</p>` },
      { id: 'mai-multe', titlu: 'Mai multe televizoare în casă', html: `<p>Semnalul TV de la terminal poate fi împărțit spre mai multe televizoare cu un distribuitor de cablu TV (spliter). Fiecare televizor cu DVB-C prinde toate canalele, fără abonament în plus. Cu cât sunt mai multe ramificații, cu atât semnalul scade, așa că pentru trei sau mai multe televizoare e bine să ne suni înainte: îți spunem ce distribuitor să folosești sau venim noi să-l montăm.</p>` },
      { id: 'imagine', titlu: 'Imaginea se blochează sau are pătrățele', html: `<ol><li>Verifică dacă mufa cablului TV e strânsă bine, atât la terminal, cât și la televizor.</li><li>Încearcă un alt cablu de antenă, dacă ai.</li><li>Dacă problema e pe toate canalele, refă căutarea automată.</li><li>Dacă rămâne, sună la 0720 550 883: de la centrală vedem nivelul semnalului TV la terminalul tău.</li></ol>` },
      { id: 'grila', titlu: 'Ce canale ai', html: `<p>Lista completă, cu filtre pe categorii (știri, sport, filme, copii, documentare), e în <a href="/grila/">grila de programe</a>.</p>` },
    ],
    apel: { titlu: 'Vrei doar televiziune?', text: 'Abonamentul GPON TV 30 îți aduce toate cele 174 de canale, fără internet.', href: '/televiziune/', buton: 'Vezi televiziunea' },
  },
];

export const articol = (slug: string) => ARTICOLE.find((a) => a.slug === slug);
