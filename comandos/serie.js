// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $serie <nome>: ficha da serie com poster, nota e onde passa (TVMaze).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
module.exports = { name: 'serie', aliases: ['series','tv','serieinfo'], description: 'Busca serie com poster e nota: $serie breaking bad',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid, msg, '📺 *SÉRIE*\n━━━━━━━━━━━━━━━\nUse: $serie <nome>\nEx: $serie breaking bad'); return; }
  await responder(sock, jid, msg, vida.espera('a série'));
  try {
    const r = await axios.get('https://api.tvmaze.com/search/shows', { params: { q }, timeout: 15000 });
    const s = r.data && r.data[0] && r.data[0].show;
    if (!s) throw new Error('vazio');
    const desc = (s.summary || '').replace(/<[^>]+>/g, '').slice(0, 450);
    const ano = s.premiered ? String(s.premiered).slice(0, 4) : '—';
    const status = s.status === 'Running' ? 'Em exibição 🟢' : s.status === 'Ended' ? 'Finalizada 🏁' : (s.status || '—');
    const texto = `📺 *${s.name}* (${ano})\n━━━━━━━━━━━━━━━\n⭐ Nota: ${s.rating && s.rating.average ? s.rating.average : '—'} | 📌 ${status}\n🎭 ${(s.genres || []).join(', ') || '—'}\n📡 ${(s.network && s.network.name) || (s.webChannel && s.webChannel.name) || '—'}${s.averageRuntime ? ' | ⏱️ ~' + s.averageRuntime + ' min/ep' : ''}\n${desc ? '\n' + desc : ''}`;
    const img = s.image && (s.image.original || s.image.medium);
    if (img) {
      try { await sock.sendMessage(jid, { image: { url: img }, caption: texto }, { quoted: msg }); return; } catch (e) {}
    }
    await responder(sock, jid, msg, texto);
  } catch (e) {
    await responder(sock, jid, msg, '📺 Não achei essa série agora. Tenta o nome original em inglês.');
  }
 } };
