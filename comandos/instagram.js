// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $instagram <link>: baixa reel/vídeo público pelo yt-dlp (mesmo
// motor do $baixar). v2.19.1: link com ?igsh= e com usuário na
// frente é canonicalizado no motor, sem o UA mobile que fazia o
// Instagram pedir login, e sem abrir o link duas vezes em
// paralelo. Post só de foto: erro honesto (foto não sai sem login).
const novos3 = require('../utils/novos3');
const { responder } = require('../utils/header');
module.exports = { name: 'instagram', aliases: ['insta', 'ig'], description: 'Baixa video/reel do Instagram: $instagram <link>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const url = (args || []).find(a => /^https?:\/\//i.test(a));
  if (url && !/instagram\.com/i.test(url)) {
    await responder(sock, jid, msg, '📸 Esse link não parece do Instagram. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
    return;
  }
  // Link de compartilhar (/share/reel/...) é um código de
  // compartilhamento, não o código do reel — o yt-dlp não abre.
  // Melhor avisar na hora do que esperar a fonte travar.
  if (url && /instagram\.com\/share\//i.test(url)) {
    await responder(sock, jid, msg, '📸 Esse é o link de compartilhar e ele não abre pra baixar 😅\nAbre o reel no Instagram, toca em compartilhar → *Copiar link* e manda esse link aqui que eu baixo na hora. 📥');
    return;
  }
  if (!url) {
    await responder(sock, jid, msg, '📸 Me manda o link do reel/vídeo público!\nExemplo: $instagram https://www.instagram.com/reel/XXXX/\nSó o nome do usuário/perfil não baixa — precisa ser o link do post ou do reel. 📥');
    return;
  }
  return novos3.baixar(sock, msg, args, 'o Instagram', { semInfo: true });
 } };
