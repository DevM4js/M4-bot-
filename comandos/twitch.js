// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $twitch <link>: baixa video do Twitch (mesmo motor do $baixar).
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'twitch', aliases: ['baixartwitch','clip'], description: 'Baixa video do Twitch: $twitch <link>',
 async run(sock, msg, args) {
  const url = (args || []).find((a) => /^https?:\/\//i.test(a));
  if (url && !/twitch\.tv/i.test(url)) {
    await responder(sock, msg.key.remoteJid, msg, '🟣 Esse link não parece do Twitch. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'Twitch');
 } };
