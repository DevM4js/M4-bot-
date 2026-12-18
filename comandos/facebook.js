// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $facebook <link>: baixa pelo yt-dlp (mesmo motor do $baixar),
// com legenda de título/duração e erro específico do site.
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'facebook', aliases: ["fb"], description: 'Baixa video do Facebook pelo link',
 async run(sock, msg, args) {
  const url = (args || []).find(a => /^https?:\/\//i.test(a));
  if (url && !/facebook\.com|fb\.watch|fb\.com/i.test(url)) {
    await responder(sock, msg.key.remoteJid, msg, '📘 Esse link não parece do Facebook. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'o Facebook');
 } };
