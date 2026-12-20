// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $tiktok <link>: API tikwm primeiro (play/wmplay/hdplay), se ela
// cair ou o CDN recusar, reserva pelo yt-dlp ($baixar). Só sai
// vídeo normalizado/validado; falhou tudo, erro bonito.
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const vida = require('../utils/vida');
const axios = require('axios');
const { baixarENormalizar } = require('../utils/video');
const { baixarGenerico, fmtDuracao } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');

module.exports = { name: 'tiktok', aliases: ['tt'], description: 'Baixa video do TikTok: $tiktok <link>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const url = (args || []).find(a => /^https?:\/\//i.test(a)) || '';
  if (!url || !/tiktok\.com/i.test(url)) { await responder(sock, jid, msg, 'Use: $tiktok <link do TikTok>'); return; }
  await responder(sock, jid, msg, vida.espera('seu vídeo'));
  const aviso = acompanharDownload(sock, msg);
  let titulo = 'TikTok'; let autor = ''; let duracao = 0; let musica = '';
  const legenda = () => [
    `🎵 *${String(titulo).slice(0, 200)}*`,
    autor ? `👤 ${autor}` : '',
    musica ? `🎧 Som: ${musica}` : '',
    duracao ? `⏱️ Duração: ${fmtDuracao(duracao)}` : '',
    vida.SEP, '📥 Baixado pelo M4 BOT!',
  ].filter(Boolean).join('\n');
  try {
    const r = await axios.get(`${apis.get('tiktok')}/api/?url=${encodeURIComponent(url)}`, { timeout: 20000 });
    const d = r.data && r.data.data;
    if (d) {
      titulo = d.title || titulo;
      autor = (d.author && (d.author.nickname || d.author.unique_id)) || '';
      duracao = Number(d.duration) || 0;
      musica = (d.music_info && d.music_info.title) || '';
      // HD primeiro: o 'play' comum é o borrado.
      for (const link of [d.hdplay, d.play, d.wmplay].filter(Boolean)) {
        const video = await baixarENormalizar(link, 30000, 'https://www.tiktok.com/', aviso.opcoes);
        if (video) {
          await sock.sendMessage(jid, { video, mimetype: 'video/mp4', caption: legenda() }, { quoted: msg });
          return;
        }
      }
    }
  } catch (e) { console.log('⚠️ $tiktok: API tikwm falhou, tentando yt-dlp:', e.message); }
  // Reserva: yt-dlp direto no link (link curto vm./vt. também).
  try {
    const r = await baixarGenerico(url, { modo: 'video', ...aviso.opcoes });
    if (r && r.tipo === 'video') {
      if (!duracao) duracao = r.segundos || 0;
      await sock.sendMessage(jid, { video: r.buf, mimetype: 'video/mp4', caption: legenda() }, { quoted: msg });
      return;
    }
  } catch (e) {}
  aviso.encerrar();
  await responder(sock, jid, msg, vida.erro(textoErroDownload(aviso.motivo())));
 } };
