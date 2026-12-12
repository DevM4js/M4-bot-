// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const yts = require('yt-search');
const vida = require('../utils/vida');
const { baixarVideo } = require('../utils/youtube');
module.exports = { name: 'playvideo', aliases: ['pv'], description: 'Baixa video curto do YouTube',
  async run(sock, msg, args) {
    const q = args.join(' ');
    if (!q) { await responder(sock, msg.key.remoteJid, msg, 'Qual vídeo você quer? 🎬\nUse: $playvideo nome do vídeo'); return; }
    const busca = `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
    try {
      await responder(sock, msg.key.remoteJid, msg, vida.esperaMusica());
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout 30s')), 30000));
      const s = await Promise.race([yts(q), timeout]);
      const v = s.videos[0];
      if (!v || v.seconds > 300) { await responder(sock, msg.key.remoteJid, msg, 'Só vídeo curto, até 5 minutos.\nVê a busca aqui: ' + busca); return; }
      const buf = await baixarVideo(v.url);
      if (!buf) throw new Error('video nao baixou');
      await sock.sendMessage(msg.key.remoteJid, { video: buf, mimetype: 'video/mp4', caption: v.title }, { quoted: msg });
    } catch (e) {
      await responder(sock, msg.key.remoteJid, msg, 'Não consegui baixar o vídeo agora 😅\nO YouTube bloqueia às vezes. Vê aqui: ' + busca);
    }
  } };
