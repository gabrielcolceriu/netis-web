// POST /api/trimite: formularele Contact, Deranjament și Verifică adresa → mail la NETIS.
// Configurare în Cloudflare Pages (variabile de mediu): SMTP_GAZDA, SMTP_UTILIZATOR, SMTP_PAROLA (secret), MAIL_CATRE.
import { valideaza, mail } from '../_lib/cerere.js';
import { trimiteSmtp } from '../_lib/smtp.js';

const json = (stare, corp) => new Response(JSON.stringify(corp), { status: stare, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  const origine = request.headers.get('origin');
  if (origine && new URL(origine).host !== new URL(request.url).host) return json(403, { ok: false, eroare: 'origine' });
  let date;
  try { date = await request.json(); } catch { return json(400, { ok: false, eroare: 'format' }); }
  const v = valideaza(date);
  if (!v.ok) return json(v.eroare === 'robot' ? 200 : 422, v.eroare === 'robot' ? { ok: true } : v);
  if (!env.SMTP_GAZDA || !env.SMTP_UTILIZATOR || !env.SMTP_PAROLA || !env.MAIL_CATRE) return json(503, { ok: false, eroare: 'neconfigurat' });
  const m = mail(v);
  try {
    await trimiteSmtp({ gazda: env.SMTP_GAZDA, utilizator: env.SMTP_UTILIZATOR, parola: env.SMTP_PAROLA, de: env.SMTP_UTILIZATOR, catre: env.MAIL_CATRE, subiect: m.subiect, text: m.text });
  } catch (e) {
    console.log('trimite:', e.message);
    return json(502, { ok: false, eroare: 'trimitere' });
  }
  return json(200, { ok: true });
}
