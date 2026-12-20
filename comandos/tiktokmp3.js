// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $tiktokmp3 <link>: só o som do TikTok. API tikwm primeiro;
// se ela cair, reserva pelo yt-dlp em modo áudio.
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const vida = require('../utils/vida');
const axios = require('axios');
const { normalizarAudioWhatsapp } = require('../utils/video');
const { baixarGenerico, fmtDuracao } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');
module.exports = { name: 'tiktokmp3', aliases: ['ttmp3'], description: 'Baixa so o audio do TikTok',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const url = (args || []).find(a => /^https?:\/\//i.test(a)) || '';
    if (!url || !/tiktok\.com/i.test(url)) { await responder(sock, jid, msg, '🎵 Use: $tiktokmp3 <link do TikTok>'); return; }
    await responder(sock, jid, msg, vida.espera('seu áudio'));
    const aviso = acompanharDownload(sock, msg);
    let titulo = ''; let autor = '';
    try {
      const r = await axios.get(`${apis.get('tiktok')}/api/?url=${encodeURIComponent(url)}`, { timeout: 15000 });
      const d = r.data && r.data.data;
      if (d) {
        titulo = (d.music_info && d.music_info.title) || d.title || '';
        autor = (d.music_info && d.music_info.author) || (d.author && d.author.nickname) || '';
        if (d.music) {
          const bruto = await axios.get(d.music, {
            responseType: 'arraybuffer', timeout: 30000,
            maxContentLength: 16 * 1024 * 1024, maxBodyLength: 16 * 1024 * 1024,
            headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36', Referer: 'https://www.tiktok.com/' },
          });
          const audio = await normalizarAudioWhatsapp(Buffer.from(bruto.data));
          if (audio) {
            const nomeArq = (titulo || 'tiktok').replace(/[\\/:*?"<>|]/g, '').slice(0, 80);
            await sock.sendMessage(jid, { audio: audio.buf, mimetype: audio.mimetype, fileName: `${nomeArq}.${audio.ext}`, seconds: Math.max(1, Math.round(audio.segundos)) }, { quoted: msg });
            if (titulo) await responder(sock, jid, msg, `🎵 *${titulo}*${autor ? `\n🎤 ${autor}` : ''}\n⏱️ Duração: ${fmtDuracao(audio.segundos)}\n${vida.SEP}\n📥 Baixado pelo M4 BOT!`);
            return;
          }
        }
      }
    } catch (e) { console.log('⚠️ $tiktokmp3: API falhou, tentando yt-dlp:', e.message); }
    // Reserva: yt-dlp extraindo só o áudio do vídeo.
    try {
      const r = await baixarGenerico(url, { modo: 'audio', ...aviso.opcoes });
      if (r && r.tipo === 'audio') {
        const nomeArq = (titulo || 'tiktok').replace(/[\\/:*?"<>|]/g, '').slice(0, 80);
        await sock.sendMessage(jid, { audio: r.buf, mimetype: r.mimetype || 'audio/mp4', fileName: `${nomeArq}.${r.ext || 'm4a'}`, seconds: Math.max(1, Math.round(r.segundos || 1)) }, { quoted: msg });
        if (titulo) await responder(sock, jid, msg, `🎵 *${titulo}*${autor ? `\n🎤 ${autor}` : ''}\n⏱️ Duração: ${fmtDuracao(r.segundos)}\n${vida.SEP}\n📥 Baixado pelo M4 BOT!`);
        return;
      }
    } catch (e) {}
    aviso.encerrar();
    await responder(sock, jid, msg, vida.erro(textoErroDownload(aviso.motivo())));
  } };
