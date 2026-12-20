// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mp3 <link ou nome>: só o áudio, validado antes de enviar
// (nada de 0:00), com nome do arquivo e ficha da música.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const yts = require('yt-search');
const { baixarAudioInfo, infoMidia, fmtDuracao, urlValida } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');
module.exports = { name: 'mp3', aliases: [], description: 'Baixa so o audio por link ou nome',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const entrada = (args || []).join(' ').trim();
    if (!entrada) { await responder(sock, jid, msg, '🎵 Use: $mp3 <link ou nome da música>'); return; }
    let aviso = null;
    try {
      await responder(sock, jid, msg, vida.esperaMusica());
      aviso = acompanharDownload(sock, msg);
      let audio = null; let titulo = '';
      if (urlValida(entrada)) {
        const link = entrada.split(/\s+/)[0];
        const [a, info] = await Promise.all([
          baixarAudioInfo(link, aviso.opcoes).catch(() => null),
          infoMidia(link).catch(() => null),
        ]);
        audio = a; titulo = (info && info.titulo) || '';
      } else if (/^https?:\/\//i.test(entrada)) {
        // Link de outro site: áudio genérico (TikTok, SoundCloud...).
        const { baixarGenerico } = require('../utils/youtube');
        const [r, info] = await Promise.all([
          baixarGenerico(entrada.split(/\s+/)[0], { modo: 'audio', ...aviso.opcoes }).catch(() => null),
          infoMidia(entrada.split(/\s+/)[0]).catch(() => null),
        ]);
        if (r && r.tipo === 'audio') audio = r;
        titulo = (info && info.titulo) || '';
      } else {
        const s = await Promise.race([yts(entrada), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 20000))]);
        for (const v of (s.videos || []).filter(v => v && v.url).slice(0, 5)) {
          audio = await baixarAudioInfo(v.url, aviso.opcoes).catch(() => null);
          if (audio && audio.segundos >= 1) { titulo = v.title || ''; break; }
        }
      }
      if (!audio) throw new Error('audio nao baixou');
      const nomeArq = (titulo || 'audio').replace(/[\\/:*?"<>|]/g, '').slice(0, 80);
      await sock.sendMessage(jid, { audio: audio.buf, mimetype: audio.mimetype, fileName: `${nomeArq}.${audio.ext}`, seconds: Math.max(1, Math.round(audio.segundos)) }, { quoted: msg });
      if (titulo) await responder(sock, jid, msg, `🎵 *${titulo}*\n⏱️ Duração: ${fmtDuracao(audio.segundos)}\n${vida.SEP}\n📥 Baixado pelo M4 BOT!`);
    } catch (e) {
      await responder(sock, jid, msg, vida.erro(textoErroDownload(aviso ? aviso.motivo() : null)));
    }
  } };
