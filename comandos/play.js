// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const yts = require('yt-search');
const { baixarAudio } = require('../utils/youtube');
function fmtViews(n) { try { return Number(n).toLocaleString('pt-BR'); } catch (e) { return String(n || 0); } }
module.exports = { name: 'play', aliases: ['musica'], description: 'Baixa audio do YouTube (yt-dlp)',
  async run(sock, msg, args) {
    const q = args.join(' ');
    if (!q) { await responder(sock, msg.key.remoteJid, msg, 'Me diz o nome da música! 🎵\nExemplo: $play nome da música'); return; }
    try {
      await responder(sock, msg.key.remoteJid, msg, vida.esperaMusica());
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout 10s')), 10000));
      const s = await Promise.race([yts(q), timeout]);
      const v = s.videos[0];
      if (!v) { await responder(sock, msg.key.remoteJid, msg, 'Não achei essa música no YouTube 😅\nTenta com outro nome.'); return; }
      const usuario = msg.pushName || 'Você';
      const desc = (v.description || '').replace(/\s+/g, ' ').trim().slice(0, 200);
      const capa = `🎵 BOT PLAY\n${vida.SEP}\n👤 • USUARIO: ${usuario}\n🎵 • TITULO: ${v.title}\n⏱️ • DURACAO: ${v.timestamp || '?'}\n👁️ • VIEWS: ${fmtViews(v.views)} visualizações\n📺 • CANAL: ${(v.author && v.author.name) || '?'}\n🔗 • LINK: ${v.url}\n📝 • DESCRICAO: ${desc || 'Sem descrição.'}\n${vida.SEP}\n${vida.agradecimentoMusica()}`;
      const thumb = v.thumbnail || v.image || null;
      try {
        if (thumb) await sock.sendMessage(msg.key.remoteJid, { image: { url: thumb }, caption: capa }, { quoted: msg });
        else await responder(sock, msg.key.remoteJid, msg, capa);
      } catch (e) { await responder(sock, msg.key.remoteJid, msg, capa); }
      const buf = await baixarAudio(v.url);
      if (!buf) throw new Error('audio nao baixou');
      await sock.sendMessage(msg.key.remoteJid, { audio: buf, mimetype: 'audio/mp4', fileName: `${v.title}.mp3` }, { quoted: msg });
    } catch (e) {
      await responder(sock, msg.key.remoteJid, msg, vida.erro('baixar o áudio agora. O YouTube pode ter bloqueado. Tenta outra música.\nOu ouve aqui: https://www.youtube.com/results?search_query=') + encodeURIComponent(q));
    }
  } };
