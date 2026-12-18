// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $threads <link>: baixa video do Threads (mesmo motor do $baixar).
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'threads', aliases: ['baixarthreads'], description: 'Baixa video do Threads: $threads <link>',
 async run(sock, msg, args) {
  const url = (args || []).find((a) => /^https?:\/\//i.test(a));
  if (url && !/threads\.(net|com)/i.test(url)) {
    await responder(sock, msg.key.remoteJid, msg, '🧵 Esse link não parece do Threads. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'Threads');
 } };
