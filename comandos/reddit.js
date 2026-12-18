// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $reddit <link>: baixa video do Reddit (mesmo motor do $baixar).
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'reddit', aliases: ['baixarreddit'], description: 'Baixa video do Reddit: $reddit <link>',
 async run(sock, msg, args) {
  const url = (args || []).find((a) => /^https?:\/\//i.test(a));
  if (url && !/reddit\.com|redd\.it/i.test(url)) {
    await responder(sock, msg.key.remoteJid, msg, '🤖 Esse link não parece do Reddit. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'Reddit');
 } };
