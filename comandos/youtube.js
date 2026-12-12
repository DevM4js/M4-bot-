// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { baixarVideo, urlValida } = require('../utils/youtube');
module.exports = { name: 'youtube', aliases: ['yt'], description: 'Baixa video do YouTube por link',
  async run(sock, msg, args) {
    const url = args[0];
    if (!url || !urlValida(url)) { await responder(sock, msg.key.remoteJid, msg, 'Use: $youtube <link do YouTube>'); return; }
    try {
      await responder(sock, msg.key.remoteJid, msg, vida.espera('seu vídeo'));
      const buf = await baixarVideo(url);
      if (!buf) throw new Error('video nao baixou');
      await sock.sendMessage(msg.key.remoteJid, { video: buf, mimetype: 'video/mp4' }, { quoted: msg });
    } catch (e) {
      await responder(sock, msg.key.remoteJid, msg, vida.erro('baixar esse video agora. Confere se o link tá certo e tenta de novo.'));
    }
  } };
