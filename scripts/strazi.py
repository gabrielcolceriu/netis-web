# Lista de străzi pentru „Verifică adresa”: din export TSV (strada, nr) al clienților activi persoane fizice din SpeedNet.
# Rulare: python3 -I scripts/strazi.py strazi.tsv public/date/strazi.json
import sys, json, re, unicodedata
LOCALITATI = ['Lunca Cetățuii', 'Ciurea', 'Dumbrava', 'Picioru Lupului', 'Hlincea', 'Valea Adâncă', 'Horpaz', 'Ciurbești', 'Miroslava', 'Șanta', 'Mogoșești']
LOC = {
 'lunca cetatuii':'Lunca Cetățuii','lunca cetatui':'Lunca Cetățuii','lunca cet??uii':'Lunca Cetățuii','lunca let??uii':'Lunca Cetățuii',
 'lunca cetatutii':'Lunca Cetățuii','lunca cetatuii compl':'Lunca Cetățuii','lunca cetatuii (dj':'Lunca Cetățuii','lunca ceatuii':'Lunca Cetățuii',
 'baba necula':'Lunca Cetățuii','chihan':'Lunca Cetățuii','astoria':'Lunca Cetățuii','tineretului':'Lunca Cetățuii',
 'horpaz':'Horpaz','hopaz':'Horpaz','valea adanca':'Valea Adâncă','valea adanc':'Valea Adâncă','ciurbesti':'Ciurbești',
 'ciurea':'Ciurea','dumbrava':'Dumbrava','picioru lupului':'Picioru Lupului','hlincea':'Hlincea','miroslava':'Miroslava',
 'mogosesti':'Mogoșești','santa':'Șanta','sanța':'Șanta'}
def cheie(s):
    s = unicodedata.normalize('NFD', s).encode('ascii','ignore').decode().lower()
    s = re.sub(r'^(str(ada)?\.?|ale(ea)?\.?)\s+', '', s.strip())
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()
out, sarite = {l: set() for l in LOCALITATI}, []
for linie in open(sys.argv[1], encoding='utf-8', errors='replace'):
    s = linie.split('\t')[0].strip()
    if ',' not in s: continue
    strada, loc = s.rsplit(',', 1)
    l = LOC.get(loc.strip().lower())
    if not l and LOC.get(strada.strip().lower()):
        l, strada = LOC[strada.strip().lower()], loc
    k = cheie(strada)
    if not l or not k or k.isdigit(): sarite.append(s); continue
    out.setdefault(l, set()).add(k)
json.dump({l: sorted(out[l]) for l in LOCALITATI}, open(sys.argv[2],'w'), ensure_ascii=False, indent=1)
print({l: len(v) for l, v in out.items()}); print('sarite:', sarite)
