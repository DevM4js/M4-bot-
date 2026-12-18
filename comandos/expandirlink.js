// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $expandirlink <link>: mostra pra onde o link encurtado leva.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
module.exports = { name: 'expandirlink', aliases: ['descurtar','linkexpandido','desencurtar'], description: 'Mostra o destino real de um link encurtado',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  let url = (args[0] || '').trim();
  if (!url) { await responder(sock, jid, msg, '🔗 Use: $expandirlink <link>\nEx: $expandirlink https://bit.ly/exemplo'); return; }
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  await responder(sock, jid, msg, vida.espera('o destino do link'));
  const cadeia = [url];
  let atual = url;
  try {
    for (let i = 0; i < 5; i++) {
      const r = await axios.get(atual, { maxRedirects: 0, timeout: 12000, validateStatus: () => true, headers: { 'User-Agent': 'Mozilla/5.0' } });
      const destino = r.headers && r.headers.location;
      if (r.status >= 300 && r.status < 400 && destino) {
        atual = new URL(destino, atual).toString();
        cadeia.push(atual);
      } else break;
    }
    const final = cadeia[cadeia.length - 1];
    const host = (() => { try { return new URL(final).hostname; } catch (e) { return final; } })();
    await responder(sock, jid, msg, '🔗 *DESTINO DO LINK*\n━━━━━━━━━━━━━━━\n' + cadeia.map((u, i) => (i + 1) + '. ' + u).join('\n⬇️\n') + '\n━━━━━━━━━━━━━━━\n🌐 Site final: *' + host + '*\n' + (cadeia.length === 1 ? 'Esse link não redireciona, vai direto.' : 'Confere se o site final é o que você esperava antes de clicar! 👀'));
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('seguir esse link agora. Confere se ele tá certo.'));
  }
 } };
