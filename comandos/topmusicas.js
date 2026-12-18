// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $topmusicas: musicas mais ouvidas do momento (Deezer chart).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'topmusicas', aliases: ['topmusica','musicasemalta','chartmusicas'], description: 'Musicas mais ouvidas agora (Deezer)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  try {
    const r = await axios.get(apis.get('deezer') + '/chart/0/tracks', { params: { limit: 10 }, timeout: 12000 });
    const lista = (r.data && r.data.data) || [];
    if (!lista.length) throw new Error('vazio');
    const medalhas = ['🥇','🥈','🥉'];
    const linhas = lista.map((t, i) => `${medalhas[i] || (i + 1) + '.'} *${t.title}* — ${t.artist && t.artist.name ? t.artist.name : '—'}`);
    await responder(sock, jid, msg, '🎧 *MÚSICAS MAIS OUVIDAS AGORA*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n') + '\n━━━━━━━━━━━━━━━\nFonte: Deezer. Quer ouvir? Manda $play <nome da música> 🎶');
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('buscar as músicas em alta agora. Tenta de novo daqui a pouco.'));
  }
 } };
