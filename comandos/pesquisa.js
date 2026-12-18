// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $pesquisa <pergunta>: resumo direto (DuckDuckGo + Wikipedia reserva).
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const axios = require('axios');
module.exports = { name: 'pesquisa', aliases: ['google','buscar','search'], description: 'Pesquisa na internet: $pesquisa <pergunta>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid, msg, '🔎 *PESQUISA*\n━━━━━━━━━━━━━━━\nUse: $pesquisa <pergunta>\nEx: $pesquisa quem inventou o avião?'); return; }
  try {
    const r = await axios.get(apis.get('pesquisa') + '/', { params: { q, format: 'json', no_html: 1 }, timeout: 10000 });
    const txt = r.data.AbstractText || (r.data.RelatedTopics && r.data.RelatedTopics[0] && r.data.RelatedTopics[0].Text) || '';
    if (txt) {
      await responder(sock, jid, msg, `🔎 *${q}*\n━━━━━━━━━━━━━━━\n${txt}\n━━━━━━━━━━━━━━━\nFonte: ${r.data.AbstractURL || 'https://duckduckgo.com/?q=' + encodeURIComponent(q)}`);
      return;
    }
    throw new Error('sem resumo');
  } catch (e) {
    try {
      const busca = await axios.get(apis.get('wikipedia') + '/w/api.php', { params: { action: 'opensearch', search: q, limit: 1, format: 'json' }, timeout: 10000, headers: { 'User-Agent': 'M4BOT/2.18' } });
      const titulo = busca.data && busca.data[1] && busca.data[1][0];
      if (titulo) {
        const w = await axios.get(apis.get('wikipedia') + '/api/rest_v1/page/summary/' + encodeURIComponent(titulo.replace(/ /g, '_')), { timeout: 10000, headers: { 'User-Agent': 'M4BOT/2.18' } });
        if (w.data && w.data.extract) {
          await responder(sock, jid, msg, `🔎 *${w.data.title}*\n━━━━━━━━━━━━━━━\n${w.data.extract.slice(0, 800)}\n━━━━━━━━━━━━━━━\nFonte: Wikipédia`);
          return;
        }
      }
    } catch (e2) {}
    await responder(sock, jid, msg, `🔎 Não achei um resumo direto de *${q}*. Pesquisa completa aqui:\nhttps://www.google.com/search?q=${encodeURIComponent(q)}`);
  }
 } };
