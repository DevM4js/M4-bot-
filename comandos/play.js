// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const yts = require('yt-search');
const { baixarAudioInfo, baixarAudioSoundCloud, tituloOembed, infoMidia, buscarYoutube, fmtDuracao, urlValida } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');
// v2.18.50: cache da busca (mesma musica pedida de novo nao
// espera a busca outra vez; o audio em si ja tinha cache).
const cacheBusca = new Map();
function fmtViews(n) { try { return Number(n).toLocaleString('pt-BR'); } catch (e) { return String(n || 0); } }
module.exports = { name: 'play', aliases: ['musica','ytmp3','playmp3'], description: 'Baixa audio do YouTube (yt-dlp)',
  async run(sock, msg, args) {
    const q = args.join(' ');
    if (!q) { await responder(sock, msg.key.remoteJid, msg, 'Me diz o nome da música! 🎵\nExemplo: $play nome da música'); return; }
    if (/open\.spotify\.com/i.test(q)) { await responder(sock, msg.key.remoteJid, msg, '🎧 Link do Spotify é no $spotify <link> — lá vai capa, dados e o áudio!'); return; }
    let aviso = null;
    try {
      await responder(sock, msg.key.remoteJid, msg, vida.esperaMusica());
      aviso = acompanharDownload(sock, msg);
      // Link direto do YouTube: baixa ele mesmo, sem buscar o
      // link como se fosse nome de música.
      if (urlValida(q)) {
        const link = q.split(/\s+/)[0];
        let [audio, info] = await Promise.all([
          baixarAudioInfo(link, aviso.opcoes).catch(() => null),
          infoMidia(link).catch(() => null),
        ]);
        // YouTube barrou (botcheck de host): pega o título pelo
        // oEmbed e procura a mesma música no SoundCloud.
        let fonte = 'YouTube';
        if (!audio) {
          const oe = await tituloOembed(link).catch(() => null);
          if (oe && oe.titulo) {
            const reserva = await baixarAudioSoundCloud(oe.titulo, aviso.opcoes).catch(() => null);
            if (reserva) {
              audio = reserva.audio;
              fonte = 'SoundCloud';
              info = { titulo: reserva.faixa.title, autor: reserva.faixa.author.name, thumbnail: reserva.faixa.thumbnail || oe.thumbnail };
            }
          }
        }
        if (!audio) throw new Error('audio nao baixou');
        const titulo = (info && info.titulo) || 'Música';
        const capa = `🎵 BOT PLAY\n${vida.SEP}\n👤 • USUARIO: ${msg.pushName || 'Você'}\n🎵 • TITULO: ${titulo}\n⏱️ • DURACAO: ${fmtDuracao(audio.segundos)}\n📺 • CANAL: ${(info && info.autor) || '?'}\n🎧 • FONTE: ${fonte}\n🔗 • LINK: ${link}\n${vida.SEP}\n${vida.agradecimentoMusica()}`;
        try {
          if (info && info.thumbnail) await sock.sendMessage(msg.key.remoteJid, { image: { url: info.thumbnail }, caption: capa }, { quoted: msg });
          else await responder(sock, msg.key.remoteJid, msg, capa);
        } catch (e) { await responder(sock, msg.key.remoteJid, msg, capa); }
        await sock.sendMessage(msg.key.remoteJid, {
          audio: audio.buf, mimetype: audio.mimetype || 'audio/mp4', ptt: false,
          fileName: `${titulo.replace(/[\\/:*?"<>|]/g, '').slice(0, 80)}.${audio.ext || 'm4a'}`,
          seconds: Math.max(1, Math.round(audio.segundos)),
        }, { quoted: msg });
        return;
      }
      let candidatos = cacheBusca.get(q.toLowerCase()) || [];
      try {
        if (!candidatos.length) {
          const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout 12s')), 12000));
          const s = await Promise.race([yts(q), timeout]);
          candidatos = (s.videos || []).filter(v => v && v.url).slice(0, 3);
          if (candidatos.length) {
            if (cacheBusca.size > 50) cacheBusca.clear();
            cacheBusca.set(q.toLowerCase(), candidatos);
          }
        }
      } catch (e) { console.log('⚠️ $play: busca yt-search falhou, usando yt-dlp:', e.message); }
      if (!candidatos.length) candidatos = await buscarYoutube(q, 3);
      // Live e vídeo gigante não servem de música: pula antes de baixar.
      candidatos = candidatos.filter(v => !(v.duration && v.duration > 3600));
      if (!candidatos.length) { await responder(sock, msg.key.remoteJid, msg, 'Não achei essa música no YouTube 😅\nTenta com outro nome.'); return; }
      // Baixa e valida ANTES da capa: resultado quebrado/truncado
      // é descartado e o próximo vídeo da busca entra no lugar.
      let v = null, audio = null;
      const prazo = Date.now() + 420000; // entre candidatos; download andando não é morto por relógio curto
      for (const c of candidatos) {
        if (Date.now() > prazo) break;
        audio = await baixarAudioInfo(c.url, aviso.opcoes).catch(() => null);
        if (audio && audio.buf && audio.segundos >= 1) { v = c; break; }
        console.log('⚠️ $play: resultado sem áudio válido, tentando o próximo da busca.');
      }
      // YouTube falhou em todos (botcheck da host): mesma
      // música pelo SoundCloud antes de desistir.
      if (!v || !audio) {
        const reserva = await baixarAudioSoundCloud(q, aviso.opcoes).catch(() => null);
        if (reserva) { audio = reserva.audio; v = reserva.faixa; }
      }
      if (!v || !audio) throw new Error('nenhum audio valido');
      const usuario = msg.pushName || 'Você';
      const desc = (v.description || '').replace(/\s+/g, ' ').trim().slice(0, 200);
      const capa = `🎵 BOT PLAY\n${vida.SEP}\n👤 • USUARIO: ${usuario}\n🎵 • TITULO: ${v.title}\n⏱️ • DURACAO: ${v.timestamp || '?'}\n👁️ • VIEWS: ${fmtViews(v.views)} visualizações\n📺 • CANAL: ${(v.author && v.author.name) || '?'}\n🎧 • FONTE: ${v.fonte || 'YouTube'}\n🔗 • LINK: ${v.url}\n📝 • DESCRICAO: ${desc || 'Sem descrição.'}\n${vida.SEP}\n${vida.agradecimentoMusica()}`;
      const thumb = v.thumbnail || v.image || null;
      try {
        if (thumb) await sock.sendMessage(msg.key.remoteJid, { image: { url: thumb }, caption: capa }, { quoted: msg });
        else await responder(sock, msg.key.remoteJid, msg, capa);
      } catch (e) { await responder(sock, msg.key.remoteJid, msg, capa); }
      await sock.sendMessage(msg.key.remoteJid, {
        audio: audio.buf, mimetype: audio.mimetype || 'audio/mp4', ptt: false,
        fileName: `${String(v.title).replace(/[\\/:*?"<>|]/g, '').slice(0, 80)}.${audio.ext || 'm4a'}`,
        seconds: Math.max(1, Math.round(audio.segundos)),
      }, { quoted: msg });
    } catch (e) {
      await responder(sock, msg.key.remoteJid, msg, vida.erro(textoErroDownload(aviso ? aviso.motivo() : null) + '\nOu ouve aqui: https://www.youtube.com/results?search_query=') + encodeURIComponent(q));
    }
  } };
