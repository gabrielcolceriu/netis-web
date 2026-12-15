# netis-web

Site-ul public NETIS: Astro static, publicat pe Cloudflare Pages (proiectul `netis`). Fără secrete în repo.

- `npm run dev` · `npm run build` · `npx astro check` · `npm test` (verifică `dist/`: linkuri, titluri, slogan, avantaje, noindex)
- Push pe `main` → previzualizare pe branch-ul Pages `e2` (https://e2.netis.pages.dev, fără parolă, noindex). Producția (netis.ro) nu se urcă de aici până la lansare.
- Datele comune (telefon, meniu, avantaje) sunt în `src/data/site.ts`; din E4 vin din modulul Website din SpeedNet.
- Design: conceptul A aprobat (`speednet/netis-2.0/docs/DESIGN_SYSTEM.md`), slogan „Conectat la tot. Liber să alegi.”

Pe un procesor fără AVX, compilatorul nativ Astro se oprește cu „Illegal instruction”: local rulează `scripts/compilator-wasm.sh` după `npm ci`. În CI merge varianta nativă.
