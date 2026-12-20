// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $twitter <link>: vídeo/foto do X. API fxtwitter primeiro
// (melhor variante do vídeo, todas as fotos); se ela cair,
// reserva pelo yt-dlp.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const { baixarENormalizar } = require('../utils/video');
const { baixarGenerico, fmtDuracao } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');
module.exports = { name: 'twitter', aliases: ['x', 'tw'], description: 'Baixa video/foto do X (Twitter)',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const url = (args || []).find(a => /^https?:\/\//i.test(a)) || '';
    if (!/twitter\.com|x\.com/i.test(url)) { await responder(sock, jid, msg, '🐦 Use: $twitter <link do X/Twitter>'); return; }
    await responder(sock, jid, msg, vida.espera('seu vídeo'));
    const aviso = acompanharDownload(sock, msg);
    let texto = ''; let autor = '';
    const legenda = (extra) => [
      autor ? `🐦 *@${autor}*` : '🐦 X (Twitter)',
      texto ? String(texto).slice(0, 300) : '',
      extra || '',
      vida.SEP, '📥 Baixado pelo M4 BOT!',
    ].filter(Boolean).join('\n');
    try {
      const id = (url.match(/status\/(\d+)/) || [])[1];
      if (!id) throw new Error('sem id');
      const r = await axios.get('https://api.fxtwitter.com/status/' + id, { timeout: 15000 });
      const t = r.data && r.data.tweet;
      if (!t) throw new Error('sem tweet');
      texto = t.text || '';
      autor = (t.author && t.author.screen_name) || '';
      const videos = (t.media && t.media.videos) || [];
      const fotos = (t.media && t.media.photos) || [];
      if (!videos.length && !fotos.length) {
        await responder(sock, jid, msg, legenda('Esse post não tem vídeo/foto pra baixar.'));
        return;
      }
      if (videos.length) {
        const v = videos[0];
        // Melhor variante MP4 (maior bitrate), não a primeira da lista.
        const variantes = (v.variants || []).filter(x => x && x.url && /mp4/i.test(x.content_type || x.url));
        variantes.sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
        const links = [v.url, ...variantes.map(x => x.url)].filter(Boolean);
        for (const link of [...new Set(links)]) {
          const video = await baixarENormalizar(link, 30000, 'https://x.com/', aviso.opcoes);
          if (video) {
            await sock.sendMessage(jid, { video, mimetype: 'video/mp4', caption: legenda(v.duration ? `⏱️ Duração: ${fmtDuracao(v.duration)}` : '') }, { quoted: msg });
            return;
          }
        }
        throw new Error('video invalido');
      }
      // Fotos: manda todas (até 4), legenda na primeira.
      let mandou = 0;
      for (const f of fotos.slice(0, 4)) {
        const link = f.url || f;
        if (!link) continue;
        try {
          await sock.sendMessage(jid, { image: { url: link }, caption: mandou === 0 ? legenda() : '' }, { quoted: msg });
          mandou++;
        } catch (e) {}
      }
      if (mandou) return;
      throw new Error('foto invalida');
    } catch (e) {
      console.log('⚠️ $twitter: API falhou, tentando yt-dlp:', e.message);
    }
    // Reserva: yt-dlp direto no link do post.
    try {
      const r = await baixarGenerico(url, { modo: 'video', ...aviso.opcoes });
      if (r && r.tipo === 'video') {
        await sock.sendMessage(jid, { video: r.buf, mimetype: 'video/mp4', caption: legenda(`⏱️ Duração: ${fmtDuracao(r.segundos)}`) }, { quoted: msg });
        return;
      }
    } catch (e) {}
    aviso.encerrar();
    await responder(sock, jid, msg, vida.erro(textoErroDownload(aviso.motivo())));
  } };
