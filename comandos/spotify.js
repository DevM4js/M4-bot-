// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $spotify <nome ou link>: acha a faixa (link do Spotify via
// oEmbed, nome via iTunes), manda capa + dados e entrega o áudio
// correspondente baixado e validado (mesmo motor do $play).
// Antes só mandava texto com link de prévia de 30s.
const { responder } = require('../utils/header');
const axios = require('axios');
const vida = require('../utils/vida');
const yts = require('yt-search');
const { baixarAudioInfo, fmtDuracao } = require('../utils/youtube');
const { acompanharDownload, textoErroDownload } = require('../utils/downloadAviso');

async function dadosDoLink(url) {
  // oEmbed público do Spotify: título, autor e capa, sem chave.
  try {
    const r = await axios.get('https://open.spotify.com/oembed', { params: { url }, timeout: 12000 });
    const d = r.data || {};
    if (!d.title) return null;
    return { titulo: d.title, artista: d.author_name || '', capa: d.thumbnail_url || '', link: url };
  } catch (e) { return null; }
}
async function dadosDoItunes(termo) {
  try {
    const r = await axios.get('https://itunes.apple.com/search', { params: { term: termo, media: 'music', limit: 1 }, timeout: 12000 });
    const m = ((r.data && r.data.results) || [])[0];
    if (!m) return null;
    return {
      titulo: m.trackName || '', artista: m.artistName || '', album: m.collectionName || '',
      capa: m.artworkUrl100 ? m.artworkUrl100.replace('100x100', '600x600') : '',
      duracao: m.trackTimeMillis ? m.trackTimeMillis / 1000 : 0,
      genero: m.primaryGenreName || '', previa: m.previewUrl || '', link: m.trackViewUrl || '',
    };
  } catch (e) { return null; }
}

module.exports = { name: 'spotify', aliases: ['spot'], description: 'Baixa musica do Spotify por nome ou link, com capa',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const entrada = (args || []).join(' ').trim();
    if (!entrada) { await responder(sock, jid, msg, '🎧 Use: $spotify <nome da música ou link do Spotify>\nEx: $spotify nome da música'); return; }
    await responder(sock, jid, msg, vida.esperaMusica());
    const aviso = acompanharDownload(sock, msg);
    try {
      let dados = null;
      const ehLinkSpotify = /open\.spotify\.com\/(intl-[a-z-]+\/)?(track|album|playlist|episode)\//i.test(entrada);
      if (ehLinkSpotify) {
        dados = await dadosDoLink(entrada.split(/\s+/)[0]);
        if (dados) {
          // Enriquece com álbum/duração do iTunes quando der.
          const extra = await dadosDoItunes(`${dados.titulo} ${dados.artista}`.trim());
          if (extra) dados = { ...extra, titulo: dados.titulo, artista: dados.artista || extra.artista, capa: dados.capa || extra.capa, link: dados.link };
        }
      } else if (/^https?:\/\//i.test(entrada)) {
        await responder(sock, jid, msg, '🎧 Esse link não parece do Spotify. Manda o link da faixa ou só o nome da música, ou usa $baixar <link>. 📥');
        return;
      } else {
        dados = await dadosDoItunes(entrada);
      }
      const termo = dados ? `${dados.titulo} ${dados.artista}`.trim() : entrada;
      // Áudio correspondente: busca e valida antes de enviar,
      // resultado quebrado é descartado e o próximo entra.
      let audio = null; let achado = null;
      try {
        const s = await Promise.race([yts(termo), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 20000))]);
        for (const v of (s.videos || []).filter(v => v && v.url).slice(0, 5)) {
          audio = await baixarAudioInfo(v.url, aviso.opcoes).catch(() => null);
          if (audio && audio.buf && audio.segundos >= 1) { achado = v; break; }
        }
      } catch (e) {}
      const titulo = (dados && dados.titulo) || (achado && achado.title) || entrada;
      const artista = (dados && dados.artista) || (achado && achado.author && achado.author.name) || '';
      const dur = fmtDuracao((dados && dados.duracao) || (audio && audio.segundos) || (achado && achado.seconds));
      const ficha = [
        '🎧 *SPOTIFY*', vida.SEP,
        `🎵 • MÚSICA: ${titulo}`,
        artista ? `🎤 • ARTISTA: ${artista}` : '',
        dados && dados.album ? `💿 • ÁLBUM: ${dados.album}` : '',
        dur ? `⏱️ • DURAÇÃO: ${dur}` : '',
        dados && dados.genero ? `🎸 • GÊNERO: ${dados.genero}` : '',
        dados && dados.link ? `🔗 • LINK: ${dados.link}` : '',
        vida.SEP, vida.agradecimentoMusica(),
      ].filter(Boolean).join('\n');
      const capa = (dados && dados.capa) || (achado && (achado.thumbnail || achado.image)) || '';
      if (capa) {
        try { await sock.sendMessage(jid, { image: { url: capa }, caption: ficha }, { quoted: msg }); }
        catch (e) { await responder(sock, jid, msg, ficha); }
      } else {
        await responder(sock, jid, msg, ficha);
      }
      if (!audio) {
        aviso.encerrar();
        await responder(sock, jid, msg, vida.erro(textoErroDownload(aviso.motivo()) + `${dados && dados.previa ? `\n▶️ Prévia: ${dados.previa}` : ''}\nOu usa $play ${termo}`));
        return;
      }
      const nomeArq = `${titulo}${artista ? ' - ' + artista : ''}`.replace(/[\\/:*?"<>|]/g, '').slice(0, 80);
      await sock.sendMessage(jid, {
        audio: audio.buf, mimetype: audio.mimetype || 'audio/mp4',
        fileName: `${nomeArq}.${audio.ext || 'm4a'}`,
        seconds: Math.max(1, Math.round(audio.segundos)),
      }, { quoted: msg });
    } catch (e) {
      await responder(sock, jid, msg, vida.erro('buscar essa música agora. Tenta outro nome.'));
    }
  } };
