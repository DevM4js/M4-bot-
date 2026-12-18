// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $manga <nome>: busca mangá no MyAnimeList (Jikan, gratis),
// com reserva na Wikipedia se a fonte principal nao responder.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'manga', aliases: ['buscarmanga','mangainfo'], description: 'Busca mangá: $manga <nome>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid, msg, '📖 *MANGÁ*\n━━━━━━━━━━━━━━━\nUse: $manga <nome>\nEx: $manga one piece'); return; }
  await responder(sock, jid, msg, vida.espera('as informações'));
  try {
    const r = await axios.get(apis.get('jikan') + '/v4/manga', { params: { q, limit: 1, order_by: 'popularity', sort: 'asc' }, timeout: 15000 });
    const a = r.data && r.data.data && r.data.data[0];
    if (!a) throw new Error('vazio');
    const generos = (a.genres || []).map((g) => g.name).join(', ');
    const texto = '📖 *' + (a.title || q) + '*' + (a.title_english && a.title_english !== a.title ? '\n🇬🇧 ' + a.title_english : '')
      + '\n━━━━━━━━━━━━━━━'
      + '\n⭐ Nota: ' + (a.score || '—') + ' | 📌 ' + (a.status || '—')
      + ('manga' === 'anime'
        ? '\n🎬 Episódios: ' + (a.episodes || '?') + ' | 📅 ' + (a.year || (a.aired && a.aired.from ? String(a.aired.from).slice(0, 4) : '—'))
        : '\n📖 Capítulos: ' + (a.chapters || '?') + ' | 📚 Volumes: ' + (a.volumes || '?'))
      + (generos ? '\n🎭 ' + generos : '')
      + (a.synopsis ? '\n\n' + a.synopsis.slice(0, 500) + '...' : '')
      + '\n━━━━━━━━━━━━━━━\n🔗 ' + (a.url || '');
    const img = a.images && a.images.jpg && (a.images.jpg.large_image_url || a.images.jpg.image_url);
    if (img) {
      try { await sock.sendMessage(jid, { image: { url: img }, caption: texto }, { quoted: msg }); return; } catch (e) {}
    }
    await responder(sock, jid, msg, texto);
  } catch (e) {
    try {
      const w = await axios.get(apis.get('wikipedia') + '/w/api.php', { params: { action: 'opensearch', search: q, limit: 3, format: 'json' }, timeout: 12000, headers: { 'User-Agent': 'M4BOT/2.18' } });
      const titulos = (w.data && w.data[1]) || [];
      const links = (w.data && w.data[3]) || [];
      if (titulos.length) {
        await responder(sock, jid, msg, '📖 *MANGÁ: ' + q + '*\n━━━━━━━━━━━━━━━\nA fonte principal não respondeu agora, mas achei na Wikipédia:\n' + titulos.map((t, i) => '• ' + t + '\n' + links[i]).join('\n'));
        return;
      }
    } catch (e2) {}
    await responder(sock, jid, msg, vida.erro('buscar esse mangá agora. Tenta de novo daqui a pouco.'));
  }
 } };
