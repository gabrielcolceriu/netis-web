// Trimitere SMTP pe 465 (TLS direct) prin socket-urile Cloudflare, cu AUTH LOGIN pe căsuța NETIS.
import { connect } from 'cloudflare:sockets';

const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const antet = (s) => `=?UTF-8?B?${b64(s)}?=`;

export async function trimiteSmtp({ gazda, port = 465, utilizator, parola, de, catre, raspunsLa, subiect, text }) {
  const sock = connect({ hostname: gazda, port }, { secureTransport: 'on' });
  const w = sock.writable.getWriter();
  const r = sock.readable.getReader();
  const dec = new TextDecoder();
  let tampon = '';
  async function citeste() {
    for (;;) {
      const linii = tampon.split('\r\n');
      for (let i = 0; i < linii.length - 1; i++) {
        if (/^\d{3} /.test(linii[i])) {
          tampon = linii.slice(i + 1).join('\r\n');
          return Number(linii[i].slice(0, 3));
        }
      }
      const { value, done } = await r.read();
      if (done) throw new Error('smtp: conexiune închisă');
      tampon += dec.decode(value, { stream: true });
    }
  }
  async function cmd(linie, asteptat) {
    if (linie !== null) await w.write(new TextEncoder().encode(linie + '\r\n'));
    const cod = await citeste();
    if (!asteptat.includes(cod)) throw new Error(`smtp: ${cod} la ${linie === null ? 'salut' : linie.split(' ')[0]}`);
  }
  try {
    await cmd(null, [220]);
    await cmd('EHLO netis.ro', [250]);
    await cmd('AUTH LOGIN', [334]);
    await cmd(b64(utilizator), [334]);
    await cmd(b64(parola), [235]);
    await cmd(`MAIL FROM:<${de}>`, [250]);
    await cmd(`RCPT TO:<${catre}>`, [250, 251]);
    await cmd('DATA', [354]);
    const corp = text.replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..');
    const mesaj = [
      `From: NETIS site <${de}>`, `To: <${catre}>`, raspunsLa ? `Reply-To: <${raspunsLa}>` : null,
      `Subject: ${antet(subiect)}`, `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@netis.ro>`, 'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '',
      b64(corp).replace(/.{76}/g, '$&\r\n'),
    ].filter((l) => l !== null).join('\r\n');
    await cmd(mesaj + '\r\n.', [250]);
    await cmd('QUIT', [221]).catch(() => {});
  } finally {
    await sock.close().catch(() => {});
  }
}
