// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $youtube <link ou nome>: baixa o vídeo (link direto ou busca
// pelo nome), validado antes de enviar, legenda com título,
// canal e duração.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const yts = require('yt-search');
const { baixarVideoInfo, infoMidia, fmtDuracao, urlValida } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');
module.exports = { name: 'youtube', aliases: ['yt'], description: 'Baixa video do YouTube por link ou nome',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const entrada = (args || []).join(' ').trim();
    if (!entrada) { await responder(sock, jid, msg, '📺 Use: $youtube <link ou nome do vídeo>'); return; }
    let aviso = null;
    try {
      await responder(sock, jid, msg, vida.espera('seu vídeo'));
      aviso = acompanharDownload(sock, msg);
      let video = null; let titulo = ''; let canal = ''; let link = '';
      if (urlValida(entrada)) {
        link = entrada.split(/\s+/)[0];
        const [v, info] = await Promise.all([
          baixarVideoInfo(link, aviso.opcoes).catch(() => null),
          infoMidia(link).catch(() => null),
        ]);
        video = v; titulo = (info && info.titulo) || ''; canal = (info && info.autor) || '';
      } else if (/^https?:\/\//i.test(entrada)) {
        await responder(sock, jid, msg, '📺 Esse link não parece do YouTube. Manda o link certo, ou usa $baixar <link> que baixa de qualquer site. 📥');
        return;
      } else {
        const s = await Promise.race([yts(entrada), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 20000))]);
        for (const v of (s.videos || []).filter(v => v && v.url && (v.seconds || 0) <= 900).slice(0, 5)) {
          video = await baixarVideoInfo(v.url, aviso.opcoes).catch(() => null);
          if (video && video.segundos >= 0.5) { titulo = v.title || ''; canal = (v.author && v.author.name) || ''; link = v.url; break; }
        }
      }
      if (!video) throw new Error('video nao baixou');
      const legenda = [
        titulo ? `📺 *${titulo.slice(0, 200)}*` : '📺 Vídeo do YouTube',
        canal ? `📺 Canal: ${canal}` : '',
        `⏱️ Duração: ${fmtDuracao(video.segundos)}`,
        link ? `🔗 ${link}` : '',
        vida.SEP, '📥 Baixado pelo M4 BOT!',
      ].filter(Boolean).join('\n');
      await sock.sendMessage(jid, { video: video.buf, mimetype: 'video/mp4', caption: legenda }, { quoted: msg });
    } catch (e) {
      await responder(sock, jid, msg, vida.erro(textoErroDownload(aviso ? aviso.motivo() : null)));
    }
  } };
