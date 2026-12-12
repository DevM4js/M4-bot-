// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { baixarAudio, urlValida } = require('../utils/youtube');
module.exports = { name: 'mp3', aliases: [], description: 'Baixa so o audio MP3 do YouTube',
  async run(sock, msg, args) {
    const url = args[0];
    if (!url || !urlValida(url)) { await responder(sock, msg.key.remoteJid, msg, 'Use: $mp3 <link do YouTube>'); return; }
    try {
      await responder(sock, msg.key.remoteJid, msg, vida.esperaMusica());
      const buf = await baixarAudio(url);
      if (!buf) throw new Error('audio nao baixou');
      await sock.sendMessage(msg.key.remoteJid, { audio: buf, mimetype: 'audio/mp4', fileName: 'audio.mp3' }, { quoted: msg });
    } catch (e) {
      await responder(sock, msg.key.remoteJid, msg, vida.erro('baixar o MP3 agora. Confere se o link tá certo e tenta de novo.'));
    }
  } };
