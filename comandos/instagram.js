// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $instagram <link>: baixa reel/vídeo pelo yt-dlp (mesmo motor do
// $baixar). Antes esse comando nem tentava baixar: só mandava o
// usuário usar outro app.
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'instagram', aliases: ['insta', 'ig'], description: 'Baixa video/reel do Instagram: $instagram <link>',
 async run(sock, msg, args) {
  const url = (args || []).find(a => /^https?:\/\//i.test(a));
  if (url && !/instagram\.com/i.test(url)) {
    await responder(sock, msg.key.remoteJid, msg, '📸 Esse link não parece do Instagram. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'o Instagram');
 } };
