// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $soundcloud <link>: baixa pelo yt-dlp (mesmo motor do $baixar),
// com legenda de título/duração e erro específico do site.
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'soundcloud', aliases: ["sc"], description: 'Baixa musica do SoundCloud pelo link',
 async run(sock, msg, args) {
  const url = (args || []).find(a => /^https?:\/\//i.test(a));
  if (url && !/soundcloud\.com|snd\.sc/i.test(url)) {
    await responder(sock, msg.key.remoteJid, msg, '🎧 Esse link não parece do SoundCloud. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'o SoundCloud', { modo: 'audio' });
 } };
