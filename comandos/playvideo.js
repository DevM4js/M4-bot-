// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const yts = require('yt-search');
const vida = require('../utils/vida');
const { baixarVideoInfo, infoMidia, fmtDuracao, urlValida } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');
module.exports = { name: 'playvideo', aliases: ['pv','ytmp4','playmp4'], description: 'Baixa video curto do YouTube',
  async run(sock, msg, args) {
    const q = args.join(' ');
    if (!q) { await responder(sock, msg.key.remoteJid, msg, 'Qual vídeo você quer? 🎬\nUse: $playvideo nome do vídeo'); return; }
    const busca = `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
    let aviso = null;
    try {
      await responder(sock, msg.key.remoteJid, msg, vida.esperaMusica());
      aviso = acompanharDownload(sock, msg);
      if (urlValida(q)) {
        const link = q.split(/\s+/)[0];
        const [video, info] = await Promise.all([
          baixarVideoInfo(link, aviso.opcoes).catch(() => null),
          infoMidia(link).catch(() => null),
        ]);
        if (!video) throw new Error('video nao baixou');
        const legenda = [
          (info && info.titulo) ? `🎬 *${info.titulo.slice(0, 200)}*` : '🎬 Vídeo',
          (info && info.autor) ? `📺 Canal: ${info.autor}` : '',
          `⏱️ Duração: ${fmtDuracao(video.segundos)}`,
          vida.SEP, '📥 Baixado pelo M4 BOT!',
        ].filter(Boolean).join('\n');
        await sock.sendMessage(msg.key.remoteJid, { video: video.buf, mimetype: 'video/mp4', caption: legenda }, { quoted: msg });
        return;
      }
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout 30s')), 30000));
      const s = await Promise.race([yts(q), timeout]);
      const candidatos = (s.videos || []).filter(v => v && v.url && v.seconds <= 300).slice(0, 5);
      if (!candidatos.length) { await responder(sock, msg.key.remoteJid, msg, 'Só vídeo curto, até 5 minutos.\nVê a busca aqui: ' + busca); return; }
      let v = null, video = null;
      for (const c of candidatos) {
        video = await baixarVideoInfo(c.url, aviso.opcoes).catch(() => null);
        if (video && video.buf && video.segundos >= 0.5) { v = c; break; }
      }
      if (!v || !video) throw new Error('nenhum video valido');
      const legenda = [`🎬 *${v.title}*`, v.author && v.author.name ? `📺 Canal: ${v.author.name}` : '', `⏱️ Duração: ${v.timestamp || fmtDuracao(video.segundos)}`, vida.SEP, '📥 Baixado pelo M4 BOT!'].filter(Boolean).join('\n');
      await sock.sendMessage(msg.key.remoteJid, { video: video.buf, mimetype: 'video/mp4', caption: legenda }, { quoted: msg });
    } catch (e) {
      await responder(sock, msg.key.remoteJid, msg, textoErroDownload(aviso ? aviso.motivo() : null) + '\nVê aqui: ' + busca);
    }
  } };
