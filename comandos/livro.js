// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $livro <nome>: busca livro no Open Library (gratis, sem chave).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'livro', aliases: ['buscarlivro','livroinfo'], description: 'Busca um livro: $livro dom casmurro',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid, msg, '📚 *LIVRO*\n━━━━━━━━━━━━━━━\nUse: $livro <nome do livro>\nEx: $livro dom casmurro'); return; }
  await responder(sock, jid, msg, vida.espera('o livro'));
  try {
    const r = await axios.get(apis.get('openlibrary') + '/search.json', { params: { q, limit: 3 }, timeout: 15000, headers: { 'User-Agent': 'M4BOT/2.18' } });
    const docs = (r.data && r.data.docs) || [];
    if (!docs.length) throw new Error('vazio');
    const linhas = docs.map((d, i) => {
      const autor = (d.author_name || []).slice(0, 2).join(', ') || 'autor desconhecido';
      const ano = d.first_publish_year || '—';
      const paginas = d.number_of_pages_median ? ' | 📄 ' + d.number_of_pages_median + ' páginas' : '';
      return `${i + 1}. *${d.title}*\n✍️ ${autor} | 📅 ${ano}${paginas}`;
    });
    const texto = '📚 *LIVROS ACHADOS: ' + q + '*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n\n') + '\n━━━━━━━━━━━━━━━\n🔗 https://openlibrary.org/search?q=' + encodeURIComponent(q);
    const capa = docs[0].cover_i ? 'https://covers.openlibrary.org/b/id/' + docs[0].cover_i + '-L.jpg' : null;
    if (capa) {
      try { await sock.sendMessage(jid, { image: { url: capa }, caption: texto }, { quoted: msg }); return; } catch (e) {}
    }
    await responder(sock, jid, msg, texto);
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('buscar esse livro agora. Tenta de novo daqui a pouco.'));
  }
 } };
