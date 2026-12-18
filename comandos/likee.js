// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $likee <link>: baixa video do Likee (mesmo motor do $baixar).
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'likee', aliases: ['baixarlikee'], description: 'Baixa video do Likee: $likee <link>',
 async run(sock, msg, args) {
  const url = (args || []).find((a) => /^https?:\/\//i.test(a));
  if (url && !/likee\.video|l\.likee\.video/i.test(url)) {
    await responder(sock, msg.key.remoteJid, msg, '🎬 Esse link não parece do Likee. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'Likee');
 } };
